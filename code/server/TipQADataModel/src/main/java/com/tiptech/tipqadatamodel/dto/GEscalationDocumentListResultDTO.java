// LINT_TAG FFEFE2304EC45AF8DF9786F4DC0EA2C78B221E034C4A079BE8F247FAA0A4F040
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
