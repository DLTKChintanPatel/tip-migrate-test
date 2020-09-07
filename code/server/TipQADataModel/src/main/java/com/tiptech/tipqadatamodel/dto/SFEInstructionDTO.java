// LINT_TAG 15B74C906286FB1E5D7CFE5AE3A1A7CEED82C43C73C0D340DC5A35AC7D715BC7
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

}
