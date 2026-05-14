// LINT_TAG AE329B57D1E862A26F7E1C6CA5830F738A63691045F8B38F33217C6209F37D62
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "G_UI_ELEMENTS_REVISIONS")
public class GUiElementsRevisions extends DomainBase {

    @EmbeddedId
    private GUiElementsRevisionsId gUiElementsRevisionsId;
    
    @Transient
    private String moduleName;
    @Transient
    private long moduleSn;
    @Transient
    private long elementId;
    @Transient
    private long elementPk;
    @Transient
    private long elementRevision;
    @Transient
    private String businessUnit;

    public GUiElementsRevisions() {
        this.gUiElementsRevisionsId = new GUiElementsRevisionsId();
    }

    public GUiElementsRevisions(String moduleName, long moduleSn, long elementId, long elementPk, long elementRevision, String businessUnit) {
        this.moduleName = moduleName;
        this.moduleSn = moduleSn;
        this.elementId = elementId;
        this.elementPk = elementPk;
        this.elementRevision = elementRevision;
        this.businessUnit = businessUnit;
        this.gUiElementsRevisionsId = new GUiElementsRevisionsId(moduleName, moduleSn, elementId, elementPk, elementRevision, businessUnit);
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
        this.gUiElementsRevisionsId.setModuleName(moduleName);
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
        this.gUiElementsRevisionsId.setModuleSn(moduleSn);
    }

    public long getElementId() {
        return elementId;
    }

    public GUiElementsRevisionsId getgUiElementsRevisionsId() {
        return gUiElementsRevisionsId;
    }

    public void setgUiElementsRevisionsId(GUiElementsRevisionsId gUiElementsRevisionsId) {
        this.gUiElementsRevisionsId = gUiElementsRevisionsId;
        this.moduleName = this.gUiElementsRevisionsId.getModuleName();
        this.moduleSn = this.gUiElementsRevisionsId.getModuleSn();
        this.elementId = this.gUiElementsRevisionsId.getElementId();
        this.elementPk = this.gUiElementsRevisionsId.getElementPk();
        this.elementRevision = this.gUiElementsRevisionsId.getElementRevision();
        this.businessUnit = this.gUiElementsRevisionsId.getBusinessUnit();
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
        this.gUiElementsRevisionsId.setElementId(elementId);
    }

    public long getElementPk() {
        return elementPk;
    }

    public void setElementPk(long elementPk) {
        this.elementPk = elementPk;
        this.gUiElementsRevisionsId.setElementPk(elementPk);
    }

    public long getElementRevision() {
        return elementRevision;
    }

    public void setElementRevision(long elementRevision) {
        this.elementRevision = elementRevision;
        this.gUiElementsRevisionsId.setElementRevision(elementRevision);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gUiElementsRevisionsId.setBusinessUnit(businessUnit);
    }
    

}