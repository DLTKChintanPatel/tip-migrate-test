// LINT_TAG 639B26835469F2B364BE2311F3421AAF0B44F60C6850A739EF69232AFFA27B51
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
public class QOperation extends DomainBase {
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

    @Override
    public String toString() {
        return "QOperation{" + "id=" + id + ", displayKey=" + displayKey + ", qOpGroupName=" + qOpGroupName + ", template=" + template + ", valueType=" + valueType + ", valueAllowed=" + valueAllowed + '}';
    }
    
    
}
