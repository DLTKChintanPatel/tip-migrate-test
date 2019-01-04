// LINT_TAG 527A60E46ACD6182968C1C7589130853476480C8760C35A4FD0B7A5A267CAE0C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChTypeListResponseDTO extends BaseDTO {
    
    private List<ChType> chTypeList;

    public List<ChType> getChTypeList() {
        return chTypeList;
    }

    public void setChTypeList(List<ChType> chTypeList) {
        this.chTypeList = chTypeList;
    }
    
}
