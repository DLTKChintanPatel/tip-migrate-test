import Keycloak from "https://unpkg.com/keycloak-js@26.2.0/lib/keycloak.js";

const CLIENT_ID = "harmony";

export function serviceUrl(service) {
  if (window.location.hostname.endsWith("deltek.cloud")) {
    return `https://${service}.${window.location.hostname}`;
  }

  if (window.location.hostname.endsWith("dltk.dev")) {
    return `https://${service}.${window.location.hostname}`;
  }

  
  return `https://${service}.live.deltek.cloud`;
}

function keycloakUrl() {
  return serviceUrl("keycloak");
}

/**
 * TIP Integration: Session-Based Authentication
 *
 * TIP uses session-based authentication with HTTP-only cookies, not JWT tokens.
 * This function returns null to indicate that authentication should be handled
 * via session cookies (withCredentials: true in fetch requests).
 *
 * This approach aligns with TIP's existing authentication methodology as seen in
 * interceptorService.service.ts where all requests use withCredentials: true.
 */
export function getAuthToken() {
  // Check if we're in TIP environment (localhost or TIP domain)
  const isTipEnvironment = window.location.hostname === 'localhost' ||
                           window.location.hostname === '127.0.0.1' ||
                           window.location.pathname.includes('/TipQAWeb/');

  if (isTipEnvironment) {
    // TIP uses session cookies - return null to indicate session-based auth
    // The A2AClient will handle authentication via withCredentials: true
    console.info('[Dela Auth] Using TIP session-based authentication (cookies)');
    return null;
  }

  // For Deltek Cloud environments, use Keycloak (original behavior)
  const realm = localStorage.getItem("realm");

  if (!realm) {
    console.warn('[Dela Auth] No realm found in localStorage');
    return null;
  }

  const session = sessionStorage.getItem(`${realm}-cred`);

  if (!session) {
    console.warn('[Dela Auth] No Keycloak session found');
    return null;
  }

  const auth = JSON.parse(session);

  console.info('[Dela Auth] Using Keycloak token authentication');
  return auth.token;
}

export class AuthService {
  constructor() {
    this.keycloak = null;
  }

  async initialize() {
    try {
      // Get realm from localStorage
      const realm = localStorage.getItem("realm");
      if (!realm) {
        console.error("No realm found in localStorage");
        return false;
      }

      // Get credentials from sessionStorage
      const credentialsKey = `${realm}-cred`;
      const credentialsJSON = sessionStorage.getItem(credentialsKey);
      if (!credentialsJSON) {
        console.error("No credentials found in sessionStorage");
        return false;
      }

      const credentials = JSON.parse(credentialsJSON);

      // Initialize Keycloak
      this.keycloak = new Keycloak({
        url: keycloakUrl(),
        realm: realm,
        clientId: CLIENT_ID,
      });

      // Initialize with token info from sessionStorage
      await this.keycloak.init({
        token: credentials.token,
        refreshToken: credentials.refreshToken,
        idToken: credentials.idToken,
        timeSkew: credentials.timeSkew || 0,
        onLoad: "check-sso",
        silentCheckSsoFallback: false,
      });

      // Set up token refresh event handlers
      this.keycloak.onTokenExpired = () => {
        console.log("Token expired, attempting to refresh...");
        this.refreshToken();
      };

      console.log("Keycloak initialized successfully");
      return true;
    } catch (error) {
      console.error("Failed to initialize Keycloak:", error);
      return false;
    }
  }

  async refreshToken() {
    try {
      // Try to refresh the token
      await this.keycloak.updateToken(30);
      console.log("Token refreshed successfully");

      // Update the storage with new token values
      const realm = localStorage.getItem("realm");
      const credentialsKey = `${realm}-cred`;
      const credentials = JSON.parse(
        sessionStorage.getItem(credentialsKey) || "{}",
      );

      // Update credentials with new token values
      credentials.token = this.keycloak.token;
      credentials.refreshToken = this.keycloak.refreshToken;
      credentials.idToken = this.keycloak.idToken;
      credentials.timeSkew = this.keycloak.timeSkew;

      // Save back to sessionStorage
      sessionStorage.setItem(credentialsKey, JSON.stringify(credentials));

      // Return success
      return true;
    } catch (refreshError) {
      console.error("Token refresh failed:", refreshError);
      return false;
    }
  }

  getToken() {
    return this.keycloak?.token;
  }

  isAuthenticated() {
    return this.keycloak?.authenticated || false;
  }

  isTokenExpired(minValidity = 0) {
    return this.keycloak?.isTokenExpired(minValidity) || true;
  }

  getTokenParsed() {
    return this.keycloak?.tokenParsed;
  }

  async logout() {
    try {
      // Get realm from localStorage
      const realm = localStorage.getItem("realm");
      if (realm) {
        // Clear token from sessionStorage
        const credentialsKey = `${realm}-cred`;
        sessionStorage.removeItem(credentialsKey);

        // If keycloak is initialized, use it to logout properly
        if (this.keycloak && this.keycloak.authenticated) {
          // Prepare for redirect after logout
          this.keycloak.logout({ redirectUri: window.location.origin + "/" });
          return;
        }

        // If keycloak isn't available, just redirect
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);

        return true;
      } else {
        console.error("Unable to logout: realm not found");
        return false;
      }
    } catch (error) {
      console.error(`Logout failed: ${error.message}`);

      // Fallback redirect on error
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);

      return false;
    }
  }

  getAuthStatus() {
    if (!this.keycloak) {
      return { error: "Keycloak not initialized" };
    }

    // Calculate token expiration time
    const tokenExp = this.keycloak.tokenParsed?.exp;
    let expTime = "unknown";
    if (tokenExp) {
      const expDate = new Date(tokenExp * 1000);
      expTime = expDate.toLocaleString();
    }

    // Check if token is expired
    const isExpired = this.keycloak.isTokenExpired();

    // Format auth status info
    return {
      authenticated: this.keycloak.authenticated,
      tokenExpired: isExpired,
      tokenExpiresAt: expTime,
      subject: this.keycloak.tokenParsed?.sub || "unknown",
      realm: this.keycloak.realm,
      refreshToken: this.keycloak.refreshToken
        ? "✓ Available"
        : "✗ Not available",
      timeSkew: this.keycloak.timeSkew,
    };
  }
}

export const authService = new AuthService();
