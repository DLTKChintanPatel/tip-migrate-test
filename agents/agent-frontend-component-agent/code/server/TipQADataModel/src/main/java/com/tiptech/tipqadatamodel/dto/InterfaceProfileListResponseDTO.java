// LINT_TAG F9D7538326F2CAE83F34B82C69B275F2E4517B27A28E947CC956920CF9DD7E84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class InterfaceProfileListResponseDTO extends BaseDTO {
    
    private List<InterfaceProfileToBuDTO> interfaceProfileToBuDTO;

    public List<InterfaceProfileToBuDTO> getInterfaceProfileToBuDTO() {
        return interfaceProfileToBuDTO;
    }

    public void setInterfaceProfileToBuDTO(List<InterfaceProfileToBuDTO> interfaceProfileToBuDTO) {
        this.interfaceProfileToBuDTO = interfaceProfileToBuDTO;
    }
    
}
