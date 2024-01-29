// LINT_TAG 2B76E7342AE52F0274F1AC8DDE7257F3D1375F3053F52B1AC1DFA78D622930F6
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
