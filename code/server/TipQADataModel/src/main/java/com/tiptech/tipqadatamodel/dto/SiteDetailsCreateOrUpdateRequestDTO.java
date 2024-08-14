// LINT_TAG 602B39F9BB4ACEB442E42A44D8CC9D1305B3F605B6AA09CBC26D17B6F865942B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;

public class SiteDetailsCreateOrUpdateRequestDTO {

     private BigDecimal GVendorSitesPk;
     private String VNumber;
     private String siteCode;
     private String businessUnit;
     private String add1;
     private String add2;
     private String add3;
     private String city;
     private String state;
     private String zip;
     private String province;
     private String county;
     private String country;
     private String phone;
     private String fax;
     private String www;
     private String contact1;
     private String contact1Phone;
     private String contact1Email;
     private String contact2;
     private String contact2Phone;
     private String contact2Email;
     private String RStatus;
     private String add4;
     private String add5;
     private String add6;
     private String hostSiteId;
     private String iacDCageCode;
     private String iacLdDoDaac;
     private String iacUnDuns;
     private String iacLbAnsiTi220;
     private String iacLhEhibcc;
     private String iacEanUcc0;
     private String iacEanUcc1;
     private String iacEanUcc2;
     private String iacEanUcc3;
     private String iacEanUcc4;
     private String iacEanUcc5;
     private String iacEanUcc6;
     private String iacEanUcc7;
     private String iacEanUcc8;
     private String iacEanUcc9;
     private String entidDCageCode;
     private String entidLbAnsiTi220;
     private String entidLdDoDaac;
     private String entidLhEhibcc;
     private String entidUnDuns;
     private String entidEanUcc0;
     private String entidEanUcc1;
     private String entidEanUcc2;
     private String entidEanUcc3;
     private String entidEanUcc4;
     private String entidEanUcc5;
     private String entidEanUcc6;
     private String entidEanUcc7;
     private String entidEanUcc8;
     private String entidEanUcc9;
     private String useForReports;
     private String codeUsedForUid;
     private String defaultInternalContact1;
     private String defaultInternalContact2;     
     private String bypassFaiEngineering;
     private String bypassFaiManufacturing;
     private String bypassFaiRepair;

     @JsonProperty("isSmCreating")
     private String isSmCreating;
     @JsonProperty("isSmUpdating")
     private String isSmUpdating;
     private String isReportsUpdating;
     private String isOnlySite;
     private String srCategory;
     private String VName2;
     
    public SiteDetailsCreateOrUpdateRequestDTO() {
    }
	
    public SiteDetailsCreateOrUpdateRequestDTO(BigDecimal GVendorSitesPk, String VNumber, String siteCode, String businessUnit ) {
        this.GVendorSitesPk = GVendorSitesPk;
        this.VNumber = VNumber;
        this.siteCode = siteCode;
        this.businessUnit = businessUnit;        
    }
    
    public BigDecimal getGVendorSitesPk() {
        return this.GVendorSitesPk;
    }
    
    public void setGVendorSitesPk(BigDecimal GVendorSitesPk) {
        this.GVendorSitesPk = GVendorSitesPk;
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
    public String getAdd1() {
        return this.add1;
    }
    
    public void setAdd1(String add1) {
        this.add1 = add1;
    }
    public String getAdd2() {
        return this.add2;
    }
    
    public void setAdd2(String add2) {
        this.add2 = add2;
    }
    public String getAdd3() {
        return this.add3;
    }
    
    public void setAdd3(String add3) {
        this.add3 = add3;
    }
    public String getCity() {
        return this.city;
    }
    
    public void setCity(String city) {
        this.city = city;
    }
    public String getState() {
        return this.state;
    }
    
    public void setState(String state) {
        this.state = state;
    }
    public String getZip() {
        return this.zip;
    }
    
    public void setZip(String zip) {
        this.zip = zip;
    }
    public String getProvince() {
        return this.province;
    }
    
    public void setProvince(String province) {
        this.province = province;
    }
    public String getCounty() {
        return this.county;
    }
    
    public void setCounty(String county) {
        this.county = county;
    }
    public String getCountry() {
        return this.country;
    }
    
    public void setCountry(String country) {
        this.country = country;
    }
    public String getPhone() {
        return this.phone;
    }
    
    public void setPhone(String phone) {
        this.phone = phone;
    }
    public String getFax() {
        return this.fax;
    }
    
    public void setFax(String fax) {
        this.fax = fax;
    }
    public String getWww() {
        return this.www;
    }
    
    public void setWww(String www) {
        this.www = www;
    }
    public String getContact1() {
        return this.contact1;
    }
    
    public void setContact1(String contact1) {
        this.contact1 = contact1;
    }
    public String getContact1Phone() {
        return this.contact1Phone;
    }
    
    public void setContact1Phone(String contact1Phone) {
        this.contact1Phone = contact1Phone;
    }
    public String getContact1Email() {
        return this.contact1Email;
    }
    
    public void setContact1Email(String contact1Email) {
        this.contact1Email = contact1Email;
    }
    public String getContact2() {
        return this.contact2;
    }
    
    public void setContact2(String contact2) {
        this.contact2 = contact2;
    }
    public String getContact2Phone() {
        return this.contact2Phone;
    }
    
    public void setContact2Phone(String contact2Phone) {
        this.contact2Phone = contact2Phone;
    }
    public String getContact2Email() {
        return this.contact2Email;
    }
    
    public void setContact2Email(String contact2Email) {
        this.contact2Email = contact2Email;
    }
   
    public String getAdd4() {
        return this.add4;
    }
    
    public void setAdd4(String add4) {
        this.add4 = add4;
    }
    public String getAdd5() {
        return this.add5;
    }
    
    public void setAdd5(String add5) {
        this.add5 = add5;
    }
    public String getAdd6() {
        return this.add6;
    }
    
    public void setAdd6(String add6) {
        this.add6 = add6;
    }
    public String getHostSiteId() {
        return this.hostSiteId;
    }
    
    public void setHostSiteId(String hostSiteId) {
        this.hostSiteId = hostSiteId;
    }
    public String getIacDCageCode() {
        return this.iacDCageCode;
    }
    
    public void setIacDCageCode(String iacDCageCode) {
        this.iacDCageCode = iacDCageCode;
    }
    
    public void setIacLdDoDaac(String iacLdDoDaac) {
        this.iacLdDoDaac = iacLdDoDaac;
    }
    
    public String getIacLdDoDaac() {
        return this.iacLdDoDaac;
    }
    
    public String getIacUnDuns() {
        return this.iacUnDuns;
    }
    
    public void setIacUnDuns(String iacUnDuns) {
        this.iacUnDuns = iacUnDuns;
    }
    
    public String getUseForReports() {
        return this.useForReports;
    }
    
    public void setUseForReports(String useForReports) {
        this.useForReports = useForReports;
    }
    
        public String getIacLbAnsiTi220() {
        return this.iacLbAnsiTi220;
    }
    
    public void setIacLbAnsiTi220(String iacLbAnsiTi220) {
        this.iacLbAnsiTi220 = iacLbAnsiTi220;
    }

    public String getIacLhEhibcc() {
        return this.iacLhEhibcc;
    }
    
    public void setIacLhEhibcc(String iacLhEhibcc) {
        this.iacLhEhibcc = iacLhEhibcc;
    }
    public String getIacEanUcc0() {
        return this.iacEanUcc0;
    }
    
    public void setIacEanUcc0(String iacEanUcc0) {
        this.iacEanUcc0 = iacEanUcc0;
    }
    public String getIacEanUcc1() {
        return this.iacEanUcc1;
    }
    
    public void setIacEanUcc1(String iacEanUcc1) {
        this.iacEanUcc1 = iacEanUcc1;
    }
    public String getIacEanUcc2() {
        return this.iacEanUcc2;
    }
    
    public void setIacEanUcc2(String iacEanUcc2) {
        this.iacEanUcc2 = iacEanUcc2;
    }
    public String getIacEanUcc3() {
        return this.iacEanUcc3;
    }
    
    public void setIacEanUcc3(String iacEanUcc3) {
        this.iacEanUcc3 = iacEanUcc3;
    }
    public String getIacEanUcc4() {
        return this.iacEanUcc4;
    }
    
    public void setIacEanUcc4(String iacEanUcc4) {
        this.iacEanUcc4 = iacEanUcc4;
    }
    public String getIacEanUcc5() {
        return this.iacEanUcc5;
    }
    
    public void setIacEanUcc5(String iacEanUcc5) {
        this.iacEanUcc5 = iacEanUcc5;
    }
    public String getIacEanUcc6() {
        return this.iacEanUcc6;
    }
    
    public void setIacEanUcc6(String iacEanUcc6) {
        this.iacEanUcc6 = iacEanUcc6;
    }
    public String getIacEanUcc7() {
        return this.iacEanUcc7;
    }
    
    public void setIacEanUcc7(String iacEanUcc7) {
        this.iacEanUcc7 = iacEanUcc7;
    }
    public String getIacEanUcc8() {
        return this.iacEanUcc8;
    }
    
    public void setIacEanUcc8(String iacEanUcc8) {
        this.iacEanUcc8 = iacEanUcc8;
    }
    public String getIacEanUcc9() {
        return this.iacEanUcc9;
    }
    
    public void setIacEanUcc9(String iacEanUcc9) {
        this.iacEanUcc9 = iacEanUcc9;
    }
    public String getEntidDCageCode() {
        return this.entidDCageCode;
    }
    
    public void setEntidDCageCode(String entidDCageCode) {
        this.entidDCageCode = entidDCageCode;
    }
    public String getEntidLbAnsiTi220() {
        return this.entidLbAnsiTi220;
    }
    
    public void setEntidLbAnsiTi220(String entidLbAnsiTi220) {
        this.entidLbAnsiTi220 = entidLbAnsiTi220;
    }
    public String getEntidLdDoDaac() {
        return this.entidLdDoDaac;
    }
    
    public void setEntidLdDoDaac(String entidLdDoDaac) {
        this.entidLdDoDaac = entidLdDoDaac;
    }
    public String getEntidLhEhibcc() {
        return this.entidLhEhibcc;
    }
    
    public void setEntidLhEhibcc(String entidLhEhibcc) {
        this.entidLhEhibcc = entidLhEhibcc;
    }
    public String getEntidUnDuns() {
        return this.entidUnDuns;
    }
    
    public void setEntidUnDuns(String entidUnDuns) {
        this.entidUnDuns = entidUnDuns;
    }
    public String getEntidEanUcc0() {
        return this.entidEanUcc0;
    }
    
    public void setEntidEanUcc0(String entidEanUcc0) {
        this.entidEanUcc0 = entidEanUcc0;
    }
    public String getEntidEanUcc1() {
        return this.entidEanUcc1;
    }
    
    public void setEntidEanUcc1(String entidEanUcc1) {
        this.entidEanUcc1 = entidEanUcc1;
    }
    public String getEntidEanUcc2() {
        return this.entidEanUcc2;
    }
    
    public void setEntidEanUcc2(String entidEanUcc2) {
        this.entidEanUcc2 = entidEanUcc2;
    }
    public String getEntidEanUcc3() {
        return this.entidEanUcc3;
    }
    
    public void setEntidEanUcc3(String entidEanUcc3) {
        this.entidEanUcc3 = entidEanUcc3;
    }
    public String getEntidEanUcc4() {
        return this.entidEanUcc4;
    }
    
    public void setEntidEanUcc4(String entidEanUcc4) {
        this.entidEanUcc4 = entidEanUcc4;
    }
    public String getEntidEanUcc5() {
        return this.entidEanUcc5;
    }
    
    public void setEntidEanUcc5(String entidEanUcc5) {
        this.entidEanUcc5 = entidEanUcc5;
    }
    public String getEntidEanUcc6() {
        return this.entidEanUcc6;
    }
    
    public void setEntidEanUcc6(String entidEanUcc6) {
        this.entidEanUcc6 = entidEanUcc6;
    }
    public String getEntidEanUcc7() {
        return this.entidEanUcc7;
    }
    
    public void setEntidEanUcc7(String entidEanUcc7) {
        this.entidEanUcc7 = entidEanUcc7;
    }
    public String getEntidEanUcc8() {
        return this.entidEanUcc8;
    }
    
    public void setEntidEanUcc8(String entidEanUcc8) {
        this.entidEanUcc8 = entidEanUcc8;
    }
    public String getEntidEanUcc9() {
        return this.entidEanUcc9;
    }
    
    public void setEntidEanUcc9(String entidEanUcc9) {
        this.entidEanUcc9 = entidEanUcc9;
    }
    public String getCodeUsedForUid() {
        return this.codeUsedForUid;
    }
    
    public void setCodeUsedForUid(String codeUsedForUid) {
        this.codeUsedForUid = codeUsedForUid;
    }

    public String getBypassFaiEngineering() {
        return bypassFaiEngineering;
    }

    public void setBypassFaiEngineering(String bypassFaiEngineering) {
        this.bypassFaiEngineering = bypassFaiEngineering;
    }

    public String getBypassFaiManufacturing() {
        return bypassFaiManufacturing;
    }

    public void setBypassFaiManufacturing(String bypassFaiManufacturing) {
        this.bypassFaiManufacturing = bypassFaiManufacturing;
    }

    public String getBypassFaiRepair() {
        return bypassFaiRepair;
    }

    public void setBypassFaiRepair(String bypassFaiRepair) {
        this.bypassFaiRepair = bypassFaiRepair;
    }

 
    public String getIsSmCreating() {
        return isSmCreating;
    }

    public void setIsSmCreating(String isSmCreating) {
        this.isSmCreating = isSmCreating;
    }

    public String getIsSmUpdating() {
        return isSmUpdating;
    }

    public void setIsSmUpdating(String isSmUpdating) {
        this.isSmUpdating = isSmUpdating;
    }

    public String getDefaultInternalContact1() {
        return defaultInternalContact1;
    }

    public void setDefaultInternalContact1(String defaultInternalContact1) {
        this.defaultInternalContact1 = defaultInternalContact1;
    }

    public String getDefaultInternalContact2() {
        return defaultInternalContact2;
    }

    public void setDefaultInternalContact2(String defaultInternalContact2) {
        this.defaultInternalContact2 = defaultInternalContact2;
    }
    
    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getIsReportsUpdating() {
        return isReportsUpdating;
    }

    public void setIsReportsUpdating(String isReportsUpdating) {
        this.isReportsUpdating = isReportsUpdating;
    }

    public String getIsOnlySite() {
        return isOnlySite;
    }

    public void setIsOnlySite(String isOnlySite) {
        this.isOnlySite = isOnlySite;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getVName2() {
        return VName2;
    }

    public void setVName2(String VName2) {
        this.VName2 = VName2;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if ("T".equalsIgnoreCase(this.getIsSmUpdating()) && this.getBusinessUnit() == null || this.getVNumber() == null || this.getSiteCode() == null) {
            String message = "Site Details Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nVendor Number : " + getVNumber()
                    + ":\nSite Code : " + getSiteCode();
            throw new IllegalArgumentException(message);
        } else if ("T".equalsIgnoreCase(this.getIsSmCreating()) && this.getBusinessUnit() == null || this.getVNumber() == null || this.getSiteCode() == null) {
            String message = "Site Details Create request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nVendor Number : " + getVNumber()
                    + ":\nSite Code : " + getSiteCode();
            throw new IllegalArgumentException(message);
        } else if ("F".equalsIgnoreCase(this.getIsSmCreating()) && "F".equalsIgnoreCase(this.getIsSmUpdating()) || this.getIsSmCreating() == null && this.getIsSmUpdating() == null) {
            String message = "Site Details Create or Update request expects a value for the following : \nReceived the values :\nIs Supplier Master Creating : " + getIsSmCreating()
                    + ":\nIs Supplier Master Updating : " + getIsSmUpdating();
            throw new IllegalArgumentException(message);
        }
        
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "SiteDetailsCreateOrUpdateRequestDTO{" + "GVendorSitesPk=" + GVendorSitesPk + ", VNumber=" + VNumber + ", siteCode=" + siteCode + ", businessUnit=" + businessUnit + ", add1=" + add1 + ", add2=" + add2 + ", add3=" + add3 + ", city=" + city + ", state=" + state + ", zip=" + zip + ", province=" + province + ", county=" + county + ", country=" + country + ", phone=" + phone + ", fax=" + fax + ", www=" + www + ", contact1=" + contact1 + ", contact1Phone=" + contact1Phone + ", contact1Email=" + contact1Email + ", contact2=" + contact2 + ", contact2Phone=" + contact2Phone + ", contact2Email=" + contact2Email + ", RStatus=" + RStatus + ", add4=" + add4 + ", add5=" + add5 + ", add6=" + add6 + ", hostSiteId=" + hostSiteId + ", iacDCageCode=" + iacDCageCode + ", iacLdDoDaac=" + iacLdDoDaac + ", iacUnDuns=" + iacUnDuns + ", iacLbAnsiTi220=" + iacLbAnsiTi220 + ", iacLhEhibcc=" + iacLhEhibcc + ", iacEanUcc0=" + iacEanUcc0 + ", iacEanUcc1=" + iacEanUcc1 + ", iacEanUcc2=" + iacEanUcc2 + ", iacEanUcc3=" + iacEanUcc3 + ", iacEanUcc4=" + iacEanUcc4 + ", iacEanUcc5=" + iacEanUcc5 + ", iacEanUcc6=" + iacEanUcc6 + ", iacEanUcc7=" + iacEanUcc7 + ", iacEanUcc8=" + iacEanUcc8 + ", iacEanUcc9=" + iacEanUcc9 + ", entidDCageCode=" + entidDCageCode + ", entidLbAnsiTi220=" + entidLbAnsiTi220 + ", entidLdDoDaac=" + entidLdDoDaac + ", entidLhEhibcc=" + entidLhEhibcc + ", entidUnDuns=" + entidUnDuns + ", entidEanUcc0=" + entidEanUcc0 + ", entidEanUcc1=" + entidEanUcc1 + ", entidEanUcc2=" + entidEanUcc2 + ", entidEanUcc3=" + entidEanUcc3 + ", entidEanUcc4=" + entidEanUcc4 + ", entidEanUcc5=" + entidEanUcc5 + ", entidEanUcc6=" + entidEanUcc6 + ", entidEanUcc7=" + entidEanUcc7 + ", entidEanUcc8=" + entidEanUcc8 + ", entidEanUcc9=" + entidEanUcc9 + ", useForReports=" + useForReports + ", codeUsedForUid=" + codeUsedForUid + ", defaultInternalContact1=" + defaultInternalContact1 + ", defaultInternalContact2=" + defaultInternalContact2 + ", bypassFaiEngineering=" + bypassFaiEngineering + ", bypassFaiManufacturing=" + bypassFaiManufacturing + ", bypassFaiRepair=" + bypassFaiRepair + ", isSmCreating=" + isSmCreating + ", isSmUpdating=" + isSmUpdating + ", isReportsUpdating=" + isReportsUpdating + ", isOnlySite=" + isOnlySite + ", srCategory=" + srCategory + '}';
    }

}