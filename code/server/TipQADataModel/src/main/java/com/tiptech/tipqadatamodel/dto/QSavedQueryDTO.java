/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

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
    private String conditions;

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

}
