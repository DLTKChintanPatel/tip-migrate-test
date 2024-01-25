// LINT_TAG 72061B3C0C895630BAAD35064E2717A88906AD56512F2FC245FF60110AE5EFC4
package com.tiptech.tipqadatamodel.domain;

public class QTypeQuickfield extends DomainBase {

    private String qType;
    private long qFieldId;
    private int qOrder;
    private String qOpGroupName;
    private String mruName;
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
