/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaType;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaTypesResponseDTO extends BaseDTO {
    
    private List<CaType> caTypes;

    public List<CaType> getCaTypes() {
        return caTypes;
    }

    public void setCaTypes(List<CaType> caTypes) {
        this.caTypes = caTypes;
    }
    
    
    
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "CaTypesResponseDTO{" + "caTypes=" + caTypes + '}';
    }

    
}
