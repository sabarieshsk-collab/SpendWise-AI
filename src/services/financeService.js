
const BACKEND_URL = (
    import.meta.env.VITE_API_URL || ''
).replace(/\/$/, '');

const API_URL = `${BACKEND_URL}/api/finance`;

const parseJsonSafe = async (response) => {
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
        return {};
    }
    try {
        return await response.json();
    } catch {
        return {};
    }
};

/**
 * Fetch the authenticated user's financial data.
 */
export const getFinance = async () => {
    const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });

    const data = await parseJsonSafe(response);

    if (!response.ok) {
        const error = new Error(
            data.message || data.error || `Failed to fetch financial data (HTTP ${response.status}).`
        );
        error.status = response.status;
        throw error;
    }

    return data.finance;
};

/**
 * Save or update the authenticated user's financial data.
 * Supports partial resource updates (e.g. { transactions }, { loans }, etc.).
 */
export const updateFinance = async (financeData, options = {}) => {
    const body = JSON.stringify(financeData);
    // Browser fetch keepalive has a 64KB payload limit; only enable below 60KB
    const useKeepalive = Boolean(options.keepalive) && body.length < 60000;

    const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body,
        ...(useKeepalive ? { keepalive: true } : {}),
    });

    const data = await parseJsonSafe(response);

    if (!response.ok) {
        const error = new Error(
            data.message || data.error || `Failed to save financial data (HTTP ${response.status}).`
        );
        error.status = response.status;
        throw error;
    }

    return data.finance;
};
