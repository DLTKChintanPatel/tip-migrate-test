package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GTaskCodeId implements Serializable {

    private String taskCode;
    private String businessUnit;

    public GTaskCodeId() {
    }

    public GTaskCodeId(String taskCode, String businessUnit) {
        this.taskCode = taskCode;
        this.businessUnit = businessUnit;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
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
        if (!(o instanceof GTaskCodeId that)) return false;
        return getTaskCode().equals(that.getTaskCode()) && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getTaskCode(), getBusinessUnit());
    }
}
