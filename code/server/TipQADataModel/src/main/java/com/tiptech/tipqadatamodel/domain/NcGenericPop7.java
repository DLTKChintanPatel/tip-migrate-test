package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.SupplierPOLineDTO;

import java.math.BigDecimal;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_GENERIC_POP7")
public class NcGenericPop7 extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_GENERIC_POP7_PK")
    private long ncGenericPop7Pk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "SKETCH_REQ", nullable = false, length = 1)
    private String sketchReq;
    @Column(name = "DES_CHG_REQ", nullable = false, length = 1)
    private String desChgReq;
    @Column(name = "W_O_REQ", nullable = false, length = 1)
    private String woReq;
    @Column(name = "W_O_NUMBER", length = 10)
    private String woNumber;
    @Column(name = "MAJOR_MINOR", length = 7)
    private String majorMinor;
    @Column(name = "CODE", length = 2)
    private String code;
    @Column(name = "HOURS")
    private BigDecimal hours;
    @Column(name = "COST")
    private BigDecimal cost;
    @Column(name = "SUPPLIER_RESP", length = 1)
    private String supplierResp;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "PO_LINE")
    private long poLine;
    @Column(name = "SITE_CODE", length = 1)
    private String siteCode;
    @Column(name = "INSPECTION_CODE", length = 1)
    private String inspectionCode;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    //non-db fields
    @Transient
    private List<SupplierPOLineDTO> supplierPoList;
    @Transient
    private String lineLetter;
    @Transient
    private String siteCodeDesc;
    @Transient
    private String inspectionCodeDesc;

    public long getNcGenericPop7Pk() {
        return ncGenericPop7Pk;
    }

    public void setNcGenericPop7Pk(long ncGenericPop7Pk) {
        this.ncGenericPop7Pk = ncGenericPop7Pk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getSketchReq() {
        return sketchReq;
    }

    public void setSketchReq(String sketchReq) {
        this.sketchReq = sketchReq;
    }

    public String getDesChgReq() {
        return desChgReq;
    }

    public void setDesChgReq(String desChgReq) {
        this.desChgReq = desChgReq;
    }

    public String getWoReq() {
        return woReq;
    }

    public void setWoReq(String woReq) {
        this.woReq = woReq;
    }

    public String getWoNumber() {
        return woNumber;
    }

    public void setWoNumber(String woNumber) {
        this.woNumber = woNumber;
    }

    public String getMajorMinor() {
        return majorMinor;
    }

    public void setMajorMinor(String majorMinor) {
        this.majorMinor = majorMinor;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public BigDecimal getHours() {
        return hours;
    }

    public void setHours(BigDecimal hours) {
        this.hours = hours;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public String getSupplierResp() {
        return supplierResp;
    }

    public void setSupplierResp(String supplierResp) {
        this.supplierResp = supplierResp;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getInspectionCode() {
        return inspectionCode;
    }

    public void setInspectionCode(String inspectionCode) {
        this.inspectionCode = inspectionCode;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<SupplierPOLineDTO> getSupplierPoList() {
        return supplierPoList;
    }

    public void setSupplierPoList(List<SupplierPOLineDTO> supplierPoList) {
        this.supplierPoList = supplierPoList;
    }

    public String getLineLetter() {
        return lineLetter;
    }

    public void setLineLetter(String lineLetter) {
        this.lineLetter = lineLetter;
    }

    public String getSiteCodeDesc() {
        return siteCodeDesc;
    }

    public void setSiteCodeDesc(String siteCodeDesc) {
        this.siteCodeDesc = siteCodeDesc;
    }

    public String getInspectionCodeDesc() {
        return inspectionCodeDesc;
    }

    public void setInspectionCodeDesc(String inspectionCodeDesc) {
        this.inspectionCodeDesc = inspectionCodeDesc;
    }
}