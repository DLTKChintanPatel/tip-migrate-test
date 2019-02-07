// LINT_TAG 1FF8A5B5F492D48201355C80B723E3B533BF44AF230E927A9A90FF83DF9A1381
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCca;
import java.util.List;


public class ChCcaListDTO extends ChBaseDTO {
    
    private List<ChCca> causeCorrectiveActions;

    public List<ChCca> getCauseCorrectiveActions() {
        return causeCorrectiveActions;
    }

    public void setCauseCorrectiveActions(List<ChCca> causeCorrectiveActions) {
        this.causeCorrectiveActions = causeCorrectiveActions;
    }

    @Override
    public String toString() {
        return "ChCcaListDTO{" + "causeCorrectiveActions=" + causeCorrectiveActions + '}';
    }
    

}
