// LINT_TAG B5636BE118B8B7B9A6381C2F78A8065F201CF4C585AC13B61325236747D4F854
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiPriorityUpdateResponseDTO extends BaseRequestDTO {
    private RiRecord riRecord;

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }
}
