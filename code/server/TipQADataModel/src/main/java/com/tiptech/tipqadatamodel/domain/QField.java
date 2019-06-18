// LINT_TAG D84ABD987A1EE20483AA471C243E8CEEE9E633DAA4C15C9FFC256173A9CC345A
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
public class QField extends DomainBase {
    private long id;
    private String displayKey;
    private String groupingKey;
    private String qOpGroupName;
    private String dbField;
    
    public QField() {
    }
    
    public QField(long id, String displayKey, String groupingKey, String qOpGroupName, String dbField) {
        this.id = id;
        this.displayKey = displayKey;
        this.groupingKey = groupingKey;
        this.qOpGroupName = qOpGroupName;
        this.dbField = dbField;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public String getGroupingKey() {
        return groupingKey;
    }

    public void setGroupingKey(String groupingKey) {
        this.groupingKey = groupingKey;
    }

    public String getqOpGroupName() {
        return qOpGroupName;
    }

    public void setqOpGroupName(String qOpGroupName) {
        this.qOpGroupName = qOpGroupName;
    }

    public String getDbField() {
        return dbField;
    }

    public void setDbField(String dbField) {
        this.dbField = dbField;
    }

    @Override
    public String toString() {
        return "QField{" + "id=" + id + ", displayKey=" + displayKey + ", groupingKey=" + groupingKey + ", qOpGroupName=" + qOpGroupName + ", dbField=" + dbField + '}';
    }
    
    
}
