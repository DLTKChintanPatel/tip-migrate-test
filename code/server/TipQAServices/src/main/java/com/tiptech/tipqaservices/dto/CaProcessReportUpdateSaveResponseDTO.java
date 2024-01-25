// LINT_TAG 1B00AB782C88144AECCC86D40B3DA4DC052A3DFE53E2755184520062E377C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;

/**
 *
 * @author lgh
 */
public class CaProcessReportUpdateSaveResponseDTO extends BaseDTO {

    private CaProcessReportFullDTO caProcessReportRecord;

    public CaProcessReportFullDTO getCaProcessReportRecord() {
        return caProcessReportRecord;
    }

    public void setCaProcessReportRecord(CaProcessReportFullDTO caProcessReportRecord) {
        this.caProcessReportRecord = caProcessReportRecord;
    }
}
