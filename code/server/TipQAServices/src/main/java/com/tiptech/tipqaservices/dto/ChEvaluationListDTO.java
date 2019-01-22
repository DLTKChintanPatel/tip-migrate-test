// LINT_TAG EEF13AC134F084B7A4BD604E9DD1DBB5D198B8562601128DAC2AC19586FD9FEC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class ChEvaluationListDTO extends ChBaseDTO {
    
    private List<ChEvaluationDTO> chEvaluation;

    public List<ChEvaluationDTO> getChEvaluation() {
        return chEvaluation;
    }

    public void setChEvaluation(List<ChEvaluationDTO> chEvaluation) {
        this.chEvaluation = chEvaluation;
    }

}
