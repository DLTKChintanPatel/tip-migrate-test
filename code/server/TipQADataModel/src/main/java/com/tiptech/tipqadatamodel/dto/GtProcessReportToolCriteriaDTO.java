// LINT_TAG 5E0FE9782BD23FE8F88F80D8681404FDB39968CDD9AC3833E39D99CCAD307686
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class GtProcessReportToolCriteriaDTO extends gtToolCriteriaDTO {
    List<gtToolCriteriaDTO> measureList;

    public List<gtToolCriteriaDTO> getMeasureList() {
        return measureList;
    }

    public void setMeasureList(List<gtToolCriteriaDTO> measureList) {
        this.measureList = measureList;
    }

    public void addMeasure(gtToolCriteriaDTO measure) {
        if(measureList == null) {
            measureList = new ArrayList<>();
        }
        measureList.add(measure);
    }
}
