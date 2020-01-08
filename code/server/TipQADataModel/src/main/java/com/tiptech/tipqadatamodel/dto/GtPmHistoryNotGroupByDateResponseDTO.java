// LINT_TAG A7E18BB8A5FB4F003BA6A2191BBAB3B3685466BFDFEAC44629964562DE1F1AAE
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtPmHistoryNotGroupByDateResponseDTO {
    private Long totalRecords;
    List<GtPmHistoryGroupByDataNotForDateDTO> gtPmHistoryDataSource;

    public Long getTotalRecords() {
        return totalRecords;
    }

    public void setTotalRecords(Long totalRecords) {
        this.totalRecords = totalRecords;
    }

    public List<GtPmHistoryGroupByDataNotForDateDTO> getGtPmHistoryDataSource() {
        return gtPmHistoryDataSource;
    }

    public void setGtPmHistoryDataSource(List<GtPmHistoryGroupByDataNotForDateDTO> gtPmHistoryDataSource) {
        this.gtPmHistoryDataSource = gtPmHistoryDataSource;
    }
}
