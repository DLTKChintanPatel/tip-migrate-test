// LINT_TAG BF246BAA0B081875F18A2047FFB0C4774636987518A4353B847FFAA4C6B74527

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "RI_PO_DISTRIBUTIONS")
public class RiPoDistributions extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RI_PO_DISTRIBUTIONS_PK")
    private long riPoDistributionsPk;
    @Column(name = "RECEIVER_NUM", nullable = false, length = 50)
    private String receiverNum;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "PROJECT", length = 50)
    private String project;
    @Column(name = "QUANTITY_ORDERED", nullable = false)
    private BigDecimal quantityOrdered;
    @Column(name = "QUANTITY_DELIVERED")
    private BigDecimal quantityDelivered;
    @Column(name = "TRANSACTION_TYPE", length = 25)
    private String transactionType;
    @Column(name = "HOST_ORDER_NUMBER", length = 50)
    private String hostOrderNumber;
    @Column(name = "HOST_MRP_TYPE", length = 12)
    private String hostMrpType;
    @Column(name = "HOST_LAST_IMPORT_DATE", length = 8)
    private Date hostLastImportDate;
    @Column(name = "HOST_ORGANIZATION", length = 10)
    private String hostOrganization;
    @Column(name = "PO_DISTRIBUTION_ID", nullable = false)
    private long poDistributionId;
    @Column(name = "PROJECT_ID")
    private Long projectId;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "QUANTITY_CANCELLED")
    private BigDecimal quantityCancelled;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "PO_LINE")
    private Long poLine;
    @Column(name = "QTY_OPEN")
    private BigDecimal qtyOpen;
    @Column(name = "QTY_ACCEPTED")
    private BigDecimal qtyAccepted;
    @Column(name = "QTY_REJECTED")
    private BigDecimal qtyRejected;
    @Column(name = "QTY_SCRAP")
    private BigDecimal qtyScrap;
    @Column(name = "QTY_MRB")
    private BigDecimal qtyMrb;
    @Column(name = "QTY_DESTROYED")
    private BigDecimal qtyDestroyed;
    @Column(name = "LOCATION_ACCEPT", length = 60)
    private String locationAccept;
    @Column(name = "LOCATION_MRB", length = 60)
    private String locationMrb;
    @Column(name = "LOCATION_REJECT", length = 60)
    private String locationReject;
    @Column(name = "LOCATION_SCRAP", length = 60)
    private String locationScrap;
    @Column(name = "LOCATION_DIT", length = 60)
    private String locationDit;
    @Column(name = "LOCATION_ACCEPT_BIN", length = 81)
    private String locationAcceptBin;
    @Column(name = "LOCATION_REJECT_BIN", length = 81)
    private String locationRejectBin;
    @Column(name = "LOCATION_MRB_BIN", length = 81)
    private String locationMrbBin;
    @Column(name = "LOCATION_SCRAP_BIN", length = 81)
    private String locationScrapBin;
    @Column(name = "LOCATION_DIT_BIN", length = 81)
    private String locationDitBin;
    @Column(name = "QTY_RETURNED")
    private BigDecimal qtyReturned;
    @Column(name = "QTY_CORRECTED")
    private BigDecimal qtyCorrected;

    public long getRiPoDistributionsPk() {
        return riPoDistributionsPk;
    }

    public void setRiPoDistributionsPk(long riPoDistributionsPk) {
        this.riPoDistributionsPk = riPoDistributionsPk;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        if(String.valueOf(0).equals(project)) {
            project = null;
        }
        this.project = project;
    }

    public BigDecimal getQuantityOrdered() {
        return quantityOrdered;
    }

    public void setQuantityOrdered(BigDecimal quantityOrdered) {
        this.quantityOrdered = quantityOrdered;
    }

    public BigDecimal getQuantityDelivered() {
        return quantityDelivered;
    }

    public void setQuantityDelivered(BigDecimal quantityDelivered) {
        this.quantityDelivered = quantityDelivered;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getHostOrderNumber() {
        return hostOrderNumber;
    }

    public void setHostOrderNumber(String hostOrderNumber) {
        this.hostOrderNumber = hostOrderNumber;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public long getPoDistributionId() {
        return poDistributionId;
    }

    public void setPoDistributionId(long poDistributionId) {
        this.poDistributionId = poDistributionId;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public BigDecimal getQuantityCancelled() {
        return quantityCancelled;
    }

    public void setQuantityCancelled(BigDecimal quantityCancelled) {
        this.quantityCancelled = quantityCancelled;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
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

    public BigDecimal getQtyScrap() {
        return qtyScrap;
    }

    public void setQtyScrap(BigDecimal qtyScrap) {
        this.qtyScrap = qtyScrap;
    }

    public BigDecimal getQtyMrb() {
        return qtyMrb;
    }

    public void setQtyMrb(BigDecimal qtyMrb) {
        this.qtyMrb = qtyMrb;
    }

    public BigDecimal getQtyDestroyed() {
        return qtyDestroyed;
    }

    public void setQtyDestroyed(BigDecimal qtyDestroyed) {
        this.qtyDestroyed = qtyDestroyed;
    }

    public String getLocationAccept() {
        return locationAccept;
    }

    public void setLocationAccept(String locationAccept) {
        this.locationAccept = locationAccept;
    }

    public String getLocationMrb() {
        return locationMrb;
    }

    public void setLocationMrb(String locationMrb) {
        this.locationMrb = locationMrb;
    }

    public String getLocationReject() {
        return locationReject;
    }

    public void setLocationReject(String locationReject) {
        this.locationReject = locationReject;
    }

    public String getLocationScrap() {
        return locationScrap;
    }

    public void setLocationScrap(String locationScrap) {
        this.locationScrap = locationScrap;
    }

    public String getLocationDit() {
        return locationDit;
    }

    public void setLocationDit(String locationDit) {
        this.locationDit = locationDit;
    }

    public String getLocationAcceptBin() {
        return locationAcceptBin;
    }

    public void setLocationAcceptBin(String locationAcceptBin) {
        this.locationAcceptBin = locationAcceptBin;
    }

    public String getLocationRejectBin() {
        return locationRejectBin;
    }

    public void setLocationRejectBin(String locationRejectBin) {
        this.locationRejectBin = locationRejectBin;
    }

    public String getLocationMrbBin() {
        return locationMrbBin;
    }

    public void setLocationMrbBin(String locationMrbBin) {
        this.locationMrbBin = locationMrbBin;
    }

    public String getLocationScrapBin() {
        return locationScrapBin;
    }

    public void setLocationScrapBin(String locationScrapBin) {
        this.locationScrapBin = locationScrapBin;
    }

    public String getLocationDitBin() {
        return locationDitBin;
    }

    public void setLocationDitBin(String locationDitBin) {
        this.locationDitBin = locationDitBin;
    }

    public BigDecimal getQtyReturned() {
        return qtyReturned;
    }

    public void setQtyReturned(BigDecimal qtyReturned) {
        this.qtyReturned = qtyReturned;
    }

    public BigDecimal getQtyCorrected() {
        return qtyCorrected;
    }

    public void setQtyCorrected(BigDecimal qtyCorrected) {
        this.qtyCorrected = qtyCorrected;
    }
}