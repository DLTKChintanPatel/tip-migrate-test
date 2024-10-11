package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.SupplierPOLineDTO;

import java.math.BigDecimal;
import java.util.List;

public class NcGenericPop7 extends DomainBase {
    private long ncGenericPop7Pk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private String sketchReq;
    private String desChgReq;
    private String woReq;
    private String woNumber;
    private String majorMinor;
    private String code;
    private BigDecimal hours;
    private BigDecimal cost;
    private String supplierResp;
    private String supplier;
    private String poNumber;
    private long poLine;
    private String siteCode;
    private String inspectionCode;
    private long ncLetterOrd;
    private String businessUnit;

    //non-db fields
    private List<SupplierPOLineDTO> supplierPoList;
    private String lineLetter;
    private String siteCodeDesc;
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
