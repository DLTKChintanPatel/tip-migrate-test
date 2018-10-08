// LINT_TAG 5D5920BFB0906D4CC2A47B2ACE51D9618CC61B4816ECEFBBDD85B269800096FE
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
public class QOperation implements Serializable {
    private String id;
    private String displayKey;
    private String qOpGroupName;
    private String template;
    private String valueType;
    private String valueAllowed;
    
    public QOperation() {
    }
    
    public QOperation(String id, String displayKey, String qOpGroupName, String template, String valueType, String valueAllowed) {
        this.id = id;
        this.displayKey = displayKey;
        this.qOpGroupName = qOpGroupName;
        this.template = template;
        this.valueType = valueType;
        this.valueAllowed = valueAllowed;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public String getqOpGroupName() {
        return qOpGroupName;
    }

    public void setqOpGroupName(String qOpGroupName) {
        this.qOpGroupName = qOpGroupName;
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
