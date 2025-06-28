// LINT_TAG 2DD2187F4A173A861FEFA3892DD29EC1FAB2FB6C0184A94B1765F3994A8959B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaStdLines;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaStdLinesResponseDTO extends BaseDTO{
    
    private List<CaStdLines> standardTexts;

    public List<CaStdLines> getStandardTexts() {
        return standardTexts;
    }

    public void setStandardTexts(List<CaStdLines> standardTexts) {
        this.standardTexts = standardTexts;
    }

    @Override
    public String toString() {
        return "CaStdLinesResponseDTO{" + "standardTexts=" + standardTexts + '}';
    }
    
    
}
