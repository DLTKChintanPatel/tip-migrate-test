// LINT_TAG 1BE4DF5789BBE2B7318CCD803E93A0503082112ABCFB16601859B12B987DA8B5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmPwadmin;


public class TmPwAdminResponseDTO extends BaseDTO{
    private TmPwadmin tmPwAdmin;
    
    public TmPwadmin getTmPwAdmin(){
        return tmPwAdmin;
    }
    
    public void setTmPwAdmin(TmPwadmin tmPwAdmin){
        this.tmPwAdmin = tmPwAdmin;
    }
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
