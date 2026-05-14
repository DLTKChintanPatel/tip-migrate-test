// LINT_TAG CF1BE29E3C1CA61EE5D9915A4ECC7D153A1B5FC496CB78D4B55EC1D68392E680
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
@Table(name = "Q_OP_GROUP")
public class QOpGroup extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NAME")
    private String name;
    @Column(name = "QUERY", length = 999999)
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

    @Override
    public String toString() {
        return "QOpGroup{" + "name=" + name + ", query=" + query + '}';
    }

}