// LINT_TAG 4977BA995CFF9E3984329ED3ECA7739B8017ECE14E4A4C27289CF256CEEA1720
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class QFieldDTO {

    private long id;
    private String displayKey;
    private String groupingKey;
    private String qOpGroupName;
    private String mruName;
    private String modalName;
    private String dbField;
    private boolean forceUpper;

    private String displayName;

    public QFieldDTO () {
    }

    public long getId () {
        return id;
    }

    public void setId ( long id ) {
        this.id = id;
    }

    public String getDisplayKey () {
        return displayKey;
    }

    public void setDisplayKey ( String displayKey ) {
        this.displayKey = displayKey;
    }

    public String getGroupingKey () {
        return groupingKey;
    }

    public void setGroupingKey ( String groupingKey ) {
        this.groupingKey = groupingKey;
    }

    public String getqOpGroupName () {
        return qOpGroupName;
    }

    public void setqOpGroupName ( String qOpGroupName ) {
        this.qOpGroupName = qOpGroupName;
    }

    public String getMruName () {
        return mruName;
    }

    public void setMruName ( String mruName ) {
        this.mruName = mruName;
    }

    public String getModalName () {
        return modalName;
    }

    public void setModalName ( String modalName ) {
        this.modalName = modalName;
    }

    public boolean getForceUpper() {
        return forceUpper;
    }

    public void setForceUpper(boolean forceUpper) {
        this.forceUpper = forceUpper;
    }

    public String getDbField() {
        return dbField;
    }

    public void setDbField(String dbField) {
        this.dbField = dbField;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    @Override
    public String toString() {
        return "QFieldDTO{" + "id=" + id + ", displayKey=" + displayKey + ", groupingKey=" + groupingKey + ", qOpGroupName=" + qOpGroupName + ", mruName=" + mruName + ", modalName=" + modalName + ", forceUpper=" + forceUpper + '}';
    }
    

}
