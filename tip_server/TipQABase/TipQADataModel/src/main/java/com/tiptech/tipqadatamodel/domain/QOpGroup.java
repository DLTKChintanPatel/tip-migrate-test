/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

/**
 *
 * @author Paul
 */
public class QOpGroup implements Serializable {
    private String name;
    private String query;
    private String template;
    private String valueType;
    private String valueAllowed;
    
    public QOpGroup() {
    }
    
    public QOpGroup(String name, String query, String template, String valueType, String valueAllowed) {
        this.name = name;
        this.query = query;
        this.template = template;
        this.valueType = valueType;
        this.valueAllowed = valueAllowed;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public String getTemplate() {
        return template;
    }

    public void setTemplate(String template) {
        this.template = template;
    }

    public String getValueType() {
        return valueType;
    }

    public void setValueType(String valueType) {
        this.valueType = valueType;
    }

    public String getValueAllowed() {
        return valueAllowed;
    }

    public void setValueAllowed(String valueAllowed) {
        this.valueAllowed = valueAllowed;
    }
    
}
