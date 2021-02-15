// LINT_TAG 77E088EDB5128D13D74D67EFE6C7CC3C891280F36C1A69AF025A8B6E9ADCC77F
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiLabelReportDTO {
    private String riLabelOption;
    private List<RiResultIndividualLabelGenerateRequestDTO> labelList;

    public RiLabelReportDTO(){}

    public RiLabelReportDTO(String riLabelOption, List<RiResultIndividualLabelGenerateRequestDTO> labelList) {
        this.riLabelOption = riLabelOption;
        this.labelList = labelList;
    }

    public String getRiLabelOption() {
        return riLabelOption;
    }

    public void setRiLabelOption(String riLabelOption) {
        this.riLabelOption = riLabelOption;
    }

    public List<RiResultIndividualLabelGenerateRequestDTO> getLabelList() {
        return labelList;
    }

    public void setLabelList(List<RiResultIndividualLabelGenerateRequestDTO> labelList) {
        this.labelList = labelList;
    }
}
