package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GDepartmentToAprovalsExtId implements Serializable {
    private long gdepartmentToAprovalsPk;

    public GDepartmentToAprovalsExtId() {
    }

    public long getGdepartmentToAprovalsPk() {
        return gdepartmentToAprovalsPk;
    }

    public void setGdepartmentToAprovalsPk(long gdepartmentToAprovalsPk) {
        this.gdepartmentToAprovalsPk = gdepartmentToAprovalsPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GDepartmentToAprovalsExtId that)) return false;
        return getGdepartmentToAprovalsPk() == that.getGdepartmentToAprovalsPk();
    }

    @Override
    public int hashCode() {
        return Objects.hash(getGdepartmentToAprovalsPk());
    }
}
