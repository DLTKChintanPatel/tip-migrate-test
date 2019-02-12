// LINT_TAG A36138EF4253D810316238E7445629840BF90A89B12C27FD043916F1D6768E25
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
