// LINT_TAG D98FB516E8670699F7CBAD5DE155E70B91F45EC896B38B9FA0AF86AC9CEB66C7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSkipLotTmpl;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class RiSkipLotTmplUpdateResponseDTO extends BaseDTO {
    private RiSkipLotTmpl riSkipLotTmplRecord;

    public RiSkipLotTmpl getRiSkipLotTmplRecord() {
        return riSkipLotTmplRecord;
    }

    public void setRiSkipLotTmplRecord(RiSkipLotTmpl riSkipLotTmplRecord) {
        this.riSkipLotTmplRecord = riSkipLotTmplRecord;
    }
}
