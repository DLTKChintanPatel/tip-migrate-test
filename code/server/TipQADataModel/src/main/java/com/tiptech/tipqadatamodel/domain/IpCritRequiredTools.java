// LINT_TAG 50B09C33907673DE530A1F022740DBB27119D352FD50561782D804551B7EB76B
package com.tiptech.tipqadatamodel.domain;


public class IpCritRequiredTools extends DomainBase  {

   
    private long ipCritReqToolsPk;
    private long ipCriteriaPk;
    private String assetName;
    private String assetType;

    public IpCritRequiredTools() {
    }

    public long getIpCritReqToolsPk() {
        return ipCritReqToolsPk;
    }

    public void setIpCritReqToolsPk(long ipCritReqToolsPk) {
        this.ipCritReqToolsPk = ipCritReqToolsPk;
    }

    public long getIpCriteriaPk() {
        return ipCriteriaPk;
    }

    public void setIpCriteriaPk(long ipCriteriaPk) {
        this.ipCriteriaPk = ipCriteriaPk;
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
