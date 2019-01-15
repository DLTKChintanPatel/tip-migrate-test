// LINT_TAG 3C77393073F36C7BB7B280E2D9BEDB6827D8E5D167062477C74CF2D2369880FA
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
