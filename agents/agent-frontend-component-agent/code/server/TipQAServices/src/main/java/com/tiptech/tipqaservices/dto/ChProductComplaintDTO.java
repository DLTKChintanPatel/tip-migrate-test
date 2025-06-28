// LINT_TAG 9141CA24D70A78F85EA8DE140DD305AB79F5BC4107CE530F79ADDE01A0758D10
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ChProductDTO;

public class ChProductComplaintDTO {
    
    private ChProductDTO product;
    private ChComplaintDTO complaint;

    public ChProductDTO getProduct() {
        return product;
    }

    public void setProduct(ChProductDTO product) {
        this.product = product;
    }

    public ChComplaintDTO getComplaint() {
        return complaint;
    }

    public void setComplaint(ChComplaintDTO complaint) {
        this.complaint = complaint;
    }
    
}
