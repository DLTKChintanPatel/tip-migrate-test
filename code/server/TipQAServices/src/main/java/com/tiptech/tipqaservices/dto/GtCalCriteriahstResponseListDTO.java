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
 * @author CSD5596
 */
public class GtCalCriteriahstResponseListDTO extends BaseDTO{
    private List<GtCalCriteriahstResponseDTO> gtCalCriteriahst;

    /**
     * @return the gtCalCriteriahst
     */
    public List<GtCalCriteriahstResponseDTO> getGtCalCriteriahst() {
        return gtCalCriteriahst;
    }

    /**
     * @param gtCalCriteriahst the gtCalCriteriahst to set
     */
    public void setGtCalCriteriahst(List<GtCalCriteriahstResponseDTO> gtCalCriteriahst) {
        this.gtCalCriteriahst = gtCalCriteriahst;
    }
    
    
    
}
