// LINT_TAG BEED774207ECDFAFDF2627E2BB69247B62383B9208E7BD9705D040201AE6D088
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
    private String savePublic;
    
    public QSavedQuery() {
        this.savePublic = "F";
    }
    
    public QSavedQuery(long id, String ownerId, String name, String qType, String qDefault, String conditions) {
        this.id = id;
        this.ownerId = ownerId;
        this.name = name;
        this.qType = qType;
        this.qDefault = qDefault;
        this.conditions = conditions;
        this.savePublic = "F";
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
}
