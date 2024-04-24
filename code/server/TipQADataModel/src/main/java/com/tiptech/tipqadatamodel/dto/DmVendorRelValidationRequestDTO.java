package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DmVendorRelValidationRequestDTO extends BaseRequestDTO {
    List<PartStatusSaveRequestDTO> partStatusRecords;

    public DmVendorRelValidationRequestDTO() {}

    public List<PartStatusSaveRequestDTO> getPartStatusRecords() {
        return partStatusRecords;
    }

    public void setPartStatusRecords(List<PartStatusSaveRequestDTO> partStatusRecords) {
        this.partStatusRecords = partStatusRecords;
    }
}