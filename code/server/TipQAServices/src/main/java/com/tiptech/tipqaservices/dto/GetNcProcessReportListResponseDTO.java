// LINT_TAG 6CAE2F44A2CFC4040D4C37D8C9876B96292247E805662590CC264FA9A6719AD8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetNcProcessReportListResponseDTO extends BaseDTO{
    private List<NcProcessReport> processReportList;

    public List<NcProcessReport> getProcessReportList() {
        return processReportList;
    }

    public void setProcessReportList(List<NcProcessReport> processReportList) {
        this.processReportList = processReportList;
    }

}
