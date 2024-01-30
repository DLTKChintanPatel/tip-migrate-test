// LINT_TAG E421FBB78AAD7072A22A30ACF3A8A6BD72BA5D253F44E082A0D99842F9735861
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import java.util.List;

public class SpcSetupListResponseDTO extends BaseDTO {
    
    private List<SpcSetupDTO> spcSetupList;

    public List<SpcSetupDTO> getSpcSetupList() {
        return spcSetupList;
    }

    public void setSpcSetupList(List<SpcSetupDTO> spcSetupList) {
        this.spcSetupList = spcSetupList;
    }
}
