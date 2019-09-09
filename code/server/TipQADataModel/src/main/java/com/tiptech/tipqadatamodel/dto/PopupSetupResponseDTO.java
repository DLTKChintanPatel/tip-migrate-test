// LINT_TAG 26CE9579B2547592BBBFD93A1CFBB5F03A1BC2FBD6294482C1036D1BFB53B698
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
