package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GInterfaceProfileId implements Serializable {
    @Column(name = "PROFILE_NAME", nullable = false, length = 20)
    private String profileName;

    public GInterfaceProfileId() {
    }

    public String getProfileName() {
        return profileName;
    }

    public void setProfileName(String profileName) {
        this.profileName = profileName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GInterfaceProfileId that)) return false;
        return getProfileName().equals(that.getProfileName());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getProfileName());
    }
}