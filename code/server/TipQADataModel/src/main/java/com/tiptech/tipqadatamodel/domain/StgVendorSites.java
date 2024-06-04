// LINT_TAG A4EB8026923C1236BA303514151B2A45B86BA2EF40229CC9857FEF5D53556C79

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class StgVendorSites extends StgBase {
    private long vendorSitesId;
    private String vNumber;
    private String siteCode;
    private String add1;
    private String add2;
    private String add3;
    private String city;
    private String state;
    private String zip;
    private String fax;
    private String www;
    private String province;
    private String county;
    private String country;
    private String phone;
    private String contact1;
    private String contact1Phone;
    private String contact1Email;
    private String contact2;
    private String contact2Phone;
    private String contact2Email;
    private String useForReports;
    private String add4;
    private String add5;
    private String add6;
    private String VName2;
    private String hostSiteId;
    private String entidLdDoDaac;
    private String entidUnDuns;
    private String entidDCageCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date hostLastImportDate;

    public String getHostSiteId() {
        return hostSiteId;
    }

    public void setHostSiteId(String hostSiteId) {
        this.hostSiteId = hostSiteId;
    }

    public long getVendorSitesId() {
        return vendorSitesId;
    }

    public void setVendorSitesId(long vendorSitesId) {
        this.vendorSitesId = vendorSitesId;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getAdd1() {
        return add1;
    }

    public void setAdd1(String add1) {
        this.add1 = add1;
    }

    public String getAdd2() {
        return add2;
    }

    public void setAdd2(String add2) {
        this.add2 = add2;
    }

    public String getAdd3() {
        return add3;
    }

    public void setAdd3(String add3) {
        this.add3 = add3;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getZip() {
        return zip;
    }

    public void setZip(String zip) {
        this.zip = zip;
    }

    public String getFax() {
        return fax;
    }

    public void setFax(String fax) {
        this.fax = fax;
    }

    public String getWww() {
        return www;
    }

    public void setWww(String www) {
        this.www = www;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getCounty() {
        return county;
    }

    public void setCounty(String county) {
        this.county = county;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getContact1() {
        return contact1;
    }

    public void setContact1(String contact1) {
        this.contact1 = contact1;
    }

    public String getContact1Phone() {
        return contact1Phone;
    }

    public void setContact1Phone(String contact1Phone) {
        this.contact1Phone = contact1Phone;
    }

    public String getContact1Email() {
        return contact1Email;
    }

    public void setContact1Email(String contact1Email) {
        this.contact1Email = contact1Email;
    }

    public String getContact2() {
        return contact2;
    }

    public void setContact2(String contact2) {
        this.contact2 = contact2;
    }

    public String getContact2Phone() {
        return contact2Phone;
    }

    public void setContact2Phone(String contact2Phone) {
        this.contact2Phone = contact2Phone;
    }

    public String getContact2Email() {
        return contact2Email;
    }

    public void setContact2Email(String contact2Email) {
        this.contact2Email = contact2Email;
    }

    public String getUseForReports() {
        return useForReports;
    }

    public void setUseForReports(String useForReports) {
        this.useForReports = useForReports;
    }

    public String getAdd4() {
        return add4;
    }

    public void setAdd4(String add4) {
        this.add4 = add4;
    }

    public String getAdd5() {
        return add5;
    }

    public void setAdd5(String add5) {
        this.add5 = add5;
    }

    public String getAdd6() {
        return add6;
    }

    public void setAdd6(String add6) {
        this.add6 = add6;
    }

    public String getVName2() {
        return VName2;
    }

    public void setVName2(String VName2) {
        this.VName2 = VName2;
    }

    public String getEntidLdDoDaac() {
        return entidLdDoDaac;
    }

    public void setEntidLdDoDaac(String entidLdDoDaac) {
        this.entidLdDoDaac = entidLdDoDaac;
    }

    public String getEntidUnDuns() {
        return entidUnDuns;
    }

    public void setEntidUnDuns(String entidUnDuns) {
        this.entidUnDuns = entidUnDuns;
    }

    public String getEntidDCageCode() {
        return entidDCageCode;
    }

    public void setEntidDCageCode(String entidDCageCode) {
        this.entidDCageCode = entidDCageCode;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgVendorSites{" +
                "vendorSitesId=" + vendorSitesId +
                ", vNumber='" + vNumber + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", add1='" + add1 + '\'' +
                ", add2='" + add2 + '\'' +
                ", add3='" + add3 + '\'' +
                ", city='" + city + '\'' +
                ", state='" + state + '\'' +
                ", zip='" + zip + '\'' +
                ", fax='" + fax + '\'' +
                ", www='" + www + '\'' +
                ", province='" + province + '\'' +
                ", county='" + county + '\'' +
                ", country='" + country + '\'' +
                ", phone='" + phone + '\'' +
                ", contact1='" + contact1 + '\'' +
                ", contact1Phone='" + contact1Phone + '\'' +
                ", contact1Email='" + contact1Email + '\'' +
                ", contact2='" + contact2 + '\'' +
                ", contact2Phone='" + contact2Phone + '\'' +
                ", contact2Email='" + contact2Email + '\'' +
                ", useForReports='" + useForReports + '\'' +
                ", add4='" + add4 + '\'' +
                ", add5='" + add5 + '\'' +
                ", add6='" + add6 + '\'' +
                ", VName2='" + VName2 + '\'' +
                ", hostSiteId='" + hostSiteId + '\'' +
                ", entidLdDoDaac='" + entidLdDoDaac + '\'' +
                ", entidUnDuns='" + entidUnDuns + '\'' +
                ", entidDCageCode='" + entidDCageCode + '\'' +
                '}';
    }
}
