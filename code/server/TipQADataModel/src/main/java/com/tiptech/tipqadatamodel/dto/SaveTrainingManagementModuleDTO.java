// LINT_TAG B5830AB095A01315DA50F68D15F51621BCDFE5F893A1989D186353D0D415C5AD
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
