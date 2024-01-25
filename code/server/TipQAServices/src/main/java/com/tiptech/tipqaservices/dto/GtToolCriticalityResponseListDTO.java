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
public class GtToolCriticalityResponseListDTO extends BaseDTO {
    
    private List<GtToolCriticalityResponseDTO> toolCriticalities;

    public List<GtToolCriticalityResponseDTO> getToolCriticalities() {
        return toolCriticalities;
    }

    public void setToolCriticalities(List<GtToolCriticalityResponseDTO> toolCriticalities) {
        this.toolCriticalities = toolCriticalities;
    }
    
}
