// LINT_TAG DF79FE37A1CAD2C1DFB07C7EA72EF82781F7ABA6D51CC945C417F85007911C92
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author lgh
 */
public class ApqProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private ApqProcessReportFullDTO apqProcessReportRecord;
    private boolean isNew;

    public ApqProcessReportFullDTO getApqProcessReportRecord() {
        return apqProcessReportRecord;
    }

    public void setApqProcessReportRecord(ApqProcessReportFullDTO apqProcessReportRecord) {
        this.apqProcessReportRecord = apqProcessReportRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isNew() {
        return isNew;
    }

    public void setNew(boolean aNew) {
        isNew = aNew;
    }
}
