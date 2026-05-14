// LINT_TAG 72061B3C0C895630BAAD35064E2717A88906AD56512F2FC245FF60110AE5EFC4
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@IdClass(QTypeQuickfieldId.class)
@Entity
@Table(name = "Q_TYPE_QUICKFIELD")
public class QTypeQuickfield extends DomainBase {

    @Id
    @Column(name = "Q_TYPE", nullable = false, length = 20)
    private String qType;
    @Id
    @Column(name = "Q_FIELD_ID", nullable = false)
    private long qFieldId;
    @Column(name = "Q_ORDER")
    private int qOrder;
    @Column(name = "Q_OP_GROUP_NAME", length = 20)
    private String qOpGroupName;
    @Column(name = "MRU_NAME", length = 30)
    private String mruName;
    @Column(name = "MODAL_NAME", length = 120)
    private String modalName;

    public QTypeQuickfield () {
    }

    public QTypeQuickfield ( String qType, long qFieldId ) {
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
        return "QTypeFields{" + "qType=" + qType + ", qFieldId=" + qFieldId + ", qOrder=" + qOrder + ", qOpGroupName=" + qOpGroupName + ", mruName=" + mruName + ", modalName=" + modalName + '}';
    }
    

}