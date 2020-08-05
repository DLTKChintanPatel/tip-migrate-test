// LINT_TAG 38F2A590FBF15E0E05BA08DA73F51CCB982F812C39DEAA1356BB80E9E5A62A72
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
