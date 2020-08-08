// LINT_TAG 2C7B9EF94FDF86A3C134F0139738817168CF44BF74D0C6EE4595EC185B473520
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
