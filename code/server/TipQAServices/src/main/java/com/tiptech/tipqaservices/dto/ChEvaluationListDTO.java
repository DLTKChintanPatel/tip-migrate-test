// LINT_TAG 1DB0975D22479391D72934E4B60C119DE3742F2640C9055337DEF7C75AB3BB5F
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
