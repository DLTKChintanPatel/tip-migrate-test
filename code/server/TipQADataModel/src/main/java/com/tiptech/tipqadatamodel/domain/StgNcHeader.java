// LINT_TAG A8A7D6AA4D3BB9A4A57C7444AD22337A3E03215A98055C6101EFDD1D9303F73C
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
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
@Table(name = "STG_NC_HEADER")
public class StgNcHeader extends StgMasterBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "HEADER_ID")
    private long headerId;
    @Column(name = "NC_PN", length = 50)
    private String ncPn;
    @Column(name = "NC_TYPE", length = 2)
    private String ncType;
    @Column(name = "NC_SUPPLIER", length = 30)
    private String ncSupplier;
    @Column(name = "MOD_LINK_SN")
    private Long modLinkSn;
    @Column(name = "NC_WHO_RESP", length = 10)
    private String ncWhoResp;
    @Column(name = "NC_SUMMARY", length = 255)
    private String ncSummary;
    @Column(name = "NC_QTY_NC")
    private BigDecimal ncQtyNc;
    @Column(name = "NC_LOT_QTY")
    private BigDecimal ncLotQty;
    @Column(name = "NC_QTY_INSP")
    private BigDecimal ncQtyInsp;
    @Column(name = "NC_DATE_CREAT", length = 7)
    private Date ncDateCreat;
    @Column(name = "NC_PO", length = 20)
    private String ncPo;
    @Column(name = "NC_LN")
    private Long ncLn;
    @Column(name = "NC_REC_NUM", length = 50)
    private String ncRecNum;
    @Column(name = "NC_INSPECTOR", length = 8)
    private String ncInspector;
    @Column(name = "NC_SUP_PN", length = 50)
    private String ncSupPn;
    @Column(name = "NC_DRAW_NUM", length = 30)
    private String ncDrawNum;
    @Column(name = "NC_DRAW_REV", length = 4)
    private String ncDrawRev;
    @Column(name = "NC_BUYER", length = 12)
    private String ncBuyer;
    @Column(name = "NC_CONTRACT", length = 130)
    private String ncContract;
    @Column(name = "NC_PROJECT", length = 50)
    private String ncProject;
    @Column(name = "NC_PRIORITY", length = 10)
    private String ncPriority;
    @Column(name = "MOD_LINK_FROM", length = 3)
    private String modLinkFrom;
    @Column(name = "NC_PROGRAMCODE", length = 20)
    private String ncProgramcode;
    @Column(name = "NC_LOCATION", length = 20)
    private String ncLocation;
    @Column(name = "NC_FACTORY_CODE", length = 10)
    private String ncFactoryCode;
    @Column(name = "NC_PN_REV", length = 20)
    private String ncPnRev;
    @Column(name = "NC_REFERENCE_DOC", length = 15)
    private String ncReferenceDoc;
    @Column(name = "OPERATION_CODE", length = 15)
    private String operationCode;
    @Column(name = "MANUFACTURER", length = 25)
    private String manufacturer;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "WORK_CENTER", length = 30)
    private String workCenter;
    @Column(name = "WORK_SUPERVISOR", length = 8)
    private String workSupervisor;
    @Column(name = "CUSTOMER_NUMBER", length = 30)
    private String customerNumber;
    @Column(name = "NC_END_ITEM_SN", length = 40)
    private String ncEndItemSn;
    @Column(name = "NC_PART_CRITICALITY", length = 15)
    private String ncPartCriticality;
    @Column(name = "PROCESS_CODE", length = 20)
    private String processCode;
    @Column(name = "PART_FAMILY", length = 50)
    private String partFamily;
    @Column(name = "NC_TOOL_NUM", length = 32)
    private String ncToolNum;
    @Column(name = "BIN_LOCATION_CODE", length = 60)
    private String binLocationCode;

    public String getNcPartCriticality() {
        return ncPartCriticality;
    }

    public void setNcPartCriticality(String ncPartCriticality) {
        this.ncPartCriticality = ncPartCriticality;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getNcToolNum() {
        return ncToolNum;
    }

    public void setNcToolNum(String ncToolNum) {
        this.ncToolNum = ncToolNum;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }
    
    public long getHeaderId() {
        return headerId;
    }

    public void setHeaderId(long headerId) {
        this.headerId = headerId;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public BigDecimal getNcLotQty() {
        return ncLotQty;
    }

    public void setNcLotQty(BigDecimal ncLotQty) {
        this.ncLotQty = ncLotQty;
    }

    public BigDecimal getNcQtyInsp() {
        return ncQtyInsp;
    }

    public void setNcQtyInsp(BigDecimal ncQtyInsp) {
        this.ncQtyInsp = ncQtyInsp;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public String getNcSupPn() {
        return ncSupPn;
    }

    public void setNcSupPn(String ncSupPn) {
        this.ncSupPn = ncSupPn;
    }

    public String getNcDrawNum() {
        return ncDrawNum;
    }

    public void setNcDrawNum(String ncDrawNum) {
        this.ncDrawNum = ncDrawNum;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }

    public String getNcBuyer() {
        return ncBuyer;
    }

    public void setNcBuyer(String ncBuyer) {
        this.ncBuyer = ncBuyer;
    }

    public String getNcContract() {
        return ncContract;
    }

    public void setNcContract(String ncContract) {
        this.ncContract = ncContract;
    }

    public String getNcProject() {
        return ncProject;
    }

    public void setNcProject(String ncProject) {
        this.ncProject = ncProject;
    }

    public String getNcPriority() {
        return ncPriority;
    }

    public void setNcPriority(String ncPriority) {
        this.ncPriority = ncPriority;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public String getNcProgramcode() {
        return ncProgramcode;
    }

    public void setNcProgramcode(String ncProgramcode) {
        this.ncProgramcode = ncProgramcode;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcFactoryCode() {
        return ncFactoryCode;
    }

    public void setNcFactoryCode(String ncFactoryCode) {
        this.ncFactoryCode = ncFactoryCode;
    }

    public String getNcPnRev() {
        return ncPnRev;
    }

    public void setNcPnRev(String ncPnRev) {
        this.ncPnRev = ncPnRev;
    }

    public String getNcReferenceDoc() {
        return ncReferenceDoc;
    }

    public void setNcReferenceDoc(String ncReferenceDoc) {
        this.ncReferenceDoc = ncReferenceDoc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getNcEndItemSn() {
        return ncEndItemSn;
    }

    public void setNcEndItemSn(String ncEndItemSn) {
        this.ncEndItemSn = ncEndItemSn;
    }

    @Override
    public String toString() {
        return "StgNcHeader{" +
                "headerId=" + headerId +
                ", ncPn='" + ncPn + '\'' +
                ", ncType='" + ncType + '\'' +
                ", ncSupplier='" + ncSupplier + '\'' +
                ", modLinkSn=" + modLinkSn +
                ", ncWhoResp='" + ncWhoResp + '\'' +
                ", ncSummary='" + ncSummary + '\'' +
                ", ncQtyNc=" + ncQtyNc +
                ", ncLotQty=" + ncLotQty +
                ", ncQtyInsp=" + ncQtyInsp +
                ", ncDateCreat=" + ncDateCreat +
                ", ncPo='" + ncPo + '\'' +
                ", ncLn=" + ncLn +
                ", ncRecNum='" + ncRecNum + '\'' +
                ", ncInspector='" + ncInspector + '\'' +
                ", ncSupPn='" + ncSupPn + '\'' +
                ", ncDrawNum='" + ncDrawNum + '\'' +
                ", ncDrawRev='" + ncDrawRev + '\'' +
                ", ncBuyer='" + ncBuyer + '\'' +
                ", ncContract='" + ncContract + '\'' +
                ", ncProject='" + ncProject + '\'' +
                ", ncPriority='" + ncPriority + '\'' +
                ", modLinkFrom='" + modLinkFrom + '\'' +
                ", ncProgramcode='" + ncProgramcode + '\'' +
                ", ncLocation='" + ncLocation + '\'' +
                ", ncFactoryCode='" + ncFactoryCode + '\'' +
                ", ncPnRev='" + ncPnRev + '\'' +
                ", ncReferenceDoc='" + ncReferenceDoc + '\'' +
                ", operationCode='" + operationCode + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", workOrder='" + workOrder + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", workSupervisor='" + workSupervisor + '\'' +
                ", customerNumber='" + customerNumber + '\'' +
                ", ncEndItemSn='" + ncEndItemSn + '\'' +
                ", ncPartCriticality='" + ncPartCriticality + '\'' +
                ", processCode='" + processCode + '\'' +
                ", partFamily='" + partFamily + '\'' +
                ", ncToolNum='" + ncToolNum + '\'' +
                ", binLocationCode='" + binLocationCode + '\'' +
                '}';
    }
}