// LINT_TAG DC189B70F34DDFECDCFBA807E9ACCB31E39894690210C31C445356320CA8C13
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
