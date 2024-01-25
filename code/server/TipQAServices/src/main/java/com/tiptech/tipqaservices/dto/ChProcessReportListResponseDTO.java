// LINT_TAG 5EC23BE1C14CE43E0CF5CCBE680C5433E73B92E5E820FD7462076D7776D4855E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;
import java.util.List;


public class ChProcessReportListResponseDTO extends BaseDTO{
    private List<ChProcessReportFullDTO> chProcessReportList;

    public void setChProcessReportList(List<ChProcessReportFullDTO> chProcessReportList) {
        this.chProcessReportList = chProcessReportList;
    }

    public List<ChProcessReportFullDTO> getChProcessReportList() {
        return chProcessReportList;
    }
}
