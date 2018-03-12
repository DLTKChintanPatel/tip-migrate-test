package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Benjamin Holewinski<benh@tiptech.com>
 */
public class CountdownRequestDTO extends BaseDTO {
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getClass() == null) {
            String message = "Coundown Timer request expects a value for the following : \nReceived the values :\nClass : " + getClass();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
