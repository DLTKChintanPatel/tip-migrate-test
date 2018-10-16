// LINT_TAG FB362FA6024CDD3D0D47A8A54DC4F04A0FF5EDE1D1903173124835639F6A6D1A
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
