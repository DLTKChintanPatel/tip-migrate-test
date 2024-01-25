// LINT_TAG 94F87DDFFE4248899BBF998E22935DD3CE0632CFEE14F9B7FA73497CC37DFF6B
package com.tiptech.tipqadatamodel.dto;

public class SiteDetailsReactivateRequestDTO {

     private String VNumber;
     private String siteCode;
     private String businessUnit;

    public SiteDetailsReactivateRequestDTO() {
    }

    public SiteDetailsReactivateRequestDTO( String VNumber, String siteCode, String businessUnit ) {
        this.VNumber = VNumber;
        this.siteCode = siteCode;
        this.businessUnit = businessUnit;        
    }
    
    public String getVNumber() {
        return this.VNumber;
    }
    
    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }
    public String getSiteCode() {
        return this.siteCode;
    }
    
    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        return true;
    }

    @Override
    public String toString() {
        return "SiteDetailsReactivateRequestDTO{" + "VNumber=" + VNumber + ", siteCode=" + siteCode + ", businessUnit=" + businessUnit + '}';
    }

}