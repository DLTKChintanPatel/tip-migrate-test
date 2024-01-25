// LINT_TAG F461C5D5FF8FF55A3A1B33380F7531EB4BEEB1AB1EE4BCF55D5CEA231EFC4465
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RadioSelectTypeDTO extends DataSegmentTypeCommonDTO{
    private String radioSelectLabel;
    private List<RadioOptionsSubReportDTO> radioOptionList;

    public String getRadioSelectLabel() {
        return radioSelectLabel;
    }

    public void setRadioSelectLabel(String radioSelectLabel) {
        this.radioSelectLabel = radioSelectLabel;
    }

    public List<RadioOptionsSubReportDTO> getRadioOptionList() {
        return radioOptionList;
    }

    public void setRadioOptionList(List<RadioOptionsSubReportDTO> radioOptionList) {
        this.radioOptionList = radioOptionList;
    }
}
