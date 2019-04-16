// LINT_TAG A1556794F616F3F5672C6E76FD4C341E0E4A78BE2DF562E311BEB9EDCF9DFE40
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiSkipLotTmplUpdateRequestDTO extends BaseRequestDTO {
    private RiSkipLotTmpl riSkipLotTmplRecord;
    private boolean isNew;

    public RiSkipLotTmpl getRiSkipLotTmplRecord() {
        return riSkipLotTmplRecord;
    }

    public void setRiSkipLotTmplRecord(RiSkipLotTmpl riSkipLotTmplRecord) {
        this.riSkipLotTmplRecord = riSkipLotTmplRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
