package com.tiptech.tipqadatamodel.domain;


public class IpCritRequiredTools extends DomainBase  {

   
    private long ipCritReqToolsPk;
    private long ipCriteriaPk;
    private String assetName;
    private String assetTyep;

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

    public String getAssetTyep() {
        return assetTyep;
    }

    public void setAssetTyep(String assetTyep) {
        this.assetTyep = assetTyep;
    }

   
    
}
