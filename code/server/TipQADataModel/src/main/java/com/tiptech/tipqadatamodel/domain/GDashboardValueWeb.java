// LINT_TAG FF8A1F89737690753244012E27FF4969C2831A27BD21CC99FA86B1EF8949EB2A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author prashant
 */
@Entity
@Table(name = "G_DASHBOARD_VALUE_WEB")
public class GDashboardValueWeb extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "G_DASHBOARD_VALUE_WEB_PK")
     private long gDashboardValueWebPk;
     @Column(name = "ITEM_ID", nullable = false)
     private long itemId;
     @Lob
     @Column(name = "DRILLDOWN_VALUE")
     private Clob drilldownValue;
     @Column(name = "SNAPSHOT_DATETIME", nullable = false, length = 7)
     private Date snapshotDatetime;
     @Column(name = "VALUE")
     private Long value;
     @Column(name = "FIELDNAME", length = 64)
     private String fieldName;
     @Column(name = "SLOPE")
     private BigDecimal slope;

    public long getgDashboardValueWebPk() {
        return gDashboardValueWebPk;
    }

    public void setgDashboardValueWebPk(long gDashboardValueWebPk) {
        this.gDashboardValueWebPk = gDashboardValueWebPk;
    }
    
    public long getItemId() {
        return itemId;
    }

    public void setItemId(long itemId) {
        this.itemId = itemId;
    }

    public Clob getDrilldownValue() {
        return drilldownValue;
    }

    public void setDrilldownValue(Clob drilldownValue) {
        this.drilldownValue = drilldownValue;
    }

    public Date getSnapshotDatetime() {
        return snapshotDatetime;
    }

    public void setSnapshotDatetime(Date snapshotDatetime) {
        this.snapshotDatetime = snapshotDatetime;
    }

    public Long getValue() {
        return value;
    }

    public void setValue(Long value) {
        this.value = value;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public BigDecimal getSlope() {
        return slope;
    }

    public void setSlope(BigDecimal slope) {
        this.slope = slope;
    }
}