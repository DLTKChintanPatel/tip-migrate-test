// LINT_TAG 86BD1DCCFA543A3B4C8235B819D671B851B16AC1DE6BAB8D7F1CBB83BFC6ABC2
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
@Table(name = "Q_OPERATION")
public class QOperation extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ID")
    private String id;
    @Column(name = "DISPLAY_KEY", nullable = false, length = 50)
    private String displayKey;
    @Column(name = "Q_OP_GROUP_NAME", nullable = false, length = 20)
    private String qOpGroupName;
    @Column(name = "TEMPLATE", nullable = false, length = 200)
    private String template;
    @Column(name = "VALUE_TYPE", length = 20)
    private String valueType;
    @Column(name = "VALUE_ALLOWED", nullable = false, length = 1)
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