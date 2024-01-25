// LINT_TAG 7D11E4B64FA2A9B4CA00DF4F66CEAA970BF414505F6180BDCF17DCA62F7FE48E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.OperationTimeLapseData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CreateOperationTimeLapseResponseDTO extends BaseDTO {
    private List<OperationTimeLapseData> timeLapseEventData;
    
    public List<OperationTimeLapseData> getTimeLapseEventData() {
        return timeLapseEventData;
    }

    public void setTimeLapseEventData(List<OperationTimeLapseData> timeLapseEventData) {
        this.timeLapseEventData = timeLapseEventData;
    }
}
