// LINT_TAG B238DDD990EFCBCC52A2B25959EC0FF92FA88AB9F997824C74429A3F6B145FB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;


public class GUiElementsRevisions implements java.io.Serializable {
    
    private String moduleName;
    private long moduleSn;
    private long elementId;
    private long elementPk;
    private long elementRevision;
    private String businessUnit;

    public GUiElementsRevisions() {
    }

    public GUiElementsRevisions(String moduleName, long moduleSn, long elementId, long elementPk, long elementRevision, String businessUnit) {
        this.moduleName = moduleName;
        this.moduleSn = moduleSn;
        this.elementId = elementId;
        this.elementPk = elementPk;
        this.elementRevision = elementRevision;
        this.businessUnit = businessUnit;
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
    

}
