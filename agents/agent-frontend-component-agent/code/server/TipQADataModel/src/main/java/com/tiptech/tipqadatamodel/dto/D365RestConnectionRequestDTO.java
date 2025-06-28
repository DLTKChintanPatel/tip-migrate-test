// LINT_TAG F9AC01C95A1DE0A44A0A88614D77473548A0A2CD687A6B4D902C9CFF16883BE9
package com.tiptech.tipqadatamodel.dto;

public class D365RestConnectionRequestDTO extends BaseDTO {

    private String webServiceUrl;
    private String erpProperties;

    public String getWebServiceUrl() {
        return webServiceUrl;
    }

    public void setWebServiceUrl(String webServiceUrl) {
        this.webServiceUrl = webServiceUrl;
    }

    public String getErpProperties() {
        return erpProperties;
    }

    public void setErpProperties(String erpProperties) {
        this.erpProperties = erpProperties;
    }
}
