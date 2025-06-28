// LINT_TAG 4E68C44317401A45A0EA905FF652F23159F19CBF88584A7F397F6CB037451CE3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

//import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;

import java.util.List;

/**
 *
 * @author rs
 */
public class SFEInstructionDTO {
    
    private long attachmentGrp;
    private String attachmentGrpBusinessUnit;
    private String memoText;
    private AttachmentResponseDTO attatchment;
    //private List<SnCustomData> customElementsData;
    private List<CustomElementDTO> customElementsData;
    private GUiCustomRecords customRecordDetail;
    private long snSpecInstructionsPk;
    private long specInstSn;
    private long specInstRev;
    public List<CustomElementDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

//    public List<SnCustomData> getCustomElementsData() {
//        return customElementsData;
//    }
//
//    public void setCustomElementsData(List<SnCustomData> customElementsData) {
//        this.customElementsData = customElementsData;
//    }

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

    public GUiCustomRecords getCustomRecordDetail() {
        return customRecordDetail;
    }

    public void setCustomRecordDetail(GUiCustomRecords customRecordDetail) {
        this.customRecordDetail = customRecordDetail;
    }

    public long getSnSpecInstructionsPk() {
        return snSpecInstructionsPk;
    }

    public void setSnSpecInstructionsPk(long snSpecInstructionsPk) {
        this.snSpecInstructionsPk = snSpecInstructionsPk;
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
}
