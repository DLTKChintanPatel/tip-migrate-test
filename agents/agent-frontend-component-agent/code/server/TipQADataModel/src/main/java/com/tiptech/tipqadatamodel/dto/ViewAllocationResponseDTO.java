// LINT_TAG 49910C89E3E888D0D10C026F111E74DC722AA2DB5A0AF1A21CC0C45DE4C0796D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;


import java.util.ArrayList;
import java.util.Date;
import java.util.List;


public class ViewAllocationResponseDTO{
    private String workOrder;
    private String partNumber;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date utc;
    private long earliestNonCuredAt;
    private boolean cured;
    private List<ViewAllocationsChildResponseDTO> childrenWO;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date earliestNonCuredDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date earliestHandlingExpireDate;
    private String earliestShelfExpireDate;
    
    public ViewAllocationResponseDTO() {}
    
    public ViewAllocationResponseDTO(String workOrder, Date currentDate) {
        setWorkOrder(workOrder);
        setUtc(currentDate);
        setChildren(new ArrayList<>());
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getUtc() {
        return utc;
    }

    public void setUtc(Date utc) {
        this.utc = utc;
    }

    public long getEarliestNonCuredAt() {
        return earliestNonCuredAt;
    }

    public void setEarliestNonCuredAt(long earliestNonCuredAt) {
        this.earliestNonCuredAt = earliestNonCuredAt;
    }

    public boolean isCured() {
        return cured;
    }

    public void setCured(boolean cured) {
        this.cured = cured;
    }

    public List<ViewAllocationsChildResponseDTO> getChildrenWO() {
        return childrenWO;
    }

    public void setChildren(List<ViewAllocationsChildResponseDTO> children) {
        this.childrenWO = children;
    }

    public Date getEarliestNonCuredDate() {
        return earliestNonCuredDate;
    }

    public void setEarliestNonCuredDate(Date earliestNonCuredDate) {
        this.earliestNonCuredDate = earliestNonCuredDate;
    }

    public Date getEarliestHandlingExpireDate() {
        return earliestHandlingExpireDate;
    }

    public void setEarliestHandlingExpireDate(Date earliestHandlingExpireDate) {
        this.earliestHandlingExpireDate = earliestHandlingExpireDate;
    }

    public String getEarliestShelfExpireDate() {
        return earliestShelfExpireDate;
    }

    public void setEarliestShelfExpireDate(String earliestShelfExpireDate) {
        this.earliestShelfExpireDate = earliestShelfExpireDate;
    }
}
