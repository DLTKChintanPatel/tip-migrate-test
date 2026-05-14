// LINT_TAG A4EB8026923C1236BA303514151B2A45B86BA2EF40229CC9857FEF5D53556C79

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_VENDOR_SITES")
public class StgVendorSites extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "VENDOR_SITES_ID")
    private long vendorSitesId;
    @Column(name = "V_NUMBER", nullable = false, length = 30)
    private String vNumber;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "ADD1", length = 80)
    private String add1;
    @Column(name = "ADD2", length = 80)
    private String add2;
    @Column(name = "ADD3", length = 80)
    private String add3;
    @Column(name = "CITY", length = 30)
    private String city;
    @Column(name = "STATE", length = 2)
    private String state;
    @Column(name = "ZIP", length = 20)
    private String zip;
    @Column(name = "FAX", length = 32)
    private String fax;
    @Column(name = "WWW", length = 80)
    private String www;
    @Column(name = "PROVINCE", length = 25)
    private String province;
    @Column(name = "COUNTY", length = 25)
    private String county;
    @Column(name = "COUNTRY", length = 30)
    private String country;
    @Column(name = "PHONE", length = 32)
    private String phone;
    @Column(name = "CONTACT1", length = 80)
    private String contact1;
    @Column(name = "CONTACT1_PHONE", length = 32)
    private String contact1Phone;
    @Column(name = "CONTACT1_EMAIL", length = 100)
    private String contact1Email;
    @Column(name = "CONTACT2", length = 80)
    private String contact2;
    @Column(name = "CONTACT2_PHONE", length = 32)
    private String contact2Phone;
    @Column(name = "CONTACT2_EMAIL", length = 100)
    private String contact2Email;
    @Column(name = "USE_FOR_REPORTS", nullable = false, length = 1)
    private String useForReports;
    @Column(name = "ADD4", length = 35)
    private String add4;
    @Column(name = "ADD5", length = 35)
    private String add5;
    @Column(name = "ADD6", length = 35)
    private String add6;
    @Column(name = "V_NAME_2", length = 80)
    private String VName2;
    @Column(name = "HOST_SITE_ID", length = 40)
    private String hostSiteId;
    @Column(name = "ENTID_LD_DO_DAAC", length = 10)
    private String entidLdDoDaac;
    @Column(name = "ENTID_UN_DUNS", length = 10)
    private String entidUnDuns;
    @Column(name = "ENTID_D_CAGE_CODE", length = 10)
    private String entidDCageCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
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