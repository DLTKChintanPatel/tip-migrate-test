// LINT_TAG 2A4E0D03D094FC42C57C5100929A2D0A73E7960AB1FCBC7C33C6A2D4FD1F9DF8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author prashant
 */
public class GDashboardValueWeb extends DomainBase {


     private long gDashboardValueWebPk;
     private long itemId;
     private Clob drilldownValue;
     private Date snapshotDatetime;
     private Long value;
     private String fieldName;
     private Long slope;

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

    public Long getSlope() {
        return slope;
    }

    public void setSlope(Long slope) {
        this.slope = slope;
    }
}
