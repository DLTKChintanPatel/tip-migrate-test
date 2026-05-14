package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GDepartmentToAprovalsExtId implements Serializable {
    @Column(name = "G_DEPARTMENT_TO_APROVALS_PK", nullable = false)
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