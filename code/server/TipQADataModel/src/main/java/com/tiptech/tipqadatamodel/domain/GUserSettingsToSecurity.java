// LINT_TAG 9E9FCD29B14215D5661BF1DB14C626A652E6333074ECDD6AF3715288D30E9D44
package com.tiptech.tipqadatamodel.domain;

public class GUserSettingsToSecurity extends DomainBase{
    private long gUserSettingsPk;    
    private long acSecurityGroupPk;

    public long getgUserSettingsPk() {
        return gUserSettingsPk;
    }

    public void setgUserSettingsPk(long gUserSettingsPk) {
        this.gUserSettingsPk = gUserSettingsPk;
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
    }
}
