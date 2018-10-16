// LINT_TAG 26A274B72A64830BBD0F89F1760ABA4B9827A9D079E4F64102C2310C5E5506A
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
public class SecGrpToSprTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToSprTypeRelDTO> securityGrpToSprTypeRelList;

    public List<SecGrpToSprTypeRelDTO> getSecurityGrpToSprTypeRelList() {
        return securityGrpToSprTypeRelList;
    }

    public void setSecurityGrpToSprTypeRelList(List<SecGrpToSprTypeRelDTO> securityGrpToSprTypeRelList) {
        this.securityGrpToSprTypeRelList = securityGrpToSprTypeRelList;
    }
}
