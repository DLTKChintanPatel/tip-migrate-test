// LINT_TAG 304C594E3762FC5968CC6E47FA848C1147514D7020C57D8B0C5027576FF7A17
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.io.Serializable;

public class UserLoginRequestDTO extends BaseDTO implements Serializable {
    private String loginId;
    private String password;
    private String moduleId;
    private String businessUnit;
    private String loginSessionID;
    private String remoteHost;
    private Boolean signOutFromOtherDevice;

    private boolean samlUser;
    

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRemoteHost() {
        return remoteHost;
    }

    public void setRemoteHost(String remoteHost) {
        this.remoteHost = remoteHost;
    }
    
    public String getLoginSessionID() {
        return loginSessionID;
    }

    public void setLoginSessionID(String loginSessionID) {
        this.loginSessionID = loginSessionID;
    }

    public String getModuleId() {
        return moduleId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public boolean isSamlUser() {
        return samlUser;
    }

    public void setSamlUser(boolean samlUser) {
        this.samlUser = samlUser;
    }

    public Boolean getSignOutFromOtherDevice() {
        return signOutFromOtherDevice;
    }

    public void setSignOutFromOtherDevice(Boolean signOutFromOtherDevice) {
        this.signOutFromOtherDevice = signOutFromOtherDevice;
    }

    @Override
    public String toString() {
        return "UserLoginRequestDTO{" +
                "loginId='" + loginId + '\'' +
                ", password='" + password + '\'' +
                ", moduleId='" + moduleId + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", loginSessionID='" + loginSessionID + '\'' +
                ", remoteHost='" + remoteHost + '\'' +
                ", samlUser=" + samlUser +
                '}';
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "User Login request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
