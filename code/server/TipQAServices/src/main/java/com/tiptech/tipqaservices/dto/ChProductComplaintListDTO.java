// LINT_TAG 3F56E1EC12C10E4BB4A178D12BCA6151FDE08618EF00C51EA622E2F0E5EDA986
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
