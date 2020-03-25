// LINT_TAG 97A69FEC34F0AFC1869B707BE4526DD2D6610E48D83ABCF8F274643CD243C70B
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
    private String dmType;
    private String docRev;
    private String documentRevision;
    private List<DmCreateAttachmentWithoutContentDTO> uploadedAttachmentList;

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
}
