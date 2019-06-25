// LINT_TAG 77B59949025D20D1E27684EC8514EBD00E4AC629044F0695D7DCF64BDCEF33C0
package com.tiptech.tipqadatamodel.domain;

public class GtCritRequiredTools extends DomainBase {
    private long gtCritReqToolsPk;
    private long critSn;
    private long critRev;
    private String critCode;
    private String businessUnit;
    private String assetName;
    private String assetType;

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
