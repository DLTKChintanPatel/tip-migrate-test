// LINT_TAG C5B8767F672F29F2976DF4A7B3EFF2408E34F907557F1A06842D2871EE57DA5D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class SecGrpToNcTypeRelResponseDTO extends BaseDTO{
    
    private List<SecGrpToNcTypeRelDTO> securityGrpToNcTypeRelList;

    public List<SecGrpToNcTypeRelDTO> getSecurityGrpToNcTypeRelList() {
        return securityGrpToNcTypeRelList;
    }

    public void setSecurityGrpToNcTypeRelList(List<SecGrpToNcTypeRelDTO> securityGrpToNcTypeRelList) {
        this.securityGrpToNcTypeRelList = securityGrpToNcTypeRelList;
    }
    
}
