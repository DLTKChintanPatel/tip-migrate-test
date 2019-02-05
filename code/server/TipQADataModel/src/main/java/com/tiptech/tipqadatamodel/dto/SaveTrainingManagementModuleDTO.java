// LINT_TAG B9FEE09B1A04CDFCB587DFEDEB0B3B0A0BBF107B6985586DF30FB9A3E282AA55
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPwadmin;


public class SaveTrainingManagementModuleDTO {
    private TmPwadmin tmPwAdmin;
    
    public TmPwadmin getTmPwAdmin(){
        return tmPwAdmin;
    }
    
    public void setTmPwAdmin(TmPwadmin tmPwAdmin){
        this.tmPwAdmin = tmPwAdmin;
    }
    
}
