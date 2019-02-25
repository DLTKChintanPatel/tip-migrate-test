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
public class DmCreateRequestDTO extends BaseRequestDTO {
    private List<DmCreateAttachmentDTO> attachmentList;
    private String dmType;
    private String docRev;
    private String documentRevision;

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

    public List<DmCreateAttachmentDTO> getAttachmentList() {
        return attachmentList;
    }

    public void setAttachmentList(List<DmCreateAttachmentDTO> attachmentList) {
        this.attachmentList = attachmentList;
    }
}
