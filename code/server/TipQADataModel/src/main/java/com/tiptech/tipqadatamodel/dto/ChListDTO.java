// LINT_TAG 2A3AA7FDCC60AA7F54C9C741E2F383C2C08E810B71A63B28E5C9E11CABE991F1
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
    private String partNumber;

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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

}
