// LINT_TAG 73CEFE2343142545BC82BB620DE0C15AD504F2FF1CBEE6C2550BD10BD200BFC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormCorrectiveActionListResponseDTO extends BaseDTO {
    
    private List<Correct> correctiveActionList;

    public List<Correct> getCorrectiveActionList() {
        return correctiveActionList;
    }

    public void setCorrectiveActionList(List<Correct> correctiveActionList) {
        this.correctiveActionList = correctiveActionList;
    }
    
}
