// LINT_TAG C82088C3355CD46B318C7C7393ED0F6B6F4C49D7941050AD4DB4D05FAF68F861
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
public class GtCommCritResponseListDTO extends BaseDTO{
    
    List<GtCommCritResponseDTO> gtCommCritList;

    public List<GtCommCritResponseDTO> getGtCommCritList() {
        return gtCommCritList;
    }

    public void setGtCommCritList(List<GtCommCritResponseDTO> gtCommCritList) {
        this.gtCommCritList = gtCommCritList;
    }
    
    
    
}
