package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;


public class GUiElementsRevisionsId implements Serializable {

    private String moduleName;
    private long moduleSn;
    private long elementId;
    private long elementPk;
    private long elementRevision;

    private String businessUnit;

    public GUiElementsRevisionsId(String moduleName, long moduleSn, long elementId, long elementPk, long elementRevision, String businessUnit) {
        this.moduleName = moduleName;
        this.moduleSn = moduleSn;
        this.elementId = elementId;
        this.elementPk = elementPk;
        this.elementRevision = elementRevision;
        this.businessUnit = businessUnit;
    }



    public GUiElementsRevisionsId(){

    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public long getElementPk() {
        return elementPk;
    }

    public void setElementPk(long elementPk) {
        this.elementPk = elementPk;
    }

    public long getElementRevision() {
        return elementRevision;
    }

    public void setElementRevision(long elementRevision) {
        this.elementRevision = elementRevision;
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
        if (o == null || getClass() != o.getClass()) return false;
        GUiElementsRevisionsId that = (GUiElementsRevisionsId) o;
        return moduleSn == that.moduleSn && elementId == that.elementId && elementPk == that.elementPk && elementRevision == that.elementRevision && java.util.Objects.equals(moduleName, that.moduleName) && java.util.Objects.equals(businessUnit, that.businessUnit);
    }

    @Override
    public int hashCode() {
        return Objects.hash(moduleName, moduleSn, elementId, elementPk, elementRevision, businessUnit);
    }
}
