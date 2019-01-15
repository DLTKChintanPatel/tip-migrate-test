// LINT_TAG D3FAB461542FFB32FBA1763668AC9335C995CF50BC83826C903473AD078BCB4C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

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
