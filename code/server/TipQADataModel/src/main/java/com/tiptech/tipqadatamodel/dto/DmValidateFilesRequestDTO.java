// LINT_TAG 8C369A1E34F3BBE4AC809970973CEE5D2C758E7F5D6F4BDF865F02A72975325C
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
