package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class GUserSettingsToSecurityId implements Serializable {
    private static final long serialVersionUID = 1L;

    private long gUserSettingsPk;
    private long acSecurityGroupPk;

    public GUserSettingsToSecurityId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GUserSettingsToSecurityId)) return false;
        GUserSettingsToSecurityId other = (GUserSettingsToSecurityId) o;
        return gUserSettingsPk == other.gUserSettingsPk &&
                acSecurityGroupPk == other.acSecurityGroupPk;
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(gUserSettingsPk, acSecurityGroupPk);
    }
}
