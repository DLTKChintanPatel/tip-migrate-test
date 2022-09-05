// LINT_TAG 508E13359BDE5FC4307981BF39591D2AD0A71DE161ECEFF51BD24C66DBA793AA
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class RiAuxIdentInfoDTO {

    private String partIsOnHold;
    private String partDesc;
    private String partCriticalityDesc;
    private String vname;
    private String contractHeader;
    private Long contractLineItem;
    private String priorityRating;
    private String traceBySerialNumber;
    private String modelNumber;
    private String projectDesc;
    private String traceByInventoryItemNumber;

    public RiAuxIdentInfoDTO() {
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

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }
}
