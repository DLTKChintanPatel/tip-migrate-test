// LINT_TAG 9AC71175331D4733CE445E4E7CB0246B8FE283C9AFD1D260DD6A344EBF2ECACA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;


public class ChLetterListResponseDTO {
    
    private String chLetter;
    private BigDecimal quantity;
    private String complaintCode;
    private String complaintCodeDescription;
    
    public ChLetterListResponseDTO(Object[] element) {
        this.chLetter = (String)element[0];
        this.quantity = (BigDecimal)element[1];
        this.complaintCode = (String)element[2];
        this.complaintCodeDescription = (String)element[3];
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getComplaintCodeDescription() {
        return complaintCodeDescription;
    }

    public void setComplaintCodeDescription(String complaintCodeDescription) {
        this.complaintCodeDescription = complaintCodeDescription;
    }
    
}
