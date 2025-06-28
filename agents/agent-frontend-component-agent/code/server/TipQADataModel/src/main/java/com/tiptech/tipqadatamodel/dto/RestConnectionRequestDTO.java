// LINT_TAG E421974ABCBC013580293625A052ED31E99254345A57FF267183572B12C35315
package com.tiptech.tipqadatamodel.dto;

public class RestConnectionRequestDTO extends  BaseDTO{
    private String webServiceUrl;
    private String username;
    private String password;
    private String testUrl;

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

    public String getTestUrl() {
        return testUrl;
    }

    public void setTestUrl(String testUrl) {
        this.testUrl = testUrl;
    }
}
