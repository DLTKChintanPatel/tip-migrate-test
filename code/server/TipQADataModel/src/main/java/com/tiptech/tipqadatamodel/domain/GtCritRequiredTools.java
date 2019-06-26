// LINT_TAG 998AC40E222B5D2AF4786AA9249820650FD669642FFCDBED9398BD98A88CFDE9
package com.tiptech.tipqadatamodel.domain;

public class GtCritRequiredTools extends DomainBase {
    private long gtCritReqToolsPk;
    private long critSn;
    private long critRev;
    private String critCode;
    private String businessUnit;
    private String assetName;
    private String assetType;
    
    public GtCritRequiredTools() {
    }
    
    public GtCritRequiredTools(long critSn, long critRev, String critCode, String businessUnit) {
        this.critSn = critSn;
        this.critRev = critRev;
        this.critCode = critCode;
        this.businessUnit = businessUnit;
    }

    public long getGtCritReqToolsPk() {
        return gtCritReqToolsPk;
    }

    public void setGtCritReqToolsPk(long gtCritReqToolsPk) {
        this.gtCritReqToolsPk = gtCritReqToolsPk;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAssetName() {
        return assetName;
    }

    public void setAssetName(String assetName) {
        this.assetName = assetName;
    }

    public String getAssetType() {
        return assetType;
    }

    public void setAssetType(String assetType) {
        this.assetType = assetType;
    }
}
