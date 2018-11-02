// LINT_TAG 52C85E6F525850B705872B9DBBD86D40EDCE3D1674D9895B304D32397852C165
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
         
    
     
}
