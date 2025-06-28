// LINT_TAG 9847CC64021DC768A4B2D058B0360BFFDCD01C2E9C3AEB3060404771A05D71AF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IMInventoryTransactionRecordDTO;

import java.util.List;

public class GetInventoryRecordListForTransactionResponseDTO extends BaseDTO {
    
    private List<IMInventoryTransactionRecordDTO> validInventoryList;
    private List<GetInventoryRecordForTransactionOutResponseDTO> invalidInventoryList;
    
    public GetInventoryRecordListForTransactionResponseDTO() {}

    public List<IMInventoryTransactionRecordDTO> getValidInventoryList() {
        return validInventoryList;
    }

    public void setValidInventoryList(List<IMInventoryTransactionRecordDTO> validInventoryList) {
        this.validInventoryList = validInventoryList;
    }

    public List<GetInventoryRecordForTransactionOutResponseDTO> getInvalidInventoryList() {
        return invalidInventoryList;
    }

    public void setInvalidInventoryList(List<GetInventoryRecordForTransactionOutResponseDTO> invalidInventoryList) {
        this.invalidInventoryList = invalidInventoryList;
    }
}
