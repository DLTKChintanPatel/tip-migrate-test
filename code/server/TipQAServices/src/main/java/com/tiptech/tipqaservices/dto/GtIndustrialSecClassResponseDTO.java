// LINT_TAG C5475261F3E44F7D28C7AB230552CDD28F4266FC44CCE087A8AA955F2D1A16C9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtIndustrialSecClassResponseDTO extends BaseDTO{
    
     private String industrialSecClass;
     private String industrialSecClassDesc;

    public String getIndustrialSecClass() {
        return industrialSecClass;
    }

    public void setIndustrialSecClass(String industrialSecClass) {
        this.industrialSecClass = industrialSecClass;
    }

    public String getIndustrialSecClassDesc() {
        return industrialSecClassDesc;
    }

    public void setIndustrialSecClassDesc(String industrialSecClassDesc) {
        this.industrialSecClassDesc = industrialSecClassDesc;
    }
     
     
    
}
