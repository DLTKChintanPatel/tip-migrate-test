/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.ArrayList;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTemplateDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateLowerDTO;
import java.util.Set;

/**
 *
 * @author rs
 */
public class CaTaskPlanTemplateResponseDTO extends BaseDTO{

    CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpper;
    List<CaTaskPlanTemplateLowerDTO>CaTaskPlanTemplateLower;
    
    
    public CaTaskPlanTemplateUpperDTO getTaskPlanTemplateUpper(){
        return CaTaskPlanTemplateUpper;
    }
    
    public void setTaskPlanTemplateUpper(CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpper){
        this.CaTaskPlanTemplateUpper =CaTaskPlanTemplateUpper;
    }
    
    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateLower(){
        return CaTaskPlanTemplateLower;
    }
    
    public void setTaskPlanTemplateLower(List<CaTaskPlanTemplateLowerDTO> CaTaskPlanTemplateLower){
        this.CaTaskPlanTemplateLower = CaTaskPlanTemplateLower;
    }


    
}
