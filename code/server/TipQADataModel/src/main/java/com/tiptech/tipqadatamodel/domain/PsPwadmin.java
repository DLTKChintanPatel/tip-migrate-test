// LINT_TAG 9299B0EB225A8A4916FBD13BDBFA17DEC546C7F06A7CF9FCD264834B75AB5E7D
package com.tiptech.tipqadatamodel.domain;

public class PsPwadmin extends DomainBase {
    
    private long psPwadminPk;
    private String securityGroup;
    private String businessUnit;
    private String allowCreateNc;
    private String allowCreateCa;
    private String allowCreateSi;

    public long getPsPwadminPk() {
        return psPwadminPk;
    }

    public void setPsPwadminPk(long psPwadminPk) {
        this.psPwadminPk = psPwadminPk;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAllowCreateNc() {
        return allowCreateNc;
    }

    public void setAllowCreateNc(String allowCreateNc) {
        this.allowCreateNc = allowCreateNc;
    }

    public String getAllowCreateCa() {
        return allowCreateCa;
    }

    public void setAllowCreateCa(String allowCreateCa) {
        this.allowCreateCa = allowCreateCa;
    }

    public String getAllowCreateSi() {
        return allowCreateSi;
    }

    public void setAllowCreateSi(String allowCreateSi) {
        this.allowCreateSi = allowCreateSi;
    }
}
