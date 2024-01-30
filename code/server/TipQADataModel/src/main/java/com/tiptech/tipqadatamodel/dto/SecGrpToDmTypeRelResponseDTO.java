// LINT_TAG BE448A6C9720C9EA0A8DC2D76683F1954FA3F843364CAE4CA4C8340692011336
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
public class SecGrpToDmTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToDmTypeRelDTO> securityGrpToDmTypeRelList;

    public List<SecGrpToDmTypeRelDTO> getSecurityGrpToDmTypeRelList() {
        return securityGrpToDmTypeRelList;
    }

    public void setSecurityGrpToDmTypeRelList(List<SecGrpToDmTypeRelDTO> securityGrpToDmTypeRelList) {
        this.securityGrpToDmTypeRelList = securityGrpToDmTypeRelList;
    }
}
