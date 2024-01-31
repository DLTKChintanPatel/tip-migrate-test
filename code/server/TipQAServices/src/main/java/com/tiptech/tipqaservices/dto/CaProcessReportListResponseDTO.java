// LINT_TAG D2A482B09EBFBBFFD6EBF28196CC6CD267B05BEE104EAEA0EAA4166AB539F9A3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaProcessReportListResponseDTO extends BaseDTO{
    List<CaProcessReportFullDTO> caProcessReportList;

    public List<CaProcessReportFullDTO> getCaProcessReportList() {
        return caProcessReportList;
    }

    public void setCaProcessReportList(List<CaProcessReportFullDTO> caProcessReportList) {
        this.caProcessReportList = caProcessReportList;
    }
    
}
