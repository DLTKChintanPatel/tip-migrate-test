// LINT_TAG 63CA5ECD5808C1ADE6A006969E09323C567EE28FB0D9BA9E2A179B62B650F647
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
