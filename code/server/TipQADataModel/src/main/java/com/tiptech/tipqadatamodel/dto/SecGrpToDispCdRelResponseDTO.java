// LINT_TAG 8E68347CB720351016332BBEFD7D288A0AA44D6A72C3438AD91C973B2AE51C88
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
public class SecGrpToDispCdRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToDispCdRelDTO> securityGrpToDispCdRelList;

    public List<SecGrpToDispCdRelDTO> getSecurityGrpToDispCdRelList() {
        return securityGrpToDispCdRelList;
    }

    public void setSecurityGrpToDispCdRelList(List<SecGrpToDispCdRelDTO> securityGrpToDispCdRelList) {
        this.securityGrpToDispCdRelList = securityGrpToDispCdRelList;
    }
}
