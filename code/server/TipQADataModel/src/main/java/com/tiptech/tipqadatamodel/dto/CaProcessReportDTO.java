/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;


public class CaProcessReportDTO {

    private String letter;
    private List<LabelValuePairDTO> letterContents1;
    private List<LabelValuePairDTO> letterContents2;	
    private List<LabelValuePairDTO> letterContents3;	
    private List<LabelValuePairDTO> letterContents4;

    private String descriptionText1;
    private String descriptionText2;
    private String descriptionText3;
    private String descriptionText4;

    private List<String> attachmentNames1;	
    private List<String> attachmentNames2;
    private List<String> attachmentNames3;
    private List<String> attachmentNames4;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<LabelValuePairDTO> getLetterContents1() {
        return letterContents1;
    }

    public void setLetterContents1(List<LabelValuePairDTO> letterContents1) {
        this.letterContents1 = letterContents1;
    }

    public List<LabelValuePairDTO> getLetterContents2() {
        return letterContents2;
    }

    public void setLetterContents2(List<LabelValuePairDTO> letterContents2) {
        this.letterContents2 = letterContents2;
    }

    public List<LabelValuePairDTO> getLetterContents3() {
        return letterContents3;
    }

    public void setLetterContents3(List<LabelValuePairDTO> letterContents3) {
        this.letterContents3 = letterContents3;
    }

    public List<LabelValuePairDTO> getLetterContents4() {
        return letterContents4;
    }

    public void setLetterContents4(List<LabelValuePairDTO> letterContents4) {
        this.letterContents4 = letterContents4;
    }

    public String getDescriptionText1() {
        return descriptionText1;
    }

    public void setDescriptionText1(String descriptionText1) {
        this.descriptionText1 = descriptionText1;
    }

    public String getDescriptionText2() {
        return descriptionText2;
    }

    public void setDescriptionText2(String descriptionText2) {
        this.descriptionText2 = descriptionText2;
    }

    public String getDescriptionText3() {
        return descriptionText3;
    }

    public void setDescriptionText3(String descriptionText3) {
        this.descriptionText3 = descriptionText3;
    }

    public String getDescriptionText4() {
        return descriptionText4;
    }

    public void setDescriptionText4(String descriptionText4) {
        this.descriptionText4 = descriptionText4;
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

    public List<String> getAttachmentNames3() {
        return attachmentNames3;
    }

    public void setAttachmentNames3(List<String> attachmentNames3) {
        this.attachmentNames3 = attachmentNames3;
    }

    public List<String> getAttachmentNames4() {
        return attachmentNames4;
    }

    public void setAttachmentNames4(List<String> attachmentNames4) {
        this.attachmentNames4 = attachmentNames4;
    }
    
    
}
