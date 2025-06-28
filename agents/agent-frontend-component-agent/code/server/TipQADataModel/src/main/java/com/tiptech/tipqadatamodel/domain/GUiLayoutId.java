package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GUiLayoutId implements Serializable {
    private String screenName;
    private String typeCode;
    private long typeRev;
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
