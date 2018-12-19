// LINT_TAG D88757A708092C108645FCA0C93E9DCB3270625572F4EBCFE668CE76A578895F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import java.util.List;


public class ChProductComplaintListDTO extends ChBaseDTO {
    
    private List<ChProduct> products;
    private List<ChComplaint> complaints;

    public List<ChProduct> getProducts() {
        return products;
    }

    public void setProducts(List<ChProduct> products) {
        this.products = products;
    }

    public List<ChComplaint> getComplaints() {
        return complaints;
    }

    public void setComplaints(List<ChComplaint> complaints) {
        this.complaints = complaints;
    }
    
}
