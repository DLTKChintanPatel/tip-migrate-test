// LINT_TAG D5B93BB680A38D15CDD2B260FF4DD66FEAFE90CA76A089B05FD4712A9EB2EFA2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.dto.AcExportLicenseDetailDTO;
import java.util.List;


public class ExportLicenseUpdateRequestDTO {
    
    private AcExportLicense exportLicenseRecord;
    private List<AcExportLicenseDetailDTO> exportLicenseRelations;
    private String loginId;
    private boolean isNew;
    private boolean isDeleting;
    private boolean isCommentUpdating;
    private String commentText;

    public AcExportLicense getExportLicenseRecord() {
        return exportLicenseRecord;
    }

    public void setExportLicenseRecord(AcExportLicense exportLicenseRecord) {
        this.exportLicenseRecord = exportLicenseRecord;
    }

    public List<AcExportLicenseDetailDTO> getExportLicenseRelations() {
        return exportLicenseRelations;
    }

    public void setExportLicenseRelations(List<AcExportLicenseDetailDTO> exportLicenseRelations) {
        this.exportLicenseRelations = exportLicenseRelations;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public boolean isIsCommentUpdating() {
        return isCommentUpdating;
    }

    public void setIsCommentUpdating(boolean isCommentUpdating) {
        this.isCommentUpdating = isCommentUpdating;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

}
