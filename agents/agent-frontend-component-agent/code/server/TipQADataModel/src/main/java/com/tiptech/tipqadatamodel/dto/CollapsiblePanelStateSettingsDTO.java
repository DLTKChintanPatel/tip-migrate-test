// LINT_TAG EDEA72138A0C0B114F30BE59BEB120DFC77E1F9AAC4627139649AFB82B181E59
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GUserSettings;

import java.sql.Clob;
import java.sql.SQLException;

public class CollapsiblePanelStateSettingsDTO extends BaseDTO {
    protected long gUserSettingsPk;
    protected String loginId;
    protected String moduleId;
    protected String genericName;
    protected String configName;
    protected String ldata;

    public CollapsiblePanelStateSettingsDTO(){}

    public CollapsiblePanelStateSettingsDTO(GUserSettings gUserSettings) throws SQLException {
        if (gUserSettings != null){
            this.gUserSettingsPk = gUserSettings.getGUserSettingsPk();
            this.loginId = gUserSettings.getLoginid();
            this.moduleId = gUserSettings.getModule();
            this.genericName = gUserSettings.getGenericName();
            this.configName = gUserSettings.getSData();
            Clob clob = gUserSettings.getLData();
            this.ldata = clob.getSubString(1, (int) clob.length());
        }
        else {
            this.loginId = null;
            this.moduleId = null;
            this.genericName = null;
            this.configName = null;
            this.ldata = null;
        }
    }

    public long getgUserSettingsPk() {
        return gUserSettingsPk;
    }

    public void setgUserSettingsPk(long gUserSettingsPk) {
        this.gUserSettingsPk = gUserSettingsPk;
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

    public String getGenericName() {
        return genericName;
    }

    public void setGenericName(String genericName) {
        this.genericName = genericName;
    }

    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public String getLdata() {
        return ldata;
    }

    public void setLdata(String ldata) {
        this.ldata = ldata;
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
}
