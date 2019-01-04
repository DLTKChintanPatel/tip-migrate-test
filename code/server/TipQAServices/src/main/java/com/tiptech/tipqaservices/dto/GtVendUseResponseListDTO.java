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
 * @author CSD5595
 */
public class GtVendUseResponseListDTO extends BaseDTO{
    
    private List<GtVendUseResponseDTO> gtVendUseList;

    public List<GtVendUseResponseDTO> getGtVendUseList() {
        return gtVendUseList;
    }

    public void setGtVendUseList(List<GtVendUseResponseDTO> gtVendUseList) {
        this.gtVendUseList = gtVendUseList;
    }
    
}
