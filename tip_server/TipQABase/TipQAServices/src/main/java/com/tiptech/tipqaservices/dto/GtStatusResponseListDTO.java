/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author mob
 */
public class GtStatusResponseListDTO extends BaseDTO {
    
    private List<GtStatusResponseDTO> statuses;

    public List<GtStatusResponseDTO> getStatuses() {
        return statuses;
    }

    public void setStatuses(List<GtStatusResponseDTO> statuses) {
        this.statuses = statuses;
    }
    
}
