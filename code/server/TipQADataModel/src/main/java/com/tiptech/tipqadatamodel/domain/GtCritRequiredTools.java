// LINT_TAG 998AC40E222B5D2AF4786AA9249820650FD669642FFCDBED9398BD98A88CFDE9
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "GT_CRIT_REQ_TOOLS")
public class GtCritRequiredTools extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "GT_CRIT_REQ_TOOLS_PK")
    private long gtCritReqToolsPk;
    @Column(name = "CRIT_SN", nullable = false)
    private long critSn;
    @Column(name = "CRIT_REV", nullable = false)
    private long critRev;
    @Column(name = "CRIT_CODE", nullable = false, length = 20)
    private String critCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ASSET_NAME", nullable = false, length = 80)
    private String assetName;
    @Column(name = "ASSET_TYPE", nullable = false, length = 1)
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