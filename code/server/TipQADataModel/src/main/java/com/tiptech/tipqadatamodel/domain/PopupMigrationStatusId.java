package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class PopupMigrationStatusId implements Serializable {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "FORM_ID", nullable = false)
    private long formId;
    @Column(name = "MODULE", nullable = false, length = 3)
    private String module;

    public PopupMigrationStatusId() {
    }

    public PopupMigrationStatusId(String businessUnit, long formId, String module) {
        this.businessUnit = businessUnit;
        this.formId = formId;
        this.module = module;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getFormId() {
        return formId;
    }

    public void setFormId(long formId) {
        this.formId = formId;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof PopupMigrationStatusId that)) return false;
        return getFormId() == that.getFormId() && Objects.equals(getBusinessUnit(), that.getBusinessUnit()) && Objects.equals(getModule(), that.getModule());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getBusinessUnit(), getFormId(), getModule());
    }
}