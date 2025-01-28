package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DmVendorRelValidationRequestDTO extends BaseRequestDTO {
    List<PartStatusSaveRequestDTO> partStatusRecords;
    private boolean isPartStatusDeleting;

    public List<PartStatusSaveRequestDTO> getPartStatusRecords() {
        return partStatusRecords;
    }

    public void setPartStatusRecords(List<PartStatusSaveRequestDTO> partStatusRecords) {
        this.partStatusRecords = partStatusRecords;
    }

    public boolean getIsPartStatusDeleting() {
        return isPartStatusDeleting;
    }

    public void setIsPartStatusDeleting(boolean isPartStatusDeleting) {
        this.isPartStatusDeleting = isPartStatusDeleting;
    }
}