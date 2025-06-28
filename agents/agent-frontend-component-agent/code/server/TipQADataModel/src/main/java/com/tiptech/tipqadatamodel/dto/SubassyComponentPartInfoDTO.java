// LINT_TAG 8FEB8587F1254A48D5A7DA965ACB34DF10C480B2D22FA3B81755C3DDCE5E04FC
package com.tiptech.tipqadatamodel.dto;

public class SubassyComponentPartInfoDTO {
    private String partNumber;
    private String partDescription;
    private String serialNumber;
    private String childNcNumber;
    private String referenceDesignator;
    private String assignedTo;
    private String status;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getChildNcNumber() {
        return childNcNumber;
    }

    public void setChildNcNumber(String childNcNumber) {
        this.childNcNumber = childNcNumber;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    
}
