// LINT_TAG 2F8F9C063456312BC261AF7FF23E2274112734FAC71A9B43893271928B6F2DE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class SelectSiRecordResponseDTO extends BaseDTO {

    private List<RiRecord> siRecordList;

    public SelectSiRecordResponseDTO() {
    }

    public List<RiRecord> getSiRecordList() {
        return siRecordList;
    }

    public void setSiRecordList(List<RiRecord> siRecordList) {
        this.siRecordList = siRecordList;
    }
}
