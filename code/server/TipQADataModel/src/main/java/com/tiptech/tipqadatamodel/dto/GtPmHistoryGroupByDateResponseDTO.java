// LINT_TAG FEE3F19BBC33DB4A0716EB8B14AAC934FEC2317C6DFDFE608C53D2AF23C49326
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtPmHistoryGroupByDateResponseDTO {
    private Long totalRecords;
    List<GtPmHistoryGroupByDataForDateDTO> gtPmHistoryDataSource;

    public Long getTotalRecords() {
        return totalRecords;
    }

    public void setTotalRecords(Long totalRecords) {
        this.totalRecords = totalRecords;
    }

    public List<GtPmHistoryGroupByDataForDateDTO> getGtPmHistoryDataSource() {
        return gtPmHistoryDataSource;
    }

    public void setGtPmHistoryDataSource(List<GtPmHistoryGroupByDataForDateDTO> gtPmHistoryDataSource) {
        this.gtPmHistoryDataSource = gtPmHistoryDataSource;
    }
}
