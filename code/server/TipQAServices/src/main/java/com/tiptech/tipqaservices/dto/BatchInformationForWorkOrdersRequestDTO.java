// LINT_TAG F6C1CB2681001B44091A4615DA97725D243AD031FF3FD8730B261AF0F635D96D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;

import java.util.List;

public class BatchInformationForWorkOrdersRequestDTO extends BaseRequestDTO {
    List<SFEWorkOrderDTO> workOrders;
    String showGroupOp;

    public List<SFEWorkOrderDTO> getWorkOrders() {
        return workOrders;
    }

    public void setWorkOrders(List<SFEWorkOrderDTO> workOrders) {
        this.workOrders = workOrders;
    }

    public String getShowGroupOp() {
        return showGroupOp;
    }

    public void setShowGroupOp(String showGroupOp) {
        this.showGroupOp = showGroupOp;
    }
}
