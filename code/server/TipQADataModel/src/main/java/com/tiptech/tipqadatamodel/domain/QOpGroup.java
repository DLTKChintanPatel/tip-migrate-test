// LINT_TAG 86F11302ACBE657BF21480B8593531DEC3A67B0AAB0F16BCDBE1764CDF2047E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import javax.persistence.Entity;

/**
 *
 * @author Paul
 */
@Entity
public class QOpGroup implements Serializable {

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
