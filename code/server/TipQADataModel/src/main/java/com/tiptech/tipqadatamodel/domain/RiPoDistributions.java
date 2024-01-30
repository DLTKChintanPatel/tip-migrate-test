// LINT_TAG BF246BAA0B081875F18A2047FFB0C4774636987518A4353B847FFAA4C6B74527

package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

public class RiPoDistributions extends DomainBase {
    private long riPoDistributionsPk;
    private String receiverNum;
    private String businessUnit;
    private String rStatus;
    private String project;
    private BigDecimal quantityOrdered;
    private BigDecimal quantityDelivered;
    private String transactionType;
    private String hostOrderNumber;
    private String hostMrpType;
    private Date hostLastImportDate;
    private String hostOrganization;
    private long poDistributionId;
    private Long projectId;
    private Long taskId;
    private BigDecimal quantityCancelled;
    private String poNumber;
    private Long poLine;
    private BigDecimal qtyOpen;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal qtyScrap;
    private BigDecimal qtyMrb;
    private BigDecimal qtyDestroyed;
    private String locationAccept;
    private String locationMrb;
    private String locationReject;
    private String locationScrap;
    private String locationDit;
    private String locationAcceptBin;
    private String locationRejectBin;
    private String locationMrbBin;
    private String locationScrapBin;
    private String locationDitBin;
    private BigDecimal qtyReturned;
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
