// LINT_TAG 2AC60CA9B88D33C0F68DC5AA17C9D2E45EE132BBA623B150D0312F233A9CA048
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
