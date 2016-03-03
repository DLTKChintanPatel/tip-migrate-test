
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import java.sql.Clob;

public class GridLayoutDTO extends BaseDTO{
    private String loginId;
    private String moduleId;
    private String screenName;
    private Clob LData;

    public GridLayoutDTO(){}
    
    public GridLayoutDTO(GUserSettings gUserSettings){
        if (gUserSettings != null){
            this.loginId = gUserSettings.getLoginid();
            this.moduleId = gUserSettings.getModule();
            this.screenName = gUserSettings.getGenericName();
            this.LData = gUserSettings.getLData();
        }
        else {
             this.loginId = null;
             this.moduleId = null;
             this.screenName = null;
             this.LData = null;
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
    
    public Clob getLData() {
        return LData;
    }

    public void setLData(Clob LData) {
        this.LData = LData;
    }
}
