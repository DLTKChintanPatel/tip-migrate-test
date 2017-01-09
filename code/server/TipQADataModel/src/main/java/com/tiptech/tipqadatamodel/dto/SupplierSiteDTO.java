package com.tiptech.tipqadatamodel.dto;

public class SupplierSiteDTO extends BaseDTO {
    private String supplier;
    private String siteCode;

    public SupplierSiteDTO(){
    }
    
    public SupplierSiteDTO(Object[] obj){
        if(obj != null && obj.length == 2){
            supplier = (String) obj[0];
            siteCode = (String) obj[1];
        }
    }
    
    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

}
