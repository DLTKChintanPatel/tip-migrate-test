/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class WorkOrderNotesResponseDTO extends BaseDTO{
    private String text;
    private Long attachmentGrp;
    private Long notesMtsn;
    private Long workOrderRevision;
    
    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getNotesMtsn() {
        return notesMtsn;
    }

    public void setNotesMtsn(Long notesMtsn) {
        this.notesMtsn = notesMtsn;
    }

    public Long getWorkOrderRevision() {
        return workOrderRevision;
    }

    public void setWorkOrderRevision(Long workOrderRevision) {
        this.workOrderRevision = workOrderRevision;
    }
}
