package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GUiLayoutId implements Serializable {
    @Column(name = "SCREEN_NAME", nullable = false, length = 80)
    private String screenName;
    @Column(name = "TYPE_CODE", nullable = false, length = 30)
    private String typeCode;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GUiLayoutId() {
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GUiLayoutId that)) return false;
        return getTypeRev() == that.getTypeRev() && getScreenName().equals(that.getScreenName()) && getTypeCode().equals(that.getTypeCode()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getScreenName(), getTypeCode(), getTypeRev(), getBusinessUnit());
    }
}