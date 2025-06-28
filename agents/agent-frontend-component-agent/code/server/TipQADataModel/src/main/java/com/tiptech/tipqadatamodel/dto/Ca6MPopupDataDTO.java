// LINT_TAG 9048ADF0F7C7CB234610BF1B97715F3EE58910B0E29F65FD127D65B908A99989
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Ca6MPopup;
import java.util.List;

/**
 *
 * @author mwi
 */
public class Ca6MPopupDataDTO extends BaseDTO {
   private List<Ca6MPopupDTO> ca6MPopupCodes;
   private Ca6MPopup ca6MPopupData;

    public List<Ca6MPopupDTO> getCa6MPopupCodes() {
        return ca6MPopupCodes;
    }

    public void setCa6MPopupCodes(List<Ca6MPopupDTO> ca6MPopupCodes) {
        this.ca6MPopupCodes = ca6MPopupCodes;
    }    

    public Ca6MPopup getCa6MPopupData() {
        return ca6MPopupData;
    }

    public void setCa6MPopupData(Ca6MPopup ca6MPopupData) {
        this.ca6MPopupData = ca6MPopupData;
    }
}
