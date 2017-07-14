/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaListResponseDTO extends BaseDTO {
    
    List<CAListResultDTO> correctiveActionResponseDTO;
    
    public List<CAListResultDTO> getCAResponseDTO() {
        return correctiveActionResponseDTO;
    }

    public void setCAResponseDTO(List<CAListResultDTO> caResponseDTO) {
        this.correctiveActionResponseDTO = caResponseDTO;
    }
    
}
