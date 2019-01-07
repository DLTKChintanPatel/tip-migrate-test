// LINT_TAG 3AB7815CB0A85F18B578D8FF05D95640C9399CE9AE90EECC9664213EEF222EB0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import java.util.List;


public class ChListDTO extends ChIdentification {
    
    private List<CustomDataDTO> additionalFields;
    private Boolean isChViewOnly;
    private String authorName;
    private String assignedToName;

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public Boolean getIsChViewOnly() {
        return isChViewOnly;
    }

    public void setIsChViewOnly(Boolean isChViewOnly) {
        this.isChViewOnly = isChViewOnly;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getAssignedToName() {
        return assignedToName;
    }

    public void setAssignedToName(String assignedToName) {
        this.assignedToName = assignedToName;
    }

}
