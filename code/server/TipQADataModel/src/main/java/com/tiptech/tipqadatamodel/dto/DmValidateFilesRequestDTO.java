// LINT_TAG 9E659E77F61489199D239CA2C726FD05B4183568A23955B179DF6E5703CFC060
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class DmValidateFilesRequestDTO extends BaseRequestDTO {
    private List<String> attachedDocuments;
    private String typeCode;

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public List<String> getAttachedDocuments() {
        return attachedDocuments;
    }

    public void setAttachedDocuments(List<String> attachedDocuments) {
        this.attachedDocuments = attachedDocuments;
    }

}
