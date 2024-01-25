// LINT_TAG 88DD34262165C9B2664D0313DACB49AB58ACC6F28B7B380DA9726C3970B5FDED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaweb.security.model;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.io.Serializable;
import java.util.Date;

public class JwtUser implements Serializable{
    
    private String loginId;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date expirationDate;

    public JwtUser() {
    }

    public JwtUser(String loginId, Date expirationDate) {
        this.loginId = loginId;
        this.expirationDate = expirationDate;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Date getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(Date expirationDate) {
        this.expirationDate = expirationDate;
    }
    
     public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null || this.getExpirationDate() == null) {
            String message = "Token request expects a value for the following : \nReceived the values :\nLogin Id : " + this.getLoginId()+
                    "\nToken Expiration Date : " + this.getExpirationDate();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
