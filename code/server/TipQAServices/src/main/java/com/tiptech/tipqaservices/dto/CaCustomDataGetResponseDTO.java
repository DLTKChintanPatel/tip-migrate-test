// LINT_TAG 28737A7091B89371C5A5B606F70B913F8F1326EADF8DA05FFF7E1C1615D39556
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaCustomDataGetResponseDTO extends BaseDTO{
    
    private List<CaCustomData> customElementsData;

    public List<CaCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CaCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
