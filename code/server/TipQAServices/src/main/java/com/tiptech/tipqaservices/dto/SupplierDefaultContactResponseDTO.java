// LINT_TAG 6CECA66D39E04372D125D36434549254705F28C6DDA8D19E8EFC1269D9350AAA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierContactDTO;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SupplierDefaultContactResponseDTO extends BaseDTO {
    
    private List<SupplierContactDTO> contactList;
    
    public SupplierDefaultContactResponseDTO() {
        super();
        this.contactList = new ArrayList<>();
    }

    public List<SupplierContactDTO> getContactList() {
        return contactList;
    }

    public void setContactList(List<SupplierContactDTO> contactList) {
        this.contactList = contactList;
    }

    @Override
    public String toString() {
        return "SupplierDefaultContactResponseDTO{" + "contactList=" + contactList + '}';
    }
    
}
