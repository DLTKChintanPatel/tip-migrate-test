// LINT_TAG ECF0CDDE190977C9D57947D5FB0B5524AC7DFABA16FBEF13A745024B84EED38F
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
