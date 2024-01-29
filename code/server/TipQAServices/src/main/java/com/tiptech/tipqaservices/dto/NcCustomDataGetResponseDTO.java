// LINT_TAG DD1FB0FD01B8BCE300FB2F5C0514A698DA691750843CA15443F55D6EB0060B24
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class NcCustomDataGetResponseDTO extends BaseDTO{
    
    private List<NcCustomData> customElementsData;

    public List<NcCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<NcCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
