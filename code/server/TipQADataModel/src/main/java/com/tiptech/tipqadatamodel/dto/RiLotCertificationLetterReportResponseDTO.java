// LINT_TAG EBF6B3279C5493C09166043CEE8ED4FF6361396230F8FF07FEDA831673F8D5F4
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class RiLotCertificationLetterReportResponseDTO extends BaseRequestDTO {
    private String receiverNum;
    private String partNumber;
    private String supplier;
    private Long lineNumber;
    private BigDecimal lotQty;
    private String siteCode;
    private String poNumber;
    private Long receiptLine;
    private String partDesc;
    private String vname;
    private Date dateInsp;
    private String inspBy;
    private String highestSn;
    private String lowestSn;
    private BigDecimal qtyOpen;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyMrb;
    private BigDecimal qtyScrap;
    private BigDecimal qtyStocked;
    private Date dateCompleted;
    private String country;
    private Date shelfLifeExpire;
    private Boolean showDefaultCritLabel;
    private List<RiCriteriaForLotCertiReportDTO> riCriteriaList;
    private List<LinkedNcForLotCertLetterReportDTO> riAssociatedNcList;
    private List<RiTransactDTO> riTransactionList;
    private List<MemoTextForReportDTO> inspectorRemarks;

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getReceiptLine() {
        return receiptLine;
    }

    public void setReceiptLine(Long receiptLine) {
        this.receiptLine = receiptLine;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getVname() {
        return vname;
    }

    public void setVname(String vname) {
        this.vname = vname;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getHighestSn() {
        return highestSn;
    }

    public void setHighestSn(String highestSn) {
        this.highestSn = highestSn;
    }

    public String getLowestSn() {
        return lowestSn;
    }

    public void setLowestSn(String lowestSn) {
        this.lowestSn = lowestSn;
    }

    public BigDecimal getQtyOpen() {
        return qtyOpen;
    }

    public void setQtyOpen(BigDecimal qtyOpen) {
        this.qtyOpen = qtyOpen;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyStocked() {
        return qtyStocked;
    }

    public void setQtyStocked(BigDecimal qtyStocked) {
        this.qtyStocked = qtyStocked;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public Date getShelfLifeExpire() {
        return shelfLifeExpire;
    }

    public void setShelfLifeExpire(Date shelfLifeExpire) {
        this.shelfLifeExpire = shelfLifeExpire;
    }

    public Boolean getShowDefaultCritLabel() {
        return showDefaultCritLabel;
    }

    public void setShowDefaultCritLabel(Boolean showDefaultCritLabel) {
        this.showDefaultCritLabel = showDefaultCritLabel;
    }

    public List<RiCriteriaForLotCertiReportDTO> getRiCriteriaList() {
        return riCriteriaList;
    }

    public void setRiCriteriaList(List<RiCriteriaForLotCertiReportDTO> riCriteriaList) {
        this.riCriteriaList = riCriteriaList;
    }

    public List<LinkedNcForLotCertLetterReportDTO> getRiAssociatedNcList() {
        return riAssociatedNcList;
    }

    public void setRiAssociatedNcList(List<LinkedNcForLotCertLetterReportDTO> riAssociatedNcList) {
        this.riAssociatedNcList = riAssociatedNcList;
    }

    public List<RiTransactDTO> getRiTransactionList() {
        return riTransactionList;
    }

    public void setRiTransactionList(List<RiTransactDTO> riTransactionList) {
        this.riTransactionList = riTransactionList;
    }

    public List<MemoTextForReportDTO> getInspectorRemarks() {
        return inspectorRemarks;
    }

    public void setInspectorRemarks(List<MemoTextForReportDTO> inspectorRemarks) {
        this.inspectorRemarks = inspectorRemarks;
    }
}
