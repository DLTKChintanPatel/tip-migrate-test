// LINT_TAG 559D17F36407F249EB64B565898DE98CEEDBBDCA615F9EDD6B9E5A2C6DCF3A47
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

    @Override
    public String toString() {
        return "QOpGroup{" + "name=" + name + ", query=" + query + '}';
    }

}
