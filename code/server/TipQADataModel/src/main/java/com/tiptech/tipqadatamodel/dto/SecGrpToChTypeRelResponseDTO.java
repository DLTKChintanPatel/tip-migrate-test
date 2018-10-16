// LINT_TAG E2A35E142B8D7159F34318893996661D3E70F5D59F48409814877420330ADB8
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
public class SecGrpToChTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToChTypeRelDTO> securityGrpToChTypeRelList;

    public List<SecGrpToChTypeRelDTO> getSecurityGrpToChTypeRelList() {
        return securityGrpToChTypeRelList;
    }

    public void setSecurityGrpToChTypeRelList(List<SecGrpToChTypeRelDTO> securityGrpToChTypeRelList) {
        this.securityGrpToChTypeRelList = securityGrpToChTypeRelList;
    }
    
}
