// LINT_TAG 7261C7538700755760A677746F16BF82F3C6E390F03BF03BC1DE9592ABDEF1E9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import java.util.List;


public class RiCritReqToolsValidationResponseDTO extends BaseDTO{
    private List<RICriteriaRecordDTO> riCriteriaRecordList;
    private List<RiToolUsageDTO> riToolUsageList;
    private List<RiCritRequiredTools> riCritRequiredToolsList;

    public void setRiCriteriaRecordList(List<RICriteriaRecordDTO> riCriteriaRecordList) {
        this.riCriteriaRecordList = riCriteriaRecordList;
    }

    public void setRiToolUsageList(List<RiToolUsageDTO> riToolUsageList) {
        this.riToolUsageList = riToolUsageList;
    }

    public void setRiCritRequiredToolsList(List<RiCritRequiredTools> riCritRequiredToolsList) {
        this.riCritRequiredToolsList = riCritRequiredToolsList;
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecordList() {
        return riCriteriaRecordList;
    }

    public List<RiToolUsageDTO> getRiToolUsageList() {
        return riToolUsageList;
    }

    public List<RiCritRequiredTools> getRiCritRequiredToolsList() {
        return riCritRequiredToolsList;
    }
}
