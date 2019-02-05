// LINT_TAG 9943E7605BF81A0C86688D37D94C0FCBF691865A6F6DDD2DB189AC772AA1986E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;


public class RiPwadminResponseDTO extends BaseDTO{
    
    private RiPwadmin riPwadmin;

    public RiPwadmin getRiPwadmin() {
        return riPwadmin;
    }

    public void setRiPwadmin(RiPwadmin riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
