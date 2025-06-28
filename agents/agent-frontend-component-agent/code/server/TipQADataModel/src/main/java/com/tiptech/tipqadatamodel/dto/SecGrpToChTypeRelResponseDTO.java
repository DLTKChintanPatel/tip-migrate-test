// LINT_TAG 90C5ACC7A719712285A92D35F5FC91A43D4EE4129C2A66DE3CB35C3A2C62BB77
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
