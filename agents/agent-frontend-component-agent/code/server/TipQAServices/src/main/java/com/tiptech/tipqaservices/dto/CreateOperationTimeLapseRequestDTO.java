// LINT_TAG E8FF0F4849DE371DFCCFFF38C789B44467211076F9974CDCEF7F01471ED38871
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.OperationTimeLapseData;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class CreateOperationTimeLapseRequestDTO extends BaseRequestDTO {
    private List<OperationTimeLapseData> timeLapseEventData;
    
    public List<OperationTimeLapseData> getTimeLapseEventData() {
        return timeLapseEventData;
    }

    public void setTimeLapseEventData(List<OperationTimeLapseData> timeLapseEventData) {
        this.timeLapseEventData = timeLapseEventData;
    }
}
