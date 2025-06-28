// LINT_TAG 95390CF7A9B861C6118475D253F3883FB30498C846C6577D997ED7C42E154651
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RiMassReassignResponseDTO extends BaseDTO {

    private List<RiRecord> riRecordList;

    public RiMassReassignResponseDTO() {
    }

    public List<RiRecord> getRiRecordList() {
        return riRecordList;
    }

    public void setRiRecordList(List<RiRecord> riRecordList) {
        this.riRecordList = riRecordList;
    }
}
