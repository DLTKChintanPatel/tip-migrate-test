// LINT_TAG FECFDEA84E4B7AD3E59A7DFFE450CFF42A2B5432C8D9EBA9F0C94D044E347D91
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

import static java.util.Objects.isNull;

@Entity
@Table(name = "RI_CRIT_REQ_TOOLS")
public class RiCritRequiredTools extends DomainBase  {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RI_CRIT_REQ_TOOLS_PK")
    private long riCritReqToolsPk;
    @Column(name = "CRIT_SN", nullable = false)
    private long critSn;
    @Column(name = "CRIT_CODE", nullable = false, length = 20)
    private String critCode;
    @Column(name = "CRIT_REV", nullable = false)
    private long critRev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ASSET_NAME", nullable = false, length = 80)
    private String assetName;
    @Column(name = "ASSET_TYPE", nullable = false, length = 1)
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