// LINT_TAG 8AAFB3320E307431B815DAE51BC5D15D772510F50A7536EC992260DC5033F73

package com.tiptech.tipqadatamodel.domain;

public class StgVendor extends StgMasterBase {
    private String vNumber;
    private String vName;
    private long poYrToDateAmt;
    private long pymntYrToDateAmt;
    private long prevsYrPoTotalAmt;
    private String parentVNumber;
    private String subtierType;
    private String vType;
    private long stgVendorId;

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public long getPoYrToDateAmt() {
        return poYrToDateAmt;
    }

    public void setPoYrToDateAmt(long poYrToDateAmt) {
        this.poYrToDateAmt = poYrToDateAmt;
    }

    public long getPymntYrToDateAmt() {
        return pymntYrToDateAmt;
    }

    public void setPymntYrToDateAmt(long pymntYrToDateAmt) {
        this.pymntYrToDateAmt = pymntYrToDateAmt;
    }

    public long getPrevsYrPoTotalAmt() {
        return prevsYrPoTotalAmt;
    }

    public void setPrevsYrPoTotalAmt(long prevsYrPoTotalAmt) {
        this.prevsYrPoTotalAmt = prevsYrPoTotalAmt;
    }

    public String getParentVNumber() {
        return parentVNumber;
    }

    public void setParentVNumber(String parentVNumber) {
        this.parentVNumber = parentVNumber;
    }

    public String getSubtierType() {
        return subtierType;
    }

    public void setSubtierType(String subtierType) {
        this.subtierType = subtierType;
    }

    public String getvType() {
        return vType;
    }

    public void setvType(String vType) {
        this.vType = vType;
    }


    public long getStgVendorId() {
        return stgVendorId;
    }

    public void setStgVendorId(long stgVendorId) {
        this.stgVendorId = stgVendorId;
    }
}
