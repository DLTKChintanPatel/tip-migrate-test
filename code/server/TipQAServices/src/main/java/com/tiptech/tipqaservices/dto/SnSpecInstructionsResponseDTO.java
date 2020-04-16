// LINT_TAG D410031EECC782423394847684E4AE0FA43D2CF3CB1D0E117589E32A9438F0F5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnSpecInstructionsResponseDTO extends BaseDTO{
    private List<SnSpecInstructions> snSpecInstructionsList;
    private String snSpecTextHtml;
    private List<Long> attachmentGrpViewableList;
    private List<Long> attachmentGrpList;
    private List<CustomElementDTO> elements = new ArrayList<>();
    private GUiCustomRecords customRecordDetail;

    public List<SnSpecInstructions> getSnSpecInstructionsList() {
        return snSpecInstructionsList;
    }

    public void setSnSpecInstructionsList(List<SnSpecInstructions> snSpecInstructionsList) {
        this.snSpecInstructionsList = snSpecInstructionsList;
    }

    public String getSnSpecTextHtml() {
        return snSpecTextHtml;
    }

    public void setSnSpecTextHtml(String snSpecTextHtml) {
        this.snSpecTextHtml = snSpecTextHtml;
    }

    public List<Long> getAttachmentGrpViewableList() {
        return attachmentGrpViewableList;
    }

    public void setAttachmentGrpViewableList(List<Long> attachmentGrpViewableList) {
        this.attachmentGrpViewableList = attachmentGrpViewableList;
    }

    public List<Long> getAttachmentGrpList() {
        return attachmentGrpList;
    }

    public void setAttachmentGrpList(List<Long> attachmentGrpList) {
        this.attachmentGrpList = attachmentGrpList;
    }

    public List<CustomElementDTO> getElements() {
        return elements;
    }

    public void setElements(List<CustomElementDTO> elements) {
        this.elements = elements;
    }

    public void addElements(List<CustomElementDTO> elements) {
        this.elements.addAll(elements);
    }

    public GUiCustomRecords getCustomRecordDetail() {
        return customRecordDetail;
    }

    public void setCustomRecordDetail(GUiCustomRecords customRecordDetail) {
        this.customRecordDetail = customRecordDetail;
    }
}
