/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetReceiverTracebilityResponseDTO extends BaseDTO{
    private List<ReceiverTracebilityDTO> receiverTraceabilityList;

    public GetReceiverTracebilityResponseDTO() {
    }
    
    

    public List<ReceiverTracebilityDTO> getReceiverTraceabilityList() {
        return receiverTraceabilityList;
    }

    public void setReceiverTraceabilityList(List<ReceiverTracebilityDTO> receiverTraceabilityList) {
        this.receiverTraceabilityList = receiverTraceabilityList;
    }
    
}
