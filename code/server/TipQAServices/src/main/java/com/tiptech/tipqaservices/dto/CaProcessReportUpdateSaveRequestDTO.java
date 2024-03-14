// LINT_TAG C16188C7E780C1B7C9D1CB3151A1260D134CD3D3D320CF417C5295BAFA6FB991
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaProcessReportFullDTO;

/**
 *
 * @author lgh
 */
public class CaProcessReportUpdateSaveRequestDTO extends BaseRequestDTO {

    private CaProcessReportFullDTO caProcessReportRecord;
    private boolean isNew;

    public CaProcessReportFullDTO getCaProcessReportRecord() {
        return caProcessReportRecord;
    }

    public void setCaProcessReportRecord(CaProcessReportFullDTO caProcessReportRecord) {
        this.caProcessReportRecord = caProcessReportRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
