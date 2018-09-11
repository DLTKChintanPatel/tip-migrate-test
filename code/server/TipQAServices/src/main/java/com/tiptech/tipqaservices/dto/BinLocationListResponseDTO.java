// LINT_TAG 7898B04FA4D8494C2935EC045DA10A4A34393343AE6037D6E2526D66AC97DC95
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class BinLocationListResponseDTO extends BaseDTO{
    private List<GBinLocationCodes> binRecordList;

    public List<GBinLocationCodes> getBinRecordList() {
        return binRecordList;
    }

    public void setBinRecordList(List<GBinLocationCodes> binRecordList) {
        this.binRecordList = binRecordList;
    }
}
