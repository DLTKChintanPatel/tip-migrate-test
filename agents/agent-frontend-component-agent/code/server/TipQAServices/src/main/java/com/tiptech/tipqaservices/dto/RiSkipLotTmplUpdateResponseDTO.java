// LINT_TAG 6F77E98D757818410858A038A41B477DBA55FE54FE7D49054CE1E9B5BA7F6C50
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
