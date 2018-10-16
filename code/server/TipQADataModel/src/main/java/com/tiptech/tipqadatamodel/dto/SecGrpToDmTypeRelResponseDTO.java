// LINT_TAG DF4445E7AC93785FFD859AEFFE71841B6F3DBFFF845986ED8C33A0A3FCA3D2C3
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
