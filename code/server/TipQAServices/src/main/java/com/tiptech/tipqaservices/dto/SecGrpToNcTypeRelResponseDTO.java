// LINT_TAG EAE67B9461762B21B59ABF4EF476EDDF79F55688B1AD10B4134D28A7D85BC727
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
