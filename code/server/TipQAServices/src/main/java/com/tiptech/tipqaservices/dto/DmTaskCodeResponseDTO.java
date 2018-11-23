/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class DmTaskCodeResponseDTO extends BaseDTO {
    
     private List<DmTaskCode> dmTaskCodeList;

    public DmTaskCodeResponseDTO() {
    }

    public List<DmTaskCode> getDmTaskCodeList() {
        return dmTaskCodeList;
    }

    public void setDmTaskCodeList(List<DmTaskCode> dmTaskCodeList) {
        this.dmTaskCodeList = dmTaskCodeList;
    }

    
}
