// LINT_TAG 861DB10BAD5BB3BC901C48EC5D279EEF678F3BBA6B9635DE1B9FBE08CC052556
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ChSerialProductDTO;
import java.util.List;


public class ChSerialProductListDTO {
    
    private List<ChSerialProductDTO> chSerialProductList;
    private String deleteLetter;

    public List<ChSerialProductDTO> getChSerialProductList() {
        return chSerialProductList;
    }

    public void setChSerialProductList(List<ChSerialProductDTO> chSerialProductList) {
        this.chSerialProductList = chSerialProductList;
    }

    public String getDeleteLetter() {
        return deleteLetter;
    }

    public void setDeleteLetter(String deleteLetter) {
        this.deleteLetter = deleteLetter;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getChSerialProductList() == null) {
            String message = "CH Serial Create List request expects a value for the following : \nReceived the values :\nSerial List : " + getChSerialProductList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
