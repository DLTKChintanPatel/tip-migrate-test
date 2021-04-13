// LINT_TAG 6F6B67E122EEA9FD729E546D996F89385AB084FD08D29791031B547BAC0F7E25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;

import java.util.List;

/**
 *
 * @author rs
 */
public class DmCreateRequestDTO extends BaseRequestDTO {
    private String dmType;
    private String docRev;
    private String documentRevision;
    private List<DmCreateAttachmentWithoutContentDTO> uploadedAttachmentList;
    private DmDocument dmDocument;

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDocumentRevision() {
        return documentRevision;
    }

    public void setDocumentRevision(String documentRevision) {
        this.documentRevision = documentRevision;
    }
    

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
    }

    public List<DmCreateAttachmentWithoutContentDTO> getUploadedAttachmentList() {
        return uploadedAttachmentList;
    }

    public void setUploadedAttachmentList(List<DmCreateAttachmentWithoutContentDTO> uploadedAttachmentList) {
        this.uploadedAttachmentList = uploadedAttachmentList;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }

}
