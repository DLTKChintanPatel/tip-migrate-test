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
    private List<MemoTextForReportDTO> description1Content;
    private List<MemoTextForReportDTO> description2Content;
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

    public List<MemoTextForReportDTO> getDescription1Content() {
        return description1Content;
    }

    public void setDescription1Content(List<MemoTextForReportDTO> description1Content) {
        this.description1Content = description1Content;
    }

    public List<MemoTextForReportDTO> getDescription2Content() {
        return description2Content;
    }

    public void setDescription2Content(List<MemoTextForReportDTO> description2Content) {
        this.description2Content = description2Content;
    }

    public List<String> getAttachmentNames1() {
        return attachmentNames1;
    }

    public void setAttachmentNames1(List<String> attachmentNames1) {
        this.attachmentNames1 = attachmentNames1;
    }

    public List<String> getAttachmentNames2() {
        return attachmentNames2;
    }

    public void setAttachmentNames2(List<String> attachmentNames2) {
        this.attachmentNames2 = attachmentNames2;
    }
    
    
}
