// LINT_TAG DBF672AA5DBEF8F2C947EC9C9E3C59E43FFD54AAD1473F49152F200CFA43D489
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class IpLotCertificationLetterReportDTO {
    private Date dateInsp;
    private String inspBy;
    private String partNumber;
    private String partDesc;
    private long ipsn;
    private String lotNumber;
    private BigDecimal lotQty;
    private String workOrder;
    private String workCenter;
    private String project;
    private BigDecimal qtyScrap;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyMrb;
    private String country;
    private Date dateCompleted;
    private Boolean showDefaultCritLabel;
    private List<LinkedNcForLotCertLetterReportDTO> ipAssociatedNcList;
    private List<SerialDTO> ipTransactionList;
    private List<InspectionCriteriaDTO> ipCriteriaList;
    private List<InspectionCriteriaDTO> ipSpecificCriteriaList;
    private List<InspectionCriteriaDTO> ipCommToCritList;
    private List<InspectionCriteriaDTO> ipPgrpToCritList;
    private List<InspectionCriteriaDTO> ipProcessToCritList;
    private List<InspectionCriteriaDTO> ipOperationToCritList;
    private List<SerialDTO> ipLotControlledTransactionList;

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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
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

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Boolean getShowDefaultCritLabel() {
        return showDefaultCritLabel;
    }

    public void setShowDefaultCritLabel(Boolean showDefaultCritLabel) {
        this.showDefaultCritLabel = showDefaultCritLabel;
    }

    public List<LinkedNcForLotCertLetterReportDTO> getIpAssociatedNcList() {
        return ipAssociatedNcList;
    }

    public void setIpAssociatedNcList(List<LinkedNcForLotCertLetterReportDTO> ipAssociatedNcList) {
        this.ipAssociatedNcList = ipAssociatedNcList;
    }

    public List<SerialDTO> getIpTransactionList() {
        return ipTransactionList;
    }

    public void setIpTransactionList(List<SerialDTO> ipTransactionList) {
        this.ipTransactionList = ipTransactionList;
    }

    public List<InspectionCriteriaDTO> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<InspectionCriteriaDTO> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }

    public List<InspectionCriteriaDTO> getIpSpecificCriteriaList() {
        return ipSpecificCriteriaList;
    }

    public void setIpSpecificCriteriaList(List<InspectionCriteriaDTO> ipSpecificCriteriaList) {
        this.ipSpecificCriteriaList = ipSpecificCriteriaList;
    }

    public List<InspectionCriteriaDTO> getIpCommToCritList() {
        return ipCommToCritList;
    }

    public void setIpCommToCritList(List<InspectionCriteriaDTO> ipCommToCritList) {
        this.ipCommToCritList = ipCommToCritList;
    }

    public List<InspectionCriteriaDTO> getIpPgrpToCritList() {
        return ipPgrpToCritList;
    }

    public void setIpPgrpToCritList(List<InspectionCriteriaDTO> ipPgrpToCritList) {
        this.ipPgrpToCritList = ipPgrpToCritList;
    }

    public List<InspectionCriteriaDTO> getIpProcessToCritList() {
        return ipProcessToCritList;
    }

    public void setIpProcessToCritList(List<InspectionCriteriaDTO> ipProcessToCritList) {
        this.ipProcessToCritList = ipProcessToCritList;
    }

    public List<InspectionCriteriaDTO> getIpOperationToCritList() {
        return ipOperationToCritList;
    }

    public void setIpOperationToCritList(List<InspectionCriteriaDTO> ipOperationToCritList) {
        this.ipOperationToCritList = ipOperationToCritList;
    }

    public List<SerialDTO> getIpLotControlledTransactionList() {
        return ipLotControlledTransactionList;
    }

    public void setIpLotControlledTransactionList(List<SerialDTO> ipLotControlledTransactionList) {
        this.ipLotControlledTransactionList = ipLotControlledTransactionList;
    }
}
