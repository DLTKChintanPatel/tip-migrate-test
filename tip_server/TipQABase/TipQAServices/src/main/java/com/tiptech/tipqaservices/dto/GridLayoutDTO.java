
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import java.sql.Clob;
import java.sql.SQLException;

public class GridLayoutDTO extends BaseDTO{
    private String loginId;
    private String moduleId;
    private String screenName;
    private String ldata;  // rjw: had issues with LData coming from client, so went with all lowercase

    public GridLayoutDTO(){}
    
    public GridLayoutDTO(GUserSettings gUserSettings) throws SQLException{
        if (gUserSettings != null){
            this.loginId = gUserSettings.getLoginid();
            this.moduleId = gUserSettings.getModule();
            this.screenName = gUserSettings.getGenericName();
            Clob clob = gUserSettings.getLData();
            this.ldata = clob.getSubString(1, (int) clob.length());
        }
        else {
             this.loginId = null;
             this.moduleId = null;
             this.screenName = null;
             this.ldata = null;
        }
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getModuleId() {
        return moduleId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
    
    public String getLdata() {
        return ldata;
    }

    public void setLdata(String ldata) {
        this.ldata = ldata;
    }
    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n moduleId : ")
                .append(this.moduleId)
                .append("/n screenName : ")
                .append(this.screenName)
                .append("/n ldata : ")
                .append(this.ldata);

            return strBu.toString(); 
    }
}
