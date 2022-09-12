// LINT_TAG E45B2F4AB072C4F622BE4752ACDF48285C8015153261512B773B35A91F460AC8
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiCriteriaMultiReqToolListRequestDTO extends BaseReportDTO {
    private List<RiCriteriaReqToolDTO> riCriteriaReqToolDTOList;

    public List<RiCriteriaReqToolDTO> getRiCriteriaReqToolDTOList() {
        return riCriteriaReqToolDTOList;
    }

    public void setRiCriteriaReqToolDTOList(List<RiCriteriaReqToolDTO> riCriteriaReqToolDTOList) {
        this.riCriteriaReqToolDTOList = riCriteriaReqToolDTOList;
    }
}
