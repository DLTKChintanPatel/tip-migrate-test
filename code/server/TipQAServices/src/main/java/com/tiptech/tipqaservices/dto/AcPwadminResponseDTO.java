// LINT_TAG 2EDCD56C1AB8E484B9EE58486747EA9A358B63A7F07BFFF0C091CEDA7000B675
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class AcPwadminResponseDTO extends BaseDTO{
    private AcPwadmin acPwadmin;

    public AcPwadminResponseDTO() {
    }

    public AcPwadmin getAcPwadmin() {
        return acPwadmin;
    }

    public void setAcPwadmin(AcPwadmin acPwadmin) {
        this.acPwadmin = acPwadmin;
    }

    @Override
    public String toString() {
        return "AcPwadminResponseDTO{" + "acPwadmin=" + acPwadmin + '}';
    }

    
}
