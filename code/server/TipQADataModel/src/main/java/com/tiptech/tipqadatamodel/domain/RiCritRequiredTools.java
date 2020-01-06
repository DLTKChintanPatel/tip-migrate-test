// LINT_TAG CAE13065CBDD8E93FA42620EC5494563A6B4CBCCC43DD6B9BC0458E10F6A68BB
package com.tiptech.tipqadatamodel.domain;

import static java.util.Objects.isNull;

public class RiCritRequiredTools extends DomainBase  {
    private long riCritReqToolsPk;
    private long critSn;
    private String critCode;
    private long critRev;
    private String businessUnit;
    private String assetName;
    private String assetType;

    public RiCritRequiredTools() {
        super();
    }

    public RiCritRequiredTools(Long critSn, String critCode, Long critRev, String businessUnit) {
        super();
        if (isNull(critSn)) {
            critSn = 0L;
        }
        if (isNull(critRev)) {
            critRev = 0L;
        }
        this.critSn = critSn;
        this.critCode = critCode;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
    }

    public RiCritRequiredTools(long riCritReqToolsPk, Long critSn, String critCode, Long critRev, String businessUnit, String assetName, String assetType) {
        super();
        this.riCritReqToolsPk = riCritReqToolsPk;
        this.critSn = critSn;
        this.critCode = critCode;
        this.critRev = critRev;
        this.businessUnit = businessUnit;
        this.assetName = assetName;
        this.assetType = assetType;
    }

    public long getRiCritReqToolsPk() {
        return riCritReqToolsPk;
    }

    public void setRiCritReqToolsPk(long riCritReqToolsPk) {
        this.riCritReqToolsPk = riCritReqToolsPk;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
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
