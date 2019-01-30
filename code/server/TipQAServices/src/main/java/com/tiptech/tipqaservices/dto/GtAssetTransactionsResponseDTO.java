// LINT_TAG 80C2B0DAE900AE6954710ABA78097F68D4F2C134BD978DF8A1B855CA7A054690
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtAssetTransactionsResponseDTO extends BaseDTO {

    private List<GtTransRecordDTO> records;

    public GtAssetTransactionsResponseDTO() {
    }

    public List<GtTransRecordDTO> getRecords() {
        return records;
    }

    public void setRecords(List<GtTransRecordDTO> records) {
        this.records = records;
    }

}
