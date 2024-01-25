// LINT_TAG C733170E192DD73BDB76954FCDBAE62995229E4845340DB5AFB9D017C27F9000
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
public class SecGrpToCaTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToCaTypeRelDTO> securityGrpToCaTypeRelList;

    public List<SecGrpToCaTypeRelDTO> getSecurityGrpToCaTypeRelList() {
        return securityGrpToCaTypeRelList;
    }

    public void setSecurityGrpToCaTypeRelList(List<SecGrpToCaTypeRelDTO> securityGrpToCaTypeRelList) {
        this.securityGrpToCaTypeRelList = securityGrpToCaTypeRelList;
    }
    
}
