// LINT_TAG EA4A01A6BF4EB271FDB49167089E47EC3A3EEBC95121033FD68E1B4345540451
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
