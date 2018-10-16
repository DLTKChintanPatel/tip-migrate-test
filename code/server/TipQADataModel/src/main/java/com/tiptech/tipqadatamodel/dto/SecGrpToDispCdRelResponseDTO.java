// LINT_TAG 6DFB821B4EFCA30E6D3826F9CE765A342C27E4599AAB511F2838DF5E1745D849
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
