// LINT_TAG 779ED494211BFBF8A70570EA841C3140A209ABC27D9EF3F88D68E595905AC0D8
package com.tiptech.tipqadatamodel.dto;

public class DeltekRestConnectionRequestDTO extends BaseDTO {

    private String webServiceUrl;
    private String username;
    private String password;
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
}
