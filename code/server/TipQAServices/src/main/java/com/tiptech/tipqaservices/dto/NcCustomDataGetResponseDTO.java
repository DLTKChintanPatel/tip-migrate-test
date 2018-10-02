// LINT_TAG F2FB219D8DF74FAE288AFA4CC55FF2B572046FBEE236FD6D0FD94299A752C488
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
