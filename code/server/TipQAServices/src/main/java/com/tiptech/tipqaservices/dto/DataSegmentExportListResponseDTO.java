// LINT_TAG D00A9545E7A0ABBEE337FAEDB248254630017A717AE9E070D236261F7B3AB89B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentExportDTO;

import java.util.List;

public class DataSegmentExportListResponseDTO extends BaseDTO {
    private List<DataSegmentExportDTO> dataSegmentListing;

    public List<DataSegmentExportDTO> getDataSegmentListing() {
        return dataSegmentListing;
    }

    public void setDataSegmentListing(List<DataSegmentExportDTO> dataSegmentListing) {
        this.dataSegmentListing = dataSegmentListing;
    }

}
