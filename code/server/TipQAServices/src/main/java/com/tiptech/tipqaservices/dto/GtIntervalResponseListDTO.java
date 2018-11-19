// LINT_TAG 78D0730627D54A587DCA4919043D76641F8A0D98AA0580D5FAB212AE9D4BA51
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
public class GtIntervalResponseListDTO extends BaseDTO {
    
    List<GtIntervalResponseDTO> gtIntervalList;

    public List<GtIntervalResponseDTO> getGtIntervalList() {
        return gtIntervalList;
    }

    public void setGtIntervalList(List<GtIntervalResponseDTO> gtIntervalList) {
        this.gtIntervalList = gtIntervalList;
    }
    
    
    
}
