// LINT_TAG 79E0ED340DBF6FE98D1D5E798498507F2956F12EF91D71C313FDE0EF8756D2B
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
