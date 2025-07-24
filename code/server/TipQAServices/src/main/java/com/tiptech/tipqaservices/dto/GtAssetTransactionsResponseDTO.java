// LINT_TAG 943385917702909A983C3A356EE7114A3A6D31819C66056A4DCF0335DB256C6E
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
    private long totalCount;

    public GtAssetTransactionsResponseDTO() {
    }

    public List<GtTransRecordDTO> getRecords() {
        return records;
    }

    public void setRecords(List<GtTransRecordDTO> records) {
        this.records = records;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }

}
