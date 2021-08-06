package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqaservices.dto.GUiLayoutDTO;

import java.util.List;

public class BaseUiLayoutMigrationDTO {
    private GUiCustomRecords gUiCustomRecords;
    private List<GUiRecordsToElements> gUiRecordsToElementsList;
    private List<GUiLayoutDTO> gUiLayoutList;

    public GUiCustomRecords getgUiCustomRecords() {
        return gUiCustomRecords;
    }

    public void setgUiCustomRecords(GUiCustomRecords gUiCustomRecords) {
        this.gUiCustomRecords = gUiCustomRecords;
    }

    public List<GUiRecordsToElements> getgUiRecordsToElementsList() {
        return gUiRecordsToElementsList;
    }

    public void setgUiRecordsToElementsList(List<GUiRecordsToElements> gUiRecordsToElementsList) {
        this.gUiRecordsToElementsList = gUiRecordsToElementsList;
    }

    public List<GUiLayoutDTO> getgUiLayoutList() {
        return gUiLayoutList;
    }

    public void setgUiLayoutList(List<GUiLayoutDTO> gUiLayoutList) {
        this.gUiLayoutList = gUiLayoutList;
    }
}
