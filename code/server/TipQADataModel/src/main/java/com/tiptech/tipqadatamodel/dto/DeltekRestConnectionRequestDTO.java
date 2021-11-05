// LINT_TAG 3BFD86C71D680E27E288C8F5A81A5AF9FF7464D1303EDBE783BC18C5C9FBAD30
package com.tiptech.tipqadatamodel.dto;

public class DeltekRestConnectionRequestDTO extends BaseDTO {

    private String webServiceUrl;
    private String username;
    private String password;
    private String erpProperties;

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

    public String getErpProperties() {
        return erpProperties;
    }

    public void setErpProperties(String erpProperties) {
        this.erpProperties = erpProperties;
    }
}
