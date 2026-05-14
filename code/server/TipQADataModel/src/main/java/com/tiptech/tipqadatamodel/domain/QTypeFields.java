// LINT_TAG 819F4488F087CC7B9364A3731FB5901B720931CE679A9F657777EE041CEA42
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "Q_TYPE_FIELDS")
public class QTypeFields extends DomainBase {

    @EmbeddedId
    private QTypeFieldsId qTypeFieldsId;
    @Transient
    private String qType;
    @Transient
    private long qFieldId;
    @Column(name = "Q_ORDER")
    private int qOrder;
    @Column(name = "GROUPING_KEY", length = 50)
    private String groupingKey;
    @Column(name = "Q_OP_GROUP_NAME", length = 20)
    private String qOpGroupName;
    @Column(name = "MRU_NAME", length = 30)
    private String mruName;
    @Column(name = "MODAL_NAME", length = 120)
    private String modalName;

    public QTypeFields () {
        this.qTypeFieldsId = new QTypeFieldsId();
    }

    public QTypeFields ( String qType, long qFieldId ) {
        this.qType = qType;
        this.qFieldId = qFieldId;
        this.qTypeFieldsId = new QTypeFieldsId(qType, qFieldId);
    }

    public QTypeFieldsId getqTypeFieldsId() {
        return qTypeFieldsId;
    }

    public void setqTypeFieldsId(QTypeFieldsId qTypeFieldsId) {
        this.qTypeFieldsId = qTypeFieldsId;
        this.qType = qTypeFieldsId.getqType();
        this.qFieldId = qTypeFieldsId.getqFieldId();
    }

    public String getqType () {
        return qType;
    }

    public void setqType ( String qType ) {
        this.qType = qType;
        this.qTypeFieldsId.setqType(qType);
    }

    public long getqFieldId () {
        return qFieldId;
    }

    public void setqFieldId ( long qFieldId ) {
        this.qFieldId = qFieldId;
        this.qTypeFieldsId.setqFieldId(qFieldId);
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

    @Override
    public String toString() {
        return "QTypeFields{" + "qType=" + qType + ", qFieldId=" + qFieldId + ", qOrder=" + qOrder + ", groupingKey=" + groupingKey + ", qOpGroupName=" + qOpGroupName + ", mruName=" + mruName + ", modalName=" + modalName + '}';
    }
    

}