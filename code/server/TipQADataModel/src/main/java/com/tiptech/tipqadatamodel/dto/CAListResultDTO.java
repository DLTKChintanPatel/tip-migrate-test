// LINT_TAG 4428C6B957887200DFA5D83FD1B8E1E7C8898F33A2D938652EE5465B90F889AC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CAListResultDTO extends Correct{
    
    private Boolean isCaViewOnly;
    private String assignedToName;
    private String authorName;
    private String supplierName;
    private String customerName;
    private String partOnHold;
    private List<CustomDataDTO> additionalFields;

    public Boolean getIsCaViewOnly() {
        return isCaViewOnly;
    }

    public void setIsCaViewOnly(Boolean isCaViewOnly) {
        this.isCaViewOnly = isCaViewOnly;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPartOnHold() {
        return partOnHold;
    }

    public void setPartOnHold(String partOnHold) {
        this.partOnHold = partOnHold;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }
     
}
