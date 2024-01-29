/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSerialCreateListDTO {

    private List<NcSerialCreateDTO> ncSerailCreateList;
    private String deleteLetter;

    public List<NcSerialCreateDTO> getNcSerailCreateList() {
        return ncSerailCreateList;
    }

    public void setNcSerailCreateList(List<NcSerialCreateDTO> ncSerailCreateList) {
        this.ncSerailCreateList = ncSerailCreateList;
    }

    public String getDeleteLetter() {
        return deleteLetter;
    }

    public void setDeleteLetter(String deleteLetter) {
        this.deleteLetter = deleteLetter;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getNcSerailCreateList() == null) {
            String message = "Nc Serial Create List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getNcSerailCreateList();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
