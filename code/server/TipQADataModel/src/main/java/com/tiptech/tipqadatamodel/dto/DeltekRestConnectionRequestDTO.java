// LINT_TAG 5689439F8954422ED0C4A9D887075E6720EE8786C8FB54B52989EFB3DD2A3B44
package com.tiptech.tipqadatamodel.dto;

public class DeltekRestConnectionRequestDTO extends BaseDTO {

    private String webServiceUrl;
    private String username;
    private String password;
    private String authorizationType;
    private String sessionTokenRequestUrl;
    private String samlTokenRequestUrl;
    private String redirectUrl;

    public String getWebServiceUrl() {
        return webServiceUrl;
    }

    public void setWebServiceUrl(String webServiceUrl) {
        this.webServiceUrl = webServiceUrl;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getSessionTokenRequestUrl() {
        return sessionTokenRequestUrl;
    }

    public void setSessionTokenRequestUrl(String sessionTokenRequestUrl) {
        this.sessionTokenRequestUrl = sessionTokenRequestUrl;
    }

    public String getSamlTokenRequestUrl() {
        return samlTokenRequestUrl;
    }

    public void setSamlTokenRequestUrl(String samlTokenRequestUrl) {
        this.samlTokenRequestUrl = samlTokenRequestUrl;
    }

    public String getRedirectUrl() {
        return redirectUrl;
    }

    public void setRedirectUrl(String redirectUrl) {
        this.redirectUrl = redirectUrl;
    }

    public String getAuthorizationType() {
        return authorizationType;
    }

    public void setAuthorizationType(String authorizationType) {
        this.authorizationType = authorizationType;
    }
}
