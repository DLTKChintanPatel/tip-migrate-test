// LINT_TAG F0B297BF88FE685AD328A22D1668281F9B4EE76FB1C95EA5FBCEA9BF1A1A77C2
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
    private String supervisedLoginId;
    private List<QSavedQueryAcIdRelDTO> loginIds;

    private String additionalProperties;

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

    public List<QSavedQueryAcIdRelDTO> getLoginIds() {
        return loginIds;
    }

    public void setLoginIds(List<QSavedQueryAcIdRelDTO> loginIds) {
        this.loginIds = loginIds;
    }

    public String getSupervisedLoginId() {
        return supervisedLoginId;
    }

    public void setSupervisedLoginId(String supervisedLoginId) {
        this.supervisedLoginId = supervisedLoginId;
    }

    public String getAdditionalProperties() {
        return additionalProperties;
    }

    public void setAdditionalProperties(String additionalProperties) {
        this.additionalProperties = additionalProperties;
    }
}
