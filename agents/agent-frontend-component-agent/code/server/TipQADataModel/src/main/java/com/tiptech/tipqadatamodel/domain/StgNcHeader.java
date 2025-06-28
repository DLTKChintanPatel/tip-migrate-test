// LINT_TAG A8A7D6AA4D3BB9A4A57C7444AD22337A3E03215A98055C6101EFDD1D9303F73C
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class StgNcHeader extends StgMasterBase {
    private long headerId;
    private String ncPn;
    private String ncType;
    private String ncSupplier;
    private Long modLinkSn;
    private String ncWhoResp;
    private String ncSummary;
    private BigDecimal ncQtyNc;
    private BigDecimal ncLotQty;
    private BigDecimal ncQtyInsp;
    private Date ncDateCreat;
    private String ncPo;
    private Long ncLn;
    private String ncRecNum;
    private String ncInspector;
    private String ncSupPn;
    private String ncDrawNum;
    private String ncDrawRev;
    private String ncBuyer;
    private String ncContract;
    private String ncProject;
    private String ncPriority;
    private String modLinkFrom;
    private String ncProgramcode;
    private String ncLocation;
    private String ncFactoryCode;
    private String ncPnRev;
    private String ncReferenceDoc;
    private String operationCode;
    private String manufacturer;
    private String siteCode;
    private String workOrder;
    private String workCenter;
    private String workSupervisor;
    private String customerNumber;
    private String ncEndItemSn;
    private String ncPartCriticality;
    private String processCode;
    private String partFamily;
    private String ncToolNum;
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
