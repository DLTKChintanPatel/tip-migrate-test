// LINT_TAG 3F1C2D09A6C997A26DB193EF6FA916E5EAC4CB1A72A6D1FA9E27D116FFDF97A5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class RIPurchaseDetailResponseDTO extends BaseDTO {

    private List<RiClauseDTO> clauseList;
    private RiPoLineItem riPoLineItem;

    public RIPurchaseDetailResponseDTO() {
    }

    public List<RiClauseDTO> getClauseList() {
        return clauseList;
    }

    public void setClauseList(List<RiClauseDTO> clauseList) {
        this.clauseList = clauseList;
    }

    public RiPoLineItem getRiPoLineItem() {
        return riPoLineItem;
    }

    public void setRiPoLineItem(RiPoLineItem riPoLineItem) {
        this.riPoLineItem = riPoLineItem;
    }

}
