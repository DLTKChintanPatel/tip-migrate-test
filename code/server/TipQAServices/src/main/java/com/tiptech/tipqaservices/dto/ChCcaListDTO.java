// LINT_TAG 163BCA20E99C61E9AB5255D2CF1CD80E7B4FDC963978FEA99490FF68725F73DA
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

}
