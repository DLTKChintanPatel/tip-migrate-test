// LINT_TAG C4DBCF8AC579B8CC38F31E8B1710F8C7F00EDB51AEEC0C7FE4F5B049353F8CA7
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
public class QTypeFields implements Serializable {

    private String qType;
    private long qFieldId;
    private int qOrder;
    private String groupingKey;
    private String qOpGroupName;
    private String mruName;
    private String modalName;

    public QTypeFields () {
    }

    public QTypeFields ( String qType, long qFieldId ) {
        this.qType = qType;
        this.qFieldId = qFieldId;
    }

    public String getqType () {
        return qType;
    }

    public void setqType ( String qType ) {
        this.qType = qType;
    }

    public long getqFieldId () {
        return qFieldId;
    }

    public void setqFieldId ( long qFieldId ) {
        this.qFieldId = qFieldId;
    }

    public int getqOrder () {
        return qOrder;
    }

    public void setqOrder ( int qOrder ) {
        this.qOrder = qOrder;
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

}
