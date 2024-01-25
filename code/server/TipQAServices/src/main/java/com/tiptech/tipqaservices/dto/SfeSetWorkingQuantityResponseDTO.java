// LINT_TAG 480A9B65383033C15CDC96E4E89498829F5F76EDFD4271444FF6F598DE0AE677
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SfeBatchRecordsDTO;

import java.util.List;

public class SfeSetWorkingQuantityResponseDTO extends BaseDTO {
    private List<SfeWorkOrderGroups> sfeWorkOrderGroupList;
    private List<SfeBatchRecordsDTO> sfeBatchRecordsList;

    public List<SfeWorkOrderGroups> getSfeWorkOrderGroupList() {
        return sfeWorkOrderGroupList;
    }

    public void setSfeWorkOrderGroupList(List<SfeWorkOrderGroups> sfeWorkOrderGroupList) {
        this.sfeWorkOrderGroupList = sfeWorkOrderGroupList;
    }

    public List<SfeBatchRecordsDTO> getSfeBatchRecordsList() {
        return sfeBatchRecordsList;
    }

    public void setSfeBatchRecordsList(List<SfeBatchRecordsDTO> sfeBatchRecordsList) {
        this.sfeBatchRecordsList = sfeBatchRecordsList;
    }
}
