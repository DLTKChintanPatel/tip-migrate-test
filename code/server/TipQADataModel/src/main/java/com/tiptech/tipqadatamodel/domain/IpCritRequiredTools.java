// LINT_TAG 22D766CB4967E9F676C2B5418F60C7D5ADF96F0BE174B0A68658234E849247E2
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "IP_CRIT_REQ_TOOLS")
public class IpCritRequiredTools extends DomainBase  {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "IP_CRIT_REQ_TOOLS_PK")
    private long ipCritReqToolsPk;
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
    
    public IpCritRequiredTools() {
    
    }

   public IpCritRequiredTools(Long critSn, String critCode, Long critRev, String businessUnit) {
       this.critSn = critSn;
       this.critCode = critCode;
       this.critRev = critRev;
       this.businessUnit = businessUnit;
   }

   public IpCritRequiredTools(long ipCritReqToolsPk, Long critSn, String critCode, Long critRev, String businessUnit, String assetName, String assetType) {
       this.ipCritReqToolsPk = ipCritReqToolsPk;
       this.critSn = critSn;
       this.critCode = critCode;
       this.critRev = critRev;
       this.businessUnit = businessUnit;
       this.assetName = assetName;
       this.assetType = assetType;
   }

    public long getIpCritReqToolsPk() {
        return ipCritReqToolsPk;
    }

    public void setIpCritReqToolsPk(long ipCritReqToolsPk) {
        this.ipCritReqToolsPk = ipCritReqToolsPk;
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