// LINT_TAG DD6E1DB792ACE6BC5FBB27C766E3B062A63984BDA28D2BC02FAA3E7B25DD1E92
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
