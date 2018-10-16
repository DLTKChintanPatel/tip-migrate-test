// LINT_TAG 220B7722F7818A7F80520E48BFEF774C15B5241334FD9E251793B8DBCDAB4E48
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class SecGrpToAmTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToAmTypeRelDTO> securityGrpToAmTypeRelList;

    public List<SecGrpToAmTypeRelDTO> getSecurityGrpToAmTypeRelList() {
        return securityGrpToAmTypeRelList;
    }

    public void setSecurityGrpToAmTypeRelList(List<SecGrpToAmTypeRelDTO> securityGrpToAmTypeRelList) {
        this.securityGrpToAmTypeRelList = securityGrpToAmTypeRelList;
    }
}
