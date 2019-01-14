// LINT_TAG DF11F0EE8D79DA66AB68F48919762B0E4FD7F593B50BCB4E60F7D98A9F221CA4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class ChProductComplaintListDTO extends ChBaseDTO {
    
    private List<ChProductDTO> product;
    private List<ChComplaintDTO> complaint;

    public List<ChProductDTO> getProduct() {
        return product;
    }

    public void setProduct(List<ChProductDTO> product) {
        this.product = product;
    }

    public List<ChComplaintDTO> getComplaint() {
        return complaint;
    }

    public void setComplaint(List<ChComplaintDTO> complaint) {
        this.complaint = complaint;
    }
  
}
