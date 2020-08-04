// LINT_TAG DDA094F5F9CFC0BC4BC5DA7979071AAD52F36C852457DA0DE43706D0F3E557BC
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
