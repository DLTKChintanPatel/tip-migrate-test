package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.sql.SQLException;
import java.sql.Clob;
import com.tiptech.tipqadatamodel.domain.GUserSettings;



public class SplitterSettingsDTO extends BaseDTO{
    protected long gUserSettingsPk;
    protected String loginId;
    protected String moduleId;
    protected String screenName;
    protected String configName;
    protected String ldata;
    
    public SplitterSettingsDTO(){}
    
    public SplitterSettingsDTO(GUserSettings gUserSettings) throws SQLException{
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

    public void setgUserSettingsPk(long gUserSettingsPk) {
        this.gUserSettingsPk = gUserSettingsPk;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public void setLdata(String ldata) {
        this.ldata = ldata;
    }

    public long getgUserSettingsPk() {
        return gUserSettingsPk;
    }

    public String getLoginId() {
        return loginId;
    }

    public String getModuleId() {
        return moduleId;
    }

    public String getScreenName() {
        return screenName;
    }

    public String getConfigName() {
        return configName;
    }

    public String getLdata() {
        return ldata;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result;
        if (this.getLoginId() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n moduleId : ")
                .append(this.moduleId)
                .append("/n screenName : ")
                .append(this.screenName)
                .append("/n configName : ")
                .append(this.configName)
                .append("/n ldata : ")
                .append(this.ldata);

            return strBu.toString(); 
    }
}
