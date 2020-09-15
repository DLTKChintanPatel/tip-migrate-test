// LINT_TAG EEEBA203F06DFE01E7966E0AAC30194C703F938475C9FE36313680109ED8FCBE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.QSavedQuerySecGrpRel;
import java.util.List;

/**
 *
 * @author Paul
 */
public class QSavedQueryDTO {

    private long id;
    private String ownerId;
    private String name;
    private String qType;
    private String qDefault;
    private String qMachine;
    private String savePublic;
    private String conditions;
    private String businessUnit;
    private List<QSavedQuerySecGrpRel> securityGroups;

    public QSavedQueryDTO () {
    }

    public long getId () {
        return id;
    }

    public void setId ( long id ) {
        this.id = id;
    }

    public String getOwnerId () {
        return ownerId;
    }

    public void setOwnerId ( String ownerId ) {
        this.ownerId = ownerId;
    }

    public String getName () {
        return name;
    }

    public void setName ( String name ) {
        this.name = name;
    }

    public String getqType () {
        return qType;
    }

    public void setqType ( String qType ) {
        this.qType = qType;
    }

    public String getqDefault () {
        return qDefault;
    }

    public void setqDefault ( String qDefault ) {
        this.qDefault = qDefault;
    }

    public String getqMachine () {
        return qMachine;
    }

    public void setqMachine ( String qMachine ) {
        this.qMachine = qMachine;
    }

    public String getConditions () {
        return conditions;
    }

    public void setConditions ( String conditions ) {
        this.conditions = conditions;
    }

    public List<QSavedQuerySecGrpRel> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<QSavedQuerySecGrpRel> securityGroups) {
        this.securityGroups = securityGroups;
    }

    public String getSavePublic() {
        return savePublic;
    }

    public void setSavePublic(String savePublic) {
        this.savePublic = savePublic;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
