// LINT_TAG D57190907B10BB7ECF716F81B0236B4B147F0E3E3B85F3D40178834245818EB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import jakarta.persistence.Entity;



/**
 *
 * @author Paul
 */
@Entity
public class QSavedQuery extends DomainBase {
    private long id;
    private String ownerId;
    private String name;
    private String qType;
    private String qDefault;
    private String conditions;
    private String savePublic;
    private String businessUnit;
    private String supervisedLoginId;

    private String additionalProperties;
    
    public QSavedQuery() {
        this.savePublic = "F";
    }
    
    public QSavedQuery(long id, String ownerId, String name, String qType, String qDefault, String conditions, String businessUnit) {
        this.id = id;
        this.ownerId = ownerId;
        this.name = name;
        this.qType = qType;
        this.qDefault = qDefault;
        this.conditions = conditions;
        this.savePublic = "F";
        this.businessUnit = businessUnit;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getqType() {
        return qType;
    }

    public void setqType(String qType) {
        this.qType = qType;
    }

    public String getqDefault() {
        return qDefault;
    }

    public void setqDefault(String qDefault) {
        this.qDefault = qDefault;
    }

    public String getConditions() {
        return conditions;
    }

    public void setConditions(String conditions) {
        this.conditions = conditions;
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
