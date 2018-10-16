// LINT_TAG BAED134453E07B02DBA9D260205632ED82BC767DA1FFA8E61EB8665F2647B1D0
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
