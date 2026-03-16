// LINT_TAG 5C60ADCD5CD6514C4837377A54915D0474DEE7D84AA3D89599AC5E9F10A94838
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SmtpConnectionTestRequestDTO extends BaseRequestDTO {
    private String smtpServer;
    private Long smtpPort;
    private String smtpUsername;
    private String smtpPassword;
    private boolean smtpUserAuth;
    private boolean smtpUseTls;

    // OAuth fields — populated only when AuthMethod is OAUTH
    // oauthClientSecret arrives as plain text from the UI;
    // it is encrypted server-side before being used or stored
    private String oauthProvider;
    private String oauthClientId;
    private String oauthClientSecret;
    private String oauthTenantId;

    public String getSmtpServer() {
        return smtpServer;
    }

    public void setSmtpServer(String smtpServer) {
        this.smtpServer = smtpServer;
    }

    public Long getSmtpPort() {
        return smtpPort;
    }

    public void setSmtpPort(Long smtpPort) {
        this.smtpPort = smtpPort;
    }

    public String getSmtpUsername() {
        return smtpUsername;
    }

    public void setSmtpUsername(String smtpUsername) {
        this.smtpUsername = smtpUsername;
    }

    public String getSmtpPassword() {
        return smtpPassword;
    }

    public void setSmtpPassword(String smtpPassword) {
        this.smtpPassword = smtpPassword;
    }

    public boolean isSmtpUserAuth() {
        return smtpUserAuth;
    }

    public void setSmtpUserAuth(boolean smtpUserAuth) {
        this.smtpUserAuth = smtpUserAuth;
    }

    public boolean isSmtpUseTls() {
        return smtpUseTls;
    }

    public void setSmtpUseTls(boolean smtpUseTls) {
        this.smtpUseTls = smtpUseTls;
    }

    public String getOauthProvider() {
        return oauthProvider;
    }

    public void setOauthProvider(String oauthProvider) {
        this.oauthProvider = oauthProvider;
    }

    public String getOauthClientId() {
        return oauthClientId;
    }

    public void setOauthClientId(String oauthClientId) {
        this.oauthClientId = oauthClientId;
    }

    public String getOauthClientSecret() {
        return oauthClientSecret;
    }

    public void setOauthClientSecret(String oauthClientSecret) {
        this.oauthClientSecret = oauthClientSecret;
    }

    public String getOauthTenantId() {
        return oauthTenantId;
    }

    public void setOauthTenantId(String oauthTenantId) {
        this.oauthTenantId = oauthTenantId;
    }
}
