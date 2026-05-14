// LINT_TAG 981A92827A2802DC0A37871F45181FE8A730E9D298E6BE4B23B8A4591267F24A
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
@Table(name = "Q_FIELD")
public class QField extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ID")
    private long id;
    @Column(name = "DISPLAY_KEY", nullable = false, length = 50)
    private String displayKey;
    @Column(name = "GROUPING_KEY", length = 50)
    private String groupingKey;
    @Column(name = "Q_OP_GROUP_NAME", length = 20)
    private String qOpGroupName;
    @Column(name = "DB_FIELD", nullable = false, length = 349)
    private String dbField;
    @Column(name = "FORCE_UPPER", length = 1)
    private String forceUpper;
    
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

    public String getForceUpper() {
        return forceUpper;
    }

    public void setForceUpper(String forceUpper) {
        this.forceUpper = forceUpper;
    }

    @Override
    public String toString() {
        return "QField{" + "id=" + id + ", displayKey=" + displayKey + ", groupingKey=" + groupingKey + ", qOpGroupName=" + qOpGroupName + ", dbField=" + dbField + ", forceUpper=" + forceUpper + '}';
    }
    
    
}