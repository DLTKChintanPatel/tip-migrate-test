/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "POPUP_MIGRATION_STATUS")
public class PopupMigrationStatus extends DomainBase {
    @EmbeddedId
    private PopupMigrationStatusId popupMigrationStatusId;
    @Transient
    private long formId;
    @Transient
    private String module;
    @Transient
    private String businessUnit;
    @Column(name = "DATE_COMPLETED", length = 7)
    private Date dateCompleted;

    public PopupMigrationStatus() {
        this.popupMigrationStatusId = new PopupMigrationStatusId();
    }

    public PopupMigrationStatus(long formId, String module, String businessUnit, Date dateCompleted) {
        this.popupMigrationStatusId = new PopupMigrationStatusId(businessUnit, formId, module);
        this.formId = formId;
        this.module = module;
        this.businessUnit = businessUnit;
        this.dateCompleted = dateCompleted;
    }

    public PopupMigrationStatusId getPopupMigrationStatusId() {
        return popupMigrationStatusId;
    }

    public void setPopupMigrationStatusId(PopupMigrationStatusId popupMigrationStatusId) {
        this.popupMigrationStatusId = popupMigrationStatusId;
        this.setBusinessUnit(popupMigrationStatusId.getBusinessUnit());
        this.setFormId(popupMigrationStatusId.getFormId());
        this.setModule(popupMigrationStatusId.getModule());
    }

    public long getFormId() {
        return formId;
    }

    public void setFormId(long formId) {
        this.formId = formId;
        this.popupMigrationStatusId.setFormId(formId);
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
        this.popupMigrationStatusId.setModule(module);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.popupMigrationStatusId.setBusinessUnit(businessUnit);
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }
    
    
}