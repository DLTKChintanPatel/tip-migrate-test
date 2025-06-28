// LINT_TAG 38821E563EEBCF919D243AD2AB6A948FB3611DA22CF8EFA7BD08287C598378ED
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
