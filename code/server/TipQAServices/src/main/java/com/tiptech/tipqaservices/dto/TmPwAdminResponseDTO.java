// LINT_TAG 1683AFE25FDEB0024E0E07C1EB04BED61C5E7B34822AF2175FEF59FB0F584C63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class TmPwAdminResponseDTO extends BaseDTO{
    private TmPwadmin tmPwadmin;

    public TmPwadmin getTmPwadmin() {
        return tmPwadmin;
    }

    public void setTmPwadmin(TmPwadmin tmPwadmin) {
        this.tmPwadmin = tmPwadmin;
    }
    
    
}
