// LINT_TAG 8600A1E9B70C34934237B10CC865C427B2067BBF31C4192F71A5BD394229ECAD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GDllFormsResponseDTO extends BaseDTO{
    private List<GDllForms> gDllFormsList;

    public List<GDllForms> getgDllFormsList() {
        return gDllFormsList;
    }

    public void setgDllFormsList(List<GDllForms> gDllFormsList) {
        this.gDllFormsList = gDllFormsList;
    }
    
    
}
