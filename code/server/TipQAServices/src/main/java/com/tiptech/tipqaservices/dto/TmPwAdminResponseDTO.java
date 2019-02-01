// LINT_TAG 5E18F12E8C17F7144582433CA244C39DEC20F0DBD5BE12DD119951469CF6551B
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
