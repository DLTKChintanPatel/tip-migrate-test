// LINT_TAG C815F54723038D93EE69772A241C85A16163A72837C021020D910135A2FE4C0A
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
