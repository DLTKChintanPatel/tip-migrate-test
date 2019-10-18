// LINT_TAG 2F5C9703DE8CE5BC0E712173EE15E66FA0DE2D6AFB1A80DA8845352A94B6DD5A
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

}
