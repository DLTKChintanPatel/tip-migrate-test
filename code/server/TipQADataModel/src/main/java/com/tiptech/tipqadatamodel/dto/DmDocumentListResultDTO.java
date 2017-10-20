/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author jmc
 */
public class DmDocumentListResultDTO {
    private List<DmDocumentResultDTO> resultList;
    private String message;

    public DmDocumentListResultDTO() {
    }

    public List<DmDocumentResultDTO> getResultList() {
        return resultList;
    }

    public void setResultList(List<DmDocumentResultDTO> resultList) {
        this.resultList = resultList;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    
    
}
