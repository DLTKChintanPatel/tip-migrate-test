// LINT_TAG 2A2AB6F7350CFC3EC75470124AF586614AD069F73A628E380B9B9D7A0ECF5858
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SaveSnPwAdminRequestDTO extends BaseRequestDTO{
    SnPwadmin snPwadmin;
    String securityGroup;

    public SnPwadmin getSnPwadmin() {
        return snPwadmin;
    }

    public void setSnPwadmin(SnPwadmin snPwadmin) {
        this.snPwadmin = snPwadmin;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (result && this.getSecurityGroup()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nSecurity Group : " + getSecurityGroup();
            result = false;
            throw new IllegalArgumentException(message);
        }
        return result;
    }
}
