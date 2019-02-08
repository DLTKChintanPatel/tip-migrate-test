// LINT_TAG 897B44F8AF7D848B3940FCE309620F6A8A4903059214704556D74FA051FB4AD6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import java.util.List;

public class RIIdentificationRecordDTO extends BaseDTO {

    private RiRecord riRecord;
    private String partIsOnHold;
    private String partDesc;
    private String partCriticalityDesc;
    private String vname;
    private String contractHeader;
    private Long contractLineItem;
    private String priorityRating;
    private List<SrReceiver> deliveryDateDetail;
    private List<RiTransactDTO> transactList;
    private String auditCommentsText;

    private List<String> userAcceptedWarnings;

    public RIIdentificationRecordDTO() {
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public String getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(String partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartCriticalityDesc() {
        return partCriticalityDesc;
    }

    public void setPartCriticalityDesc(String partCriticalityDesc) {
        this.partCriticalityDesc = partCriticalityDesc;
    }

    public String getVname() {
        return vname;
    }

    public void setVname(String vname) {
        this.vname = vname;
    }

    public String getContractHeader() {
        return contractHeader;
    }

    public void setContractHeader(String contractHeader) {
        this.contractHeader = contractHeader;
    }

    public Long getContractLineItem() {
        return contractLineItem;
    }

    public void setContractLineItem(Long contractLineItem) {
        this.contractLineItem = contractLineItem;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public List<SrReceiver> getDeliveryDateDetail() {
        return deliveryDateDetail;
    }

    public void setDeliveryDateDetail(List<SrReceiver> deliveryDateDetail) {
        this.deliveryDateDetail = deliveryDateDetail;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public List<RiTransactDTO> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransactDTO> transactList) {
        this.transactList = transactList;
    }

    public String getAuditCommentsText() {
        return auditCommentsText;
    }

    public void setAuditCommentsText(String auditCommentsText) {
        this.auditCommentsText = auditCommentsText;
    }

    @Override
    public String toString() {
        return "RIIdentificationRecordDTO{" + "riRecord=" + riRecord + ", partIsOnHold=" + partIsOnHold + ", partDesc=" + partDesc + ", partCriticalityDesc=" + partCriticalityDesc + ", vname=" + vname + ", contractHeader=" + contractHeader + ", contractLineItem=" + contractLineItem + ", priorityRating=" + priorityRating + ", deliveryDateDetail=" + deliveryDateDetail + ", transactList=" + transactList + ", auditCommentsText=" + auditCommentsText + ", userAcceptedWarnings=" + userAcceptedWarnings + '}';
    }

}
