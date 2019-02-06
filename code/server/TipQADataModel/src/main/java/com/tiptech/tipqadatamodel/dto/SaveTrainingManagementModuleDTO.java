// LINT_TAG 538185DF9A3877E20F8BAF0DB56A06780A656E139AB8DB1F3D4ADB45E83C0167
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPwadmin;

/**
 *
 * @author habib
 */
public class SaveTrainingManagementModuleDTO {
    private TmPwadmin tmPwAdmin;
    
    public TmPwadmin getTmPwAdmin(){
        return tmPwAdmin;
    }
    
    public void setTmPwAdmin(TmPwadmin tmPwAdmin){
        this.tmPwAdmin = tmPwAdmin;
    }
    
}
