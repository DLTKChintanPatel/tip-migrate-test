// LINT_TAG D1541A609EC04B1B3FB4AA0D9DFE70F0115EDA30CCDE6EC6A663147530A50B0E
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
public class GtIndustrialSecClassResponseListDTO extends BaseDTO{
    
    List<GtIndustrialSecClassResponseDTO> gtIndustrialSecClassList;

    public List<GtIndustrialSecClassResponseDTO> getGtIndustrialSecClassList() {
        return gtIndustrialSecClassList;
    }

    public void setGtIndustrialSecClassList(List<GtIndustrialSecClassResponseDTO> gtIndustrialSecClassList) {
        this.gtIndustrialSecClassList = gtIndustrialSecClassList;
    }
    
    
    
}
