// LINT_TAG 992593F669C18FA39196A850ABF90F28E6970EBD0911533612E37DE3D4189F5
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_VENDOR_SITES_HIST")
public class GVendorSitesHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_VENDOR_SITES_HIST_PK")
    private long GVendorSitesHistPk;
    @Column(name = "SUPPLIER_REVISION", nullable = false)
    private long supplierRevision;
    @Column(name = "G_VENDOR_SITES_PK", nullable = false)
    private long GVendorSitesPk;
    @Column(name = "V_NUMBER", nullable = false, length = 30)
    private String VNumber;
    @Column(name = "SITE_CODE", nullable = false, length = 15)
    private String siteCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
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
    @Column(name = "PROVINCE", length = 25)
    private String province;
    @Column(name = "COUNTY", length = 25)
    private String county;
    @Column(name = "COUNTRY", length = 30)
    private String country;
    @Column(name = "PHONE", length = 32)
    private String phone;
    @Column(name = "FAX", length = 32)
    private String fax;
    @Column(name = "WWW", length = 80)
    private String www;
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
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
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
    @Column(name = "IAC_D_CAGE_CODE", nullable = false, length = 1)
    private String iacDCageCode;
    @Column(name = "IAC_LB_ANSI_TI_220", nullable = false, length = 1)
    private String iacLbAnsiTi220;
    @Column(name = "IAC_LD_DO_DAAC", nullable = false, length = 1)
    private String iacLdDoDaac;
    @Column(name = "IAC_LH_EHIBCC", nullable = false, length = 1)
    private String iacLhEhibcc;
    @Column(name = "IAC_UN_DUNS", nullable = false, length = 1)
    private String iacUnDuns;
    @Column(name = "IAC_EAN_UCC_0", nullable = false, length = 1)
    private String iacEanUcc0;
    @Column(name = "IAC_EAN_UCC_1", nullable = false, length = 1)
    private String iacEanUcc1;
    @Column(name = "IAC_EAN_UCC_2", nullable = false, length = 1)
    private String iacEanUcc2;
    @Column(name = "IAC_EAN_UCC_3", nullable = false, length = 1)
    private String iacEanUcc3;
    @Column(name = "IAC_EAN_UCC_4", nullable = false, length = 1)
    private String iacEanUcc4;
    @Column(name = "IAC_EAN_UCC_5", nullable = false, length = 1)
    private String iacEanUcc5;
    @Column(name = "IAC_EAN_UCC_6", nullable = false, length = 1)
    private String iacEanUcc6;
    @Column(name = "IAC_EAN_UCC_7", nullable = false, length = 1)
    private String iacEanUcc7;
    @Column(name = "IAC_EAN_UCC_8", nullable = false, length = 1)
    private String iacEanUcc8;
    @Column(name = "IAC_EAN_UCC_9", nullable = false, length = 1)
    private String iacEanUcc9;
    @Column(name = "ENTID_D_CAGE_CODE", length = 10)
    private String entidDCageCode;
    @Column(name = "ENTID_LB_ANSI_TI_220", length = 10)
    private String entidLbAnsiTi220;
    @Column(name = "ENTID_LD_DO_DAAC", length = 10)
    private String entidLdDoDaac;
    @Column(name = "ENTID_LH_EHIBCC", length = 10)
    private String entidLhEhibcc;
    @Column(name = "ENTID_UN_DUNS", length = 10)
    private String entidUnDuns;
    @Column(name = "ENTID_EAN_UCC_0", length = 10)
    private String entidEanUcc0;
    @Column(name = "ENTID_EAN_UCC_1", length = 10)
    private String entidEanUcc1;
    @Column(name = "ENTID_EAN_UCC_2", length = 10)
    private String entidEanUcc2;
    @Column(name = "ENTID_EAN_UCC_3", length = 10)
    private String entidEanUcc3;
    @Column(name = "ENTID_EAN_UCC_4", length = 10)
    private String entidEanUcc4;
    @Column(name = "ENTID_EAN_UCC_5", length = 10)
    private String entidEanUcc5;
    @Column(name = "ENTID_EAN_UCC_6", length = 10)
    private String entidEanUcc6;
    @Column(name = "ENTID_EAN_UCC_7", length = 10)
    private String entidEanUcc7;
    @Column(name = "ENTID_EAN_UCC_8", length = 10)
    private String entidEanUcc8;
    @Column(name = "ENTID_EAN_UCC_9", length = 10)
    private String entidEanUcc9;
    @Column(name = "CODE_USED_FOR_UID", nullable = false, length = 1)
    private String codeUsedForUid;
    @Column(name = "DEFAULT_INTERNAL_CONTACT1", length = 8)
    private String defaultInternalContact1;
    @Column(name = "DEFAULT_INTERNAL_CONTACT2", length = 8)
    private String defaultInternalContact2;
    @Column(name = "BYPASS_FAI_ENGINEERING", nullable = false, length = 1)
    private String bypassFaiEngineering;
    @Column(name = "BYPASS_FAI_MANUFACTURING", nullable = false, length = 1)
    private String bypassFaiManufacturing;
    @Column(name = "BYPASS_FAI_REPAIR", nullable = false, length = 1)
    private String bypassFaiRepair;

    public GVendorSitesHist() {
    }

    public long getGVendorSitesHistPk() {
        return GVendorSitesHistPk;
    }

    public void setGVendorSitesHistPk(long GVendorSitesHistPk) {
        this.GVendorSitesHistPk = GVendorSitesHistPk;
    }

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getGVendorSitesPk() {
        return GVendorSitesPk;
    }

    public void setGVendorSitesPk(long GVendorSitesPk) {
        this.GVendorSitesPk = GVendorSitesPk;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public String getHostSiteId() {
        return hostSiteId;
    }

    public void setHostSiteId(String hostSiteId) {
        this.hostSiteId = hostSiteId;
    }

    public String getIacDCageCode() {
        return iacDCageCode;
    }

    public void setIacDCageCode(String iacDCageCode) {
        this.iacDCageCode = iacDCageCode;
    }

    public String getIacLbAnsiTi220() {
        return iacLbAnsiTi220;
    }

    public void setIacLbAnsiTi220(String iacLbAnsiTi220) {
        this.iacLbAnsiTi220 = iacLbAnsiTi220;
    }

    public String getIacLdDoDaac() {
        return iacLdDoDaac;
    }

    public void setIacLdDoDaac(String iacLdDoDaac) {
        this.iacLdDoDaac = iacLdDoDaac;
    }

    public String getIacLhEhibcc() {
        return iacLhEhibcc;
    }

    public void setIacLhEhibcc(String iacLhEhibcc) {
        this.iacLhEhibcc = iacLhEhibcc;
    }

    public String getIacUnDuns() {
        return iacUnDuns;
    }

    public void setIacUnDuns(String iacUnDuns) {
        this.iacUnDuns = iacUnDuns;
    }

    public String getIacEanUcc0() {
        return iacEanUcc0;
    }

    public void setIacEanUcc0(String iacEanUcc0) {
        this.iacEanUcc0 = iacEanUcc0;
    }

    public String getIacEanUcc1() {
        return iacEanUcc1;
    }

    public void setIacEanUcc1(String iacEanUcc1) {
        this.iacEanUcc1 = iacEanUcc1;
    }

    public String getIacEanUcc2() {
        return iacEanUcc2;
    }

    public void setIacEanUcc2(String iacEanUcc2) {
        this.iacEanUcc2 = iacEanUcc2;
    }

    public String getIacEanUcc3() {
        return iacEanUcc3;
    }

    public void setIacEanUcc3(String iacEanUcc3) {
        this.iacEanUcc3 = iacEanUcc3;
    }

    public String getIacEanUcc4() {
        return iacEanUcc4;
    }

    public void setIacEanUcc4(String iacEanUcc4) {
        this.iacEanUcc4 = iacEanUcc4;
    }

    public String getIacEanUcc5() {
        return iacEanUcc5;
    }

    public void setIacEanUcc5(String iacEanUcc5) {
        this.iacEanUcc5 = iacEanUcc5;
    }

    public String getIacEanUcc6() {
        return iacEanUcc6;
    }

    public void setIacEanUcc6(String iacEanUcc6) {
        this.iacEanUcc6 = iacEanUcc6;
    }

    public String getIacEanUcc7() {
        return iacEanUcc7;
    }

    public void setIacEanUcc7(String iacEanUcc7) {
        this.iacEanUcc7 = iacEanUcc7;
    }

    public String getIacEanUcc8() {
        return iacEanUcc8;
    }

    public void setIacEanUcc8(String iacEanUcc8) {
        this.iacEanUcc8 = iacEanUcc8;
    }

    public String getIacEanUcc9() {
        return iacEanUcc9;
    }

    public void setIacEanUcc9(String iacEanUcc9) {
        this.iacEanUcc9 = iacEanUcc9;
    }

    public String getEntidDCageCode() {
        return entidDCageCode;
    }

    public void setEntidDCageCode(String entidDCageCode) {
        this.entidDCageCode = entidDCageCode;
    }

    public String getEntidLbAnsiTi220() {
        return entidLbAnsiTi220;
    }

    public void setEntidLbAnsiTi220(String entidLbAnsiTi220) {
        this.entidLbAnsiTi220 = entidLbAnsiTi220;
    }

    public String getEntidLdDoDaac() {
        return entidLdDoDaac;
    }

    public void setEntidLdDoDaac(String entidLdDoDaac) {
        this.entidLdDoDaac = entidLdDoDaac;
    }

    public String getEntidLhEhibcc() {
        return entidLhEhibcc;
    }

    public void setEntidLhEhibcc(String entidLhEhibcc) {
        this.entidLhEhibcc = entidLhEhibcc;
    }

    public String getEntidUnDuns() {
        return entidUnDuns;
    }

    public void setEntidUnDuns(String entidUnDuns) {
        this.entidUnDuns = entidUnDuns;
    }

    public String getEntidEanUcc0() {
        return entidEanUcc0;
    }

    public void setEntidEanUcc0(String entidEanUcc0) {
        this.entidEanUcc0 = entidEanUcc0;
    }

    public String getEntidEanUcc1() {
        return entidEanUcc1;
    }

    public void setEntidEanUcc1(String entidEanUcc1) {
        this.entidEanUcc1 = entidEanUcc1;
    }

    public String getEntidEanUcc2() {
        return entidEanUcc2;
    }

    public void setEntidEanUcc2(String entidEanUcc2) {
        this.entidEanUcc2 = entidEanUcc2;
    }

    public String getEntidEanUcc3() {
        return entidEanUcc3;
    }

    public void setEntidEanUcc3(String entidEanUcc3) {
        this.entidEanUcc3 = entidEanUcc3;
    }

    public String getEntidEanUcc4() {
        return entidEanUcc4;
    }

    public void setEntidEanUcc4(String entidEanUcc4) {
        this.entidEanUcc4 = entidEanUcc4;
    }

    public String getEntidEanUcc5() {
        return entidEanUcc5;
    }

    public void setEntidEanUcc5(String entidEanUcc5) {
        this.entidEanUcc5 = entidEanUcc5;
    }

    public String getEntidEanUcc6() {
        return entidEanUcc6;
    }

    public void setEntidEanUcc6(String entidEanUcc6) {
        this.entidEanUcc6 = entidEanUcc6;
    }

    public String getEntidEanUcc7() {
        return entidEanUcc7;
    }

    public void setEntidEanUcc7(String entidEanUcc7) {
        this.entidEanUcc7 = entidEanUcc7;
    }

    public String getEntidEanUcc8() {
        return entidEanUcc8;
    }

    public void setEntidEanUcc8(String entidEanUcc8) {
        this.entidEanUcc8 = entidEanUcc8;
    }

    public String getEntidEanUcc9() {
        return entidEanUcc9;
    }

    public void setEntidEanUcc9(String entidEanUcc9) {
        this.entidEanUcc9 = entidEanUcc9;
    }

    public String getCodeUsedForUid() {
        return codeUsedForUid;
    }

    public void setCodeUsedForUid(String codeUsedForUid) {
        this.codeUsedForUid = codeUsedForUid;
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
}