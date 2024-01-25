// LINT_TAG 2C5AEC714D5BC32AA7CC35074DC1C578B6D73058F849F9D36AA51338C2C47A9D

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrPwadmin;

public class SrPwAdminResponseDTO extends BaseDTO{
    private SrPwadmin srPwadmin;
    
    public SrPwadmin getSrPwadmin(){
        return srPwadmin;
    }
    
    public void setSrPwadmin(SrPwadmin srPwadmin){
        this.srPwadmin = srPwadmin;
    }
    
    public String getMessage(){
        return message;  
    }
    
    public void setMessage(String message){
        this.message = message;
    }
}
