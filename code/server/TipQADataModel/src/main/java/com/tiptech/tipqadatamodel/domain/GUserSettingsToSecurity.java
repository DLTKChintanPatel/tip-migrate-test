// LINT_TAG 9E9FCD29B14215D5661BF1DB14C626A652E6333074ECDD6AF3715288D30E9D44
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@IdClass(GUserSettingsToSecurityId.class)
@Entity
@Table(name = "G_USER_SETTINGS_TO_SECURITY")
public class GUserSettingsToSecurity extends DomainBase{
    @Id
    @Column(name = "G_USER_SETTINGS_PK", nullable = false)
    private long gUserSettingsPk;    
    @Id
    
    @Column(name = "AC_SECURITY_GROUP_PK", nullable = false)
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