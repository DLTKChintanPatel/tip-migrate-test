/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SFEInstructionDTO {
    
    private long specInstSn;
    private long specInstRev;
    private long attachmentGrp;
    private String attachmentGrpBusinessUnit;
    private String memoText;
    private AttachmentResponseDTO attatchment;
    private List<CustomElementDTO> elements;

    public List<CustomElementDTO> getElements() {
        return elements;
    }

    public void setElements(List<CustomElementDTO> elements) {
        this.elements = elements;
    }
    
    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public long getSpecInstRev() {
        return specInstRev;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    public String getAttachmentGrpBusinessUnit() {
        return attachmentGrpBusinessUnit;
    }

    public void setAttachmentGrpBusinessUnit(String attachmentGrpBusinessUnit) {
        this.attachmentGrpBusinessUnit = attachmentGrpBusinessUnit;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public AttachmentResponseDTO getAttatchment() {
        return attatchment;
    }

    public void setAttatchment(AttachmentResponseDTO attatchment) {
        this.attatchment = attatchment;
    }

}
