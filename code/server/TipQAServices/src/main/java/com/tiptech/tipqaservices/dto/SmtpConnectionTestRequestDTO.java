// LINT_TAG AF77BBC30AC75B9D2596C26CE490431850687A9B3808BC288059CFFB52BF280C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SmtpConnectionTestRequestDTO extends BaseRequestDTO {
    private String smtpServer;
    private Long smtpPort;
    private String smtpUsername;
    private String smtpPassword;
    private boolean smtpUserAuth;
    private boolean smtpUseTls;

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
}
