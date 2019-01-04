// LINT_TAG 5875F348676A5245830C0A164549615CF72896700420DC2CE708B5701E416040
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import java.util.List;


public class ChEvaluationListDTO extends ChBaseDTO {
    
    private List<ChEvaluation> evaluations;

    public List<ChEvaluation> getEvaluations() {
        return evaluations;
    }

    public void setEvaluations(List<ChEvaluation> evaluations) {
        this.evaluations = evaluations;
    }

}
