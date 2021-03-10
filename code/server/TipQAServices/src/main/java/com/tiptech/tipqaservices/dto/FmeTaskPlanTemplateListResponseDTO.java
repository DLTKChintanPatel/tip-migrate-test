// LINT_TAG E2C5B637AACAD4EE617FFEC437C76DDBCCE49FE74990E02585BC6F79DDF50348
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author Vinod
 */
public class FmeTaskPlanTemplateListResponseDTO extends BaseDTO {

    private List<FmeTaskPlanTemplateUpper> fmeTaskPlanTemplateUpper;

    public List<FmeTaskPlanTemplateUpper> getFmeTaskPlanTemplateUpper() {
        return fmeTaskPlanTemplateUpper;
    }

    public void setFmeTaskPlanTemplateUpper(List<FmeTaskPlanTemplateUpper> fmeTaskPlanTemplateUpper) {
        this.fmeTaskPlanTemplateUpper = fmeTaskPlanTemplateUpper;
    }

}
