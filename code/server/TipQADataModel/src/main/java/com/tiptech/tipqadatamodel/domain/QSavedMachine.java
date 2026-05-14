// LINT_TAG 188AAF0F54DD9296593248BF37DDB792DA87F916B8E530BDC0B4972ADAD939E7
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
/**
 *
 * @author Paul
 */
@Entity
@Table(name = "Q_SAVED_MACHINE")
public class QSavedMachine extends DomainBase {
    @EmbeddedId
    private QSavedMachineId qSavedMachineId;
    @Transient
    private String ownerId;
    @Column(name = "NAME", nullable = false, length = 54)
    private String name;
    @Transient
    private String businessUnit;
    @Column(name = "DATE_MODIFIED", nullable = false, length = 3)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @Column(name = "CONDITIONS", length = 999999)
    private String conditions;

    public QSavedMachine () {
        this.qSavedMachineId = new QSavedMachineId();
    }

    public QSavedMachineId getqSavedMachineId() {
        return qSavedMachineId;
    }

    public void setqSavedMachineId(QSavedMachineId qSavedMachineId) {
        this.qSavedMachineId = qSavedMachineId;
        this.setBusinessUnit(qSavedMachineId.getBusinessUnit());
        this.setOwnerId(qSavedMachineId.getOwnerId());
    }

    public String getOwnerId () {
        return ownerId;
    }

    public void setOwnerId ( String ownerId ) {
        this.ownerId = ownerId;
        this.qSavedMachineId.setOwnerId(ownerId);
    }

    public String getBusinessUnit () {
        return businessUnit;
    }
    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
        this.qSavedMachineId.setBusinessUnit(businessUnit);
    }

    public String getName () {
        return name;
    }

    public void setName ( String name ) {
        this.name = name;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public String getConditions () {
        return conditions;
    }

    public void setConditions ( String conditions ) {
        this.conditions = conditions;
    }

}