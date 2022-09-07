// LINT_TAG 52718F58BD657870E1B7EB9C9F259A6E38CD0C2B00116D026A60386EF279A30C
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
