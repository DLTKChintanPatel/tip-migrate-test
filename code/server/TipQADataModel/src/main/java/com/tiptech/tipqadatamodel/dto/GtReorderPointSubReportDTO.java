// LINT_TAG BEB395523D4E477E6FB0BC7B776D7C5D9F2258E13BB56C620D66AED8BC48A493
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtReorderPointSubReportDTO {
    private List<GtReorderPointReportDTO> reorderPointList;

    public GtReorderPointSubReportDTO() {

    }

    public GtReorderPointSubReportDTO(List<GtReorderPointReportDTO> reorderPointList) {
        this.reorderPointList = reorderPointList;
    }

    public List<GtReorderPointReportDTO> getReorderPointList() {
        return reorderPointList;
    }

    public void setReorderPointList(List<GtReorderPointReportDTO> reorderPointList) {
        this.reorderPointList = reorderPointList;
    }
}
