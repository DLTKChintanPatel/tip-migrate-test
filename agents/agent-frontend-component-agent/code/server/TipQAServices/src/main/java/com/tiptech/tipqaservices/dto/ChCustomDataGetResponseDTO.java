// LINT_TAG F1118064EF8A45FD09F8446427BF5205ABB1781BA70D7AAC993AFDBD1F0862D3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCustomData;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ChCustomDataGetResponseDTO extends BaseDTO {
    
    private List<ChCustomData> customElementsData;

    public List<ChCustomData> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<ChCustomData> customElementsData) {
        this.customElementsData = customElementsData;
    }

}
