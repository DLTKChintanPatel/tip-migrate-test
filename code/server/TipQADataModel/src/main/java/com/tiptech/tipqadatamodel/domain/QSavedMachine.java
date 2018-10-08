// LINT_TAG DB615A7B4ACB4EF7FDC35B0ECE9A7E5565FF1F40A3B7B3328597D2CE13D6CAA0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;
import javax.persistence.Entity;

/**
 *
 * @author Paul
 */
@Entity
public class QSavedMachine implements Serializable {

    private String ownerId;
    private String name;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String conditions;

    public QSavedMachine () {
    }

    public String getOwnerId () {
        return ownerId;
    }

    public void setOwnerId ( String ownerId ) {
        this.ownerId = ownerId;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public String getName () {
        return name;
    }

    public void setName ( String name ) {
        this.name = name;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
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
