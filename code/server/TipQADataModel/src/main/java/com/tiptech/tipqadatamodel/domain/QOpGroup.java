// LINT_TAG FE607F046C237C05E6250F8DCB14D0B4BC6C37B1820B2A2C6E45E2A5FF21F5B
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
public class QOpGroup extends DomainBase {

    private String name;
    private String query;

    public QOpGroup () {
    }

    public String getName () {
        return name;
    }

    public void setName ( String name ) {
        this.name = name;
    }

    public String getQuery () {
        return query;
    }

    public void setQuery ( String query ) {
        this.query = query;
    }

}
