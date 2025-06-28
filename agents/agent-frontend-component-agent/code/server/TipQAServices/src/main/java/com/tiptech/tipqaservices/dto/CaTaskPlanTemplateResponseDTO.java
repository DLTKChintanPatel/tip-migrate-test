// LINT_TAG B03C368DE601960F1DBB0ACBB1662C839AAF95AB2EE7100DCBCB27B7F410503F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateUpperDTO;
import com.tiptech.tipqadatamodel.dto.CaTaskPlanTemplateLowerDTO;

/**
 *
 * @author rs
 */
public class CaTaskPlanTemplateResponseDTO{

    CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpper;
    List<CaTaskPlanTemplateLowerDTO> CaTaskPlanTemplateLower;
    
    
    public CaTaskPlanTemplateUpperDTO getTaskPlanTemplateUpper(){
        return CaTaskPlanTemplateUpper;
    }
    
    public void setTaskPlanTemplateUpper(CaTaskPlanTemplateUpperDTO CaTaskPlanTemplateUpper){
        this.CaTaskPlanTemplateUpper = CaTaskPlanTemplateUpper;
    }
    
    public List<CaTaskPlanTemplateLowerDTO> getTaskPlanTemplateLower(){
        return CaTaskPlanTemplateLower;
    }
    
    public void setTaskPlanTemplateLower(List<CaTaskPlanTemplateLowerDTO> CaTaskPlanTemplateLower){
        this.CaTaskPlanTemplateLower = CaTaskPlanTemplateLower;
    }

    @Override
    public String toString() {
        return "CaTaskPlanTemplateResponseDTO{" + "CaTaskPlanTemplateUpper=" + CaTaskPlanTemplateUpper + ", CaTaskPlanTemplateLower=" + CaTaskPlanTemplateLower + '}';
    }


    
}
