// LINT_TAG 96D852DF4FA480413FE2E2F0C3B7F2E1C481D5A1254BFF701465EC23748255DD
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
