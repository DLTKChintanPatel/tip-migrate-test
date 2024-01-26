// LINT_TAG C8D79D4C4750097235DE5889DD28869B0A1B5F07663102B25D3530B774985AF0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcmLabelDTO;

import java.util.List;

public class TCMInventoryReportRequestDTO extends BaseRequestDTO {
    List<TcmLabelDTO> inventoryList;

    public List<TcmLabelDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<TcmLabelDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }

}
