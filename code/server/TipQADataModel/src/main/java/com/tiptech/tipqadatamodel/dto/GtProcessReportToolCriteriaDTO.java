// LINT_TAG A2FED16227C334A48C0C78CF666DD28BAA33D49A48516911898B8B5AC3F62B9C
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
