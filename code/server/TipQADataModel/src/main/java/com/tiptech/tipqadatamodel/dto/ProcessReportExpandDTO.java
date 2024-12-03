// LINT_TAG EE17EC69FCD24CBE270398A3DD296A8E18E143102DC6E0065458EBC984EBB245
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class ProcessReportExpandDTO {

    private String letter;

    private List<LabelValuePairDTO> contents1;
    private List<LabelValuePairDTO> contents2;
    private List<LabelValuePairDTO> contents3;
    private List<LabelValuePairDTO> contents4;
    private List<LabelValuePairDTO> contents5;

    private String descriptionText1;
    private String descriptionText2;
    private String descriptionText3;
    private String descriptionText4;
    private String descriptionText5;

    private List<String> attachmentNames1;
    private List<String> attachmentNames2;
    private List<String> attachmentNames3;
    private List<String> attachmentNames4;
    private List<String> attachmentNames5;

    private List<CustomReportFieldDTO> custom1;
    private List<CustomReportFieldDTO> custom2;
    private List<CustomReportFieldDTO> custom3;
    private List<CustomReportFieldDTO> custom4;
    private List<CustomReportFieldDTO> custom5;

    private List<PopupReportDTO> popupList;
    private List<MemoTextForReportDTO> descText1;
    private List<MemoTextForReportDTO> descText2;
    private List<MemoTextForReportDTO> descText3;
    private List<MemoTextForReportDTO> descText4;
    private List<MemoTextForReportDTO> descText5;

    public ProcessReportExpandDTO() {
    }

    public ProcessReportExpandDTO(ProcessReportDTO dto) {
        this.letter = dto.getLetter();

        ProcessRepSectDTO sect = dto.getSectContent1();
        if (sect != null) {
            this.contents1 = sect.getContents();
            this.descriptionText1 = sect.getDescriptionText();
            this.attachmentNames1 = sect.getAttachmentNames();
            this.custom1 = sect.getCustomData();
            this.descText1 = sect.getDescText();
        }

        sect = dto.getSectContent2();
        if (sect != null) {
            this.contents2 = sect.getContents();
            this.descriptionText2 = sect.getDescriptionText();
            this.attachmentNames2 = sect.getAttachmentNames();
            this.custom2 = sect.getCustomData();
            this.descText2 = sect.getDescText();
        }

        sect = dto.getSectContent3();
        if (sect != null) {
            this.contents3 = sect.getContents();
            this.descriptionText3 = sect.getDescriptionText();
            this.attachmentNames3 = sect.getAttachmentNames();
            this.custom3 = sect.getCustomData();
            this.descText3 = sect.getDescText();
        }

        sect = dto.getSectContent4();
        if (sect != null) {
            this.contents4 = sect.getContents();
            this.descriptionText4 = sect.getDescriptionText();
            this.attachmentNames4 = sect.getAttachmentNames();
            this.custom4 = sect.getCustomData();
            this.descText4 = sect.getDescText();
        }

        sect = dto.getSectContent5();
        if (sect != null) {
            this.contents5 = sect.getContents();
            this.descriptionText5 = sect.getDescriptionText();
            this.attachmentNames5 = sect.getAttachmentNames();
            this.custom5 = sect.getCustomData();
            this.descText5 = sect.getDescText();
        }

        this.setPopupList(dto.getPopupList());
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<LabelValuePairDTO> getContents1() {
        return contents1;
    }

    public void setContents1(List<LabelValuePairDTO> contents1) {
        this.contents1 = contents1;
    }

    public List<LabelValuePairDTO> getContents2() {
        return contents2;
    }

    public void setContents2(List<LabelValuePairDTO> contents2) {
        this.contents2 = contents2;
    }

    public List<LabelValuePairDTO> getContents3() {
        return contents3;
    }

    public void setContents3(List<LabelValuePairDTO> contents3) {
        this.contents3 = contents3;
    }

    public List<LabelValuePairDTO> getContents4() {
        return contents4;
    }

    public void setContents4(List<LabelValuePairDTO> contents4) {
        this.contents4 = contents4;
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

    public List<CustomReportFieldDTO> getCustom1() {
        return custom1;
    }

    public void setCustom1(List<CustomReportFieldDTO> custom1) {
        this.custom1 = custom1;
    }

    public List<CustomReportFieldDTO> getCustom2() {
        return custom2;
    }

    public void setCustom2(List<CustomReportFieldDTO> custom2) {
        this.custom2 = custom2;
    }

    public List<CustomReportFieldDTO> getCustom3() {
        return custom3;
    }

    public void setCustom3(List<CustomReportFieldDTO> custom3) {
        this.custom3 = custom3;
    }

    public List<CustomReportFieldDTO> getCustom4() {
        return custom4;
    }

    public void setCustom4(List<CustomReportFieldDTO> custom4) {
        this.custom4 = custom4;
    }

    public List<LabelValuePairDTO> getContents5() {
        return contents5;
    }

    public void setContents5(List<LabelValuePairDTO> contents5) {
        this.contents5 = contents5;
    }

    public String getDescriptionText5() {
        return descriptionText5;
    }

    public void setDescriptionText5(String descriptionText5) {
        this.descriptionText5 = descriptionText5;
    }

    public List<String> getAttachmentNames5() {
        return attachmentNames5;
    }
    public List<PopupReportDTO> getPopupList() {
        return popupList;
    }

    public void setPopupList(List<PopupReportDTO> popupList) {
        this.popupList = popupList;
    }
    public void setAttachmentNames5(List<String> attachmentNames5) {
        this.attachmentNames5 = attachmentNames5;
    }

    public List<CustomReportFieldDTO> getCustom5() {
        return custom5;
    }

    public void setCustom5(List<CustomReportFieldDTO> custom5) {
        this.custom5 = custom5;
    }

    public List<MemoTextForReportDTO> getDescText1() {
        return descText1;
    }

    public void setDescText1(List<MemoTextForReportDTO> descText1) {
        this.descText1 = descText1;
    }

    public List<MemoTextForReportDTO> getDescText2() {
        return descText2;
    }

    public void setDescText2(List<MemoTextForReportDTO> descText2) {
        this.descText2 = descText2;
    }

    public List<MemoTextForReportDTO> getDescText3() {
        return descText3;
    }

    public void setDescText3(List<MemoTextForReportDTO> descText3) {
        this.descText3 = descText3;
    }

    public List<MemoTextForReportDTO> getDescText4() {
        return descText4;
    }

    public void setDescText4(List<MemoTextForReportDTO> descText4) {
        this.descText4 = descText4;
    }

    public List<MemoTextForReportDTO> getDescText5() {
        return descText5;
    }

    public void setDescText5(List<MemoTextForReportDTO> descText5) {
        this.descText5 = descText5;
    }
}
