// LINT_TAG EF1B22E27335D145C36F1B17247B4FAC4169F548795A5B01CEF4A2CBA0237CAC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritListResponseDTO extends BaseDTO{
    private List<RiCommCrit> riCommCritList;

    public List<RiCommCrit> getRiCommCritList() {
        return riCommCritList;
    }

    public void setRiCommCritList(List<RiCommCrit> riCommCritList) {
        this.riCommCritList = riCommCritList;
    }


   
}
