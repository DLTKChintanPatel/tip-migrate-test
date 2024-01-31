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
 * @author SriHarsha
 */
public class GtToolUseResponseListDTO extends BaseDTO {
    
    private List<GtToolUseResponseDTO> gtToolUseList;

    public List<GtToolUseResponseDTO> getGtToolUseList() {
        return gtToolUseList;
    }

    public void setGtToolUseList(List<GtToolUseResponseDTO> gtToolUseList) {
        this.gtToolUseList = gtToolUseList;
    }
    
}
