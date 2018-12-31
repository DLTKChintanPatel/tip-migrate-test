// LINT_TAG B42ECAB5296CEECC7291C48B88F626F7E340660609F1530B50CAFED7C12BD04B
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
