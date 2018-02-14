/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcCreatePreDispReportDTO {
    private String letter;
    private List<LabelValuePairDTO> letterContents;
    private String descriptionText1;
    private String descriptionText2;
    private List<String> attachmentNames1;
    private List<String> attachmentNames2;
    private List<String> traceableItems;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<LabelValuePairDTO> getLetterContents() {
        return letterContents;
    }

    public void setLetterContents(List<LabelValuePairDTO> letterContents) {
        this.letterContents = letterContents;
    }

    public List<String> getTraceableItems() {
        return traceableItems;
    }

    public void setTraceableItems(List<String> traceableItems) {
        this.traceableItems = traceableItems;
    }

    public String getDescriptionText1() {
        return descriptionText1;
    }

    public void setDescriptionText1(String descriptionText1) {
        this.descriptionText1 = descriptionText1;
    }

    public List<String> getAttachmentNames1() {
        return attachmentNames1;
    }

    public void setAttachmentNames1(List<String> attachmentNames1) {
        this.attachmentNames1 = attachmentNames1;
    }

    public String getDescriptionText2() {
        return descriptionText2;
    }

    public void setDescriptionText2(String descriptionText2) {
        this.descriptionText2 = descriptionText2;
    }

    public List<String> getAttachmentNames2() {
        return attachmentNames2;
    }

    public void setAttachmentNames2(List<String> attachmentNames2) {
        this.attachmentNames2 = attachmentNames2;
    }
    
    
}
