// LINT_TAG 73F49C708CDE26888711294FEE8BDEAE3BB61C0C03C992F62843B7316AB9C3AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Ryali
 */
public class GEscalationDocumentListResultDTO {
    private List<GEscalationDocumentResultDTO> resultList;
    private String message;

    public GEscalationDocumentListResultDTO() {
    }

    public List<GEscalationDocumentResultDTO> getResultList() {
        return resultList;
    }

    public void setResultList(List<GEscalationDocumentResultDTO> resultList) {
        this.resultList = resultList;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
}
