// LINT_TAG 7F064BA97895DD8F1CDBB85CB2FC682ACA2CB4A935E339B61552F880B3DFC72
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import javax.persistence.Entity;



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
    
    public QSavedQuery() {
    }
    
    public QSavedQuery(long id, String ownerId, String name, String qType, String qDefault, String conditions) {
        this.id = id;
        this.ownerId = ownerId;
        this.name = name;
        this.qType = qType;
        this.qDefault = qDefault;
        this.conditions = conditions;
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
    
}
