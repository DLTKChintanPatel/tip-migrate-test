// LINT_TAG 54D311789340E03EE3F21FBFC6693028A5ADEBF860440F01BBCF1629A34B5161
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Anand
 */
public class ValidateApprovedGrpRequestDTO {
    private String loginid;
    private boolean samlUser;
    private String responsibleForAppr;
    private String businessUnit;
    private String passwd;
    private boolean userChanged;
    private EnumTypes.MODULE_NAME moduleName;
    private long moduleSn;

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public boolean isSamlUser() {
        return samlUser;
    }

    public void setSamlUser(boolean samlUser) {
        this.samlUser = samlUser;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getResponsibleForAppr() {
        return responsibleForAppr;
    }

    public void setResponsibleForAppr(String responsibleForAppr) {
        this.responsibleForAppr = responsibleForAppr;
    }

    public String getPasswd() {
        return passwd;
    }

    public void setPasswd(String passwd) {
        this.passwd = passwd;
    }

    public boolean isUserChanged() {
        return userChanged;
    }

    public void setUserChanged(boolean userChanged) {
        this.userChanged = userChanged;
    }

    public EnumTypes.MODULE_NAME getModuleName() {
        return moduleName;
    }

    public void setModuleName(EnumTypes.MODULE_NAME moduleName) {
        this.moduleName = moduleName;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Validate Approved Group request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "ValidateApprovedGrpRequestDTO{" + "loginid=" + loginid + ", samlUser=" + samlUser +", responsibleForAppr=" + responsibleForAppr + ", businessUnit=" + businessUnit + ", passwd=" + passwd + ", userChanged=" + userChanged + ", moduleName=" + moduleName + '}';
    }
    
    
    
}
