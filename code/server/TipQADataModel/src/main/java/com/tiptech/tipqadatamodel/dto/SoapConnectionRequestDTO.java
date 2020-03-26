// LINT_TAG 9EB5D4FAF823ECCBA73AAEE3172418CC9C028953A0753207701E41CEAB3FEFC8
package com.tiptech.tipqadatamodel.dto;

public class SoapConnectionRequestDTO extends BaseRequestDTO{
    private String businessUnit;
    private String mrpType;
    private String agentType;
    private String interfaceType;
    private String systemName;
    private String companyId;
    private String wsTokenUserName;
    private String wsTokenPassword;
    private String vendorId;
    private String soapMethodXml;

    public SoapConnectionRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMrpType() {
        return mrpType;
    }

    public void setMrpType(String mrpType) {
        this.mrpType = mrpType;
    }

    public String getAgentType() {
        return agentType;
    }

    public void setAgentType(String agentType) {
        this.agentType = agentType;
    }

    public String getInterfaceType() {
        return interfaceType;
    }

    public void setInterfaceType(String interfaceType) {
        this.interfaceType = interfaceType;
    }

    public String getSystemName() {
        return systemName;
    }

    public void setSystemName(String systemName) {
        this.systemName = systemName;
    }

    public String getCompanyId() {
        return companyId;
    }

    public String getWsTokenUserName() { return wsTokenUserName; }

    public void setWsTokenUserName(String wsTokenUserName) { this.wsTokenUserName = wsTokenUserName; }

    public String getWsTokenPassword() { return wsTokenPassword; }

    public void setWsTokenPassword(String wsTokenPassword) { this.wsTokenPassword = wsTokenPassword; }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    public String getVendorId() {
        return vendorId;
    }

    public void setVendorId(String vendorId) {
        this.vendorId = vendorId;
    }

    public String getSoapMethodXml() { return soapMethodXml; }

    public void setSoapMethodXml(String soapMethodXml) { this.soapMethodXml = soapMethodXml; }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}