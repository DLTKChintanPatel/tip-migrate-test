// LINT_TAG D57190907B10BB7ECF716F81B0236B4B147F0E3E3B85F3D40178834245818EB2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


/**
 *
 * @author Paul
 */
@Entity
@Table(name = "Q_SAVED_QUERY")
public class QSavedQuery extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ID")
    private long id;
    @Column(name = "OWNER_ID", nullable = false, length = 8)
    private String ownerId;
    @Column(name = "NAME", nullable = false, length = 50)
    private String name;
    @Column(name = "Q_TYPE", nullable = false, length = 20)
    private String qType;
    @Column(name = "Q_DEFAULT", length = 1)
    private String qDefault;
    @Column(name = "CONDITIONS", length = 999999)
    private String conditions;
    @Column(name = "SAVE_PUBLIC", nullable = false, length = 1)
    private String savePublic;
    @Column(name = "BUSINESS_UNIT", length = 3)
    private String businessUnit;
    @Column(name = "SUPERVISED_LOGIN_ID", nullable = false, length = 1)
    private String supervisedLoginId;

    @Column(name = "ADDITIONAL_PROPERTIES", length = 999999)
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