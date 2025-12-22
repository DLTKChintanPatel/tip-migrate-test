package com.tiptech.dela.provider;

/**
 * Enum representing provider deployment models
 *
 * MANAGED: Deltek-managed services (like DGPT)
 *          - Costs hidden from customer
 *          - JWT authentication required
 *          - Usage tracking via Deltek
 *
 * BYOK: User-managed services (Bring Your Own Key)
 *       - Customer provides API keys/credentials
 *       - Costs visible on customer's account
 *       - Direct connection to provider
 *
 * @author Ramesh Kumar S
 * @version 2.0.0
 */
public enum ProviderType {
    /**
     * Deltek-managed service (e.g., DGPT)
     */
    MANAGED,

    /**
     * User-managed service with customer credentials (e.g., OpenAI BYOK, Azure BYOK)
     */
    BYOK
}
