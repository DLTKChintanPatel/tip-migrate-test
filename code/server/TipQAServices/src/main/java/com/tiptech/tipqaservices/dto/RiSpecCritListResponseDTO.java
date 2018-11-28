// LINT_TAG 4E916D8FAAF78186BDBF58F32C7C68C330BF711D7A6B932286BF8A5EAF48122B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSpecCritListResponseDTO extends BaseDTO{
    private List<RiCriteria> riSpecCritList;

    public List<RiCriteria> getRiSpecCritList() {
        return riSpecCritList;
    }

    public void setRiSpecCritList(List<RiCriteria> riSpecCritList) {
        this.riSpecCritList = riSpecCritList;
    }
    
}
