// LINT_TAG DE27D6BE9407A359D61470EA394E8CFC13A7169682984A26181E000665A07A76
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class SiPwAdminResponseDTO extends BaseDTO{
    private RiPwadmin riPwAdmin;

    public RiPwadmin getRiPwAdmin() {
        return riPwAdmin;
    }

    public void setRiPwAdmin(RiPwadmin riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
    }

    @Override
    public String toString() {
        return "SiPwAdminResponseDTO{" + " riPwAdmin=" + riPwAdmin + '}';
    }
    
}
