// LINT_TAG D7D4520A475FA7AE81DC9B0A9F291C572A61D0D69E50EC27C48F6F8474D17801
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GDllCodes;
import java.util.List;

/**
 *
 * @author mwi
 */
public class PopupSetupResponseDTO extends BaseDTO{
    private List<GDllForms> gDllForms;
    private List<GDllCodeTypesDTO> gDllCodeTypes;
    private List<GDllCodes> gDllCodes;
    

    public List<GDllForms> getgDllForms() {
        return gDllForms;
    }

    public void setgDllForms(List<GDllForms> gDllForms) {
        this.gDllForms = gDllForms;
    }

    public List<GDllCodeTypesDTO> getgDllCodeTypes() {
        return gDllCodeTypes;
    }

    public void setgDllCodeTypes(List<GDllCodeTypesDTO> gDllCodeTypes) {
        this.gDllCodeTypes = gDllCodeTypes;
    }

    public List<GDllCodes> getgDllCodes() {
        return gDllCodes;
    }

    public void setgDllCodes(List<GDllCodes> gDllCodes) {
        this.gDllCodes = gDllCodes;
    }
    
}
