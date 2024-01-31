// LINT_TAG 2AD6F8FF98D89D977EA1BF90D0EA3BD716624E1C0C970097BD95BDF405731895
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUserSettings;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.List;


public class GridConfigDTO extends GridLayoutDTO{
    
    private boolean isPublic;
    private List<String> securityGroups;
    private String businessUnit;
    private String whereFrom;
    
    public GridConfigDTO(){}

    public GridConfigDTO(GUserSettings gUserSettings) throws SQLException{
        if (gUserSettings != null){
            this.gUserSettingsPk = gUserSettings.getGUserSettingsPk();
            this.loginId = gUserSettings.getLoginid();
            this.moduleId = gUserSettings.getModule();
            this.screenName = gUserSettings.getGenericName();
            this.configName = gUserSettings.getSData();
            Clob clob = gUserSettings.getLData();
            this.ldata = clob.getSubString(1, (int) clob.length());
        }
        else {
             this.loginId = null;
             this.moduleId = null;
             this.screenName = null;
             this.configName = null;
             this.ldata = null;
        }
    }
    
    public boolean getIsPublic() {
        return isPublic;
    }

    public void setIsPublic(boolean isPublic) {
        this.isPublic = isPublic;
    }

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhereFrom() {
        return whereFrom;
    }

    public void setWhereFrom(String whereFrom) {
        this.whereFrom = whereFrom;
    }


    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Grid Config request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
