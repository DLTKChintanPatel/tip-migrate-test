// LINT_TAG 6B165A6E0856996CDBAC510D115573A12682F673BDAAE15A63EAC3569E41140F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaLetterDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaLetterListResponseDTO extends BaseDTO{
    List<CaLetterDTO> caLetterList;

    public List<CaLetterDTO> getCaLetterList() {
        return caLetterList;
    }

    public void setCaLetterList(List<CaLetterDTO> caLetterList) {
        this.caLetterList = caLetterList;
    }

    @Override
    public String toString() {
        return "CaLetterListResponseDTO{" + "caLetterList=" + caLetterList + '}';
    }

}
