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
public class GtProgramToLoginResponseListDTO extends BaseDTO{
    List<GtProgramToLoginResponseDTO> gtProgramToLoginList;

    public List<GtProgramToLoginResponseDTO> getGtProgramToLoginList() {
        return gtProgramToLoginList;
    }

    public void setGtProgramToLoginList(List<GtProgramToLoginResponseDTO> gtProgramToLoginList) {
        this.gtProgramToLoginList = gtProgramToLoginList;
    }
    
}
