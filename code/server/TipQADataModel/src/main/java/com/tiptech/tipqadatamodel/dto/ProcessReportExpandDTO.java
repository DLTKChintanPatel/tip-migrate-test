// LINT_TAG EE17EC69FCD24CBE270398A3DD296A8E18E143102DC6E0065458EBC984EBB245
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class ProcessReportExpandDTO {

    private String letter;

    private List<LabelValuePairDTO> contents1;
    private List<LabelValuePairDTO> contents2;
    private List<LabelValuePairDTO> contents3;
    private List<LabelValuePairDTO> contents4;

    private String descriptionText1;
    private String descriptionText2;
    private String descriptionText3;
    private String descriptionText4;

    private List<String> attachmentNames1;
    private List<String> attachmentNames2;
    private List<String> attachmentNames3;
    private List<String> attachmentNames4;

    private List<CustomReportFieldDTO> custom1;
    private List<CustomReportFieldDTO> custom2;
    private List<CustomReportFieldDTO> custom3;
    private List<CustomReportFieldDTO> custom4;

//    //5WhyPopUp
//    @JsonSerialize(using= UTCDateSerializer.class)
//    @JsonDeserialize(using= UTCDateDeserializer.class)
//    private Date dateRevised;
//    private long revision;
//    private String revisedBy;
//    private String whyText1;
//    private String whyText2;
//    private String whyText3;
//    private String whyText4;
//    private String whyText5;
//    private String rootCauseText;
//
//    private String popUpTitle;
//    private boolean showPopup;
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
        }

        sect = dto.getSectContent2();
        if (sect != null) {
            this.contents2 = sect.getContents();
            this.descriptionText2 = sect.getDescriptionText();
            this.attachmentNames2 = sect.getAttachmentNames();
            this.custom2 = sect.getCustomData();
        }

        sect = dto.getSectContent3();
        if (sect != null) {
            this.contents3 = sect.getContents();
            this.descriptionText3 = sect.getDescriptionText();
            this.attachmentNames3 = sect.getAttachmentNames();
            this.custom3 = sect.getCustomData();
        }

        sect = dto.getSectContent4();
        if (sect != null) {
            this.contents4 = sect.getContents();
            this.descriptionText4 = sect.getDescriptionText();
            this.attachmentNames4 = sect.getAttachmentNames();
            this.custom4 = sect.getCustomData();
        }

//        WhyPopUpDTO  whyPopUpDTO = dto.getWhyPopUpDTO();
//        if(whyPopUpDTO != null) {
//            this.revision = whyPopUpDTO.getRevision();
//            this.revisedBy = whyPopUpDTO.getWhoModified();
//            this.dateRevised = whyPopUpDTO.getDateModified();
//            this.whyText1 = whyPopUpDTO.getWhyText1();
//            this.whyText2 = whyPopUpDTO.getWhyText2();
//            this.whyText3 = whyPopUpDTO.getWhyText3();
//            this.whyText4 = whyPopUpDTO.getWhyText4();
//            this.whyText5 = whyPopUpDTO.getWhyText5();
//            this.rootCauseText = whyPopUpDTO.getRootCauseText();
//            this.popUpTitle = "title";
//            this.showPopup = true;
//        }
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

//    public Date getDateRevised() {
//        return dateRevised;
//    }
//
//    public void setDateRevised(Date dateRevised) {
//        this.dateRevised = dateRevised;
//    }
//
//    public String getRevisedBy() {
//        return revisedBy;
//    }
//
//    public void setRevisedBy(String revisedBy) {
//        this.revisedBy = revisedBy;
//    }
//
//    public long getRevision() {
//        return revision;
//    }
//
//    public void setRevision(long revision) {
//        this.revision = revision;
//    }
//
//    public String getWhyText1() {
//        return whyText1;
//    }
//
//    public void setWhyText1(String whyText1) {
//        this.whyText1 = whyText1;
//    }
//
//    public String getWhyText2() {
//        return whyText2;
//    }
//
//    public void setWhyText2(String whyText2) {
//        this.whyText2 = whyText2;
//    }
//
//    public String getWhyText3() {
//        return whyText3;
//    }
//
//    public void setWhyText3(String whyText3) {
//        this.whyText3 = whyText3;
//    }
//
//    public String getWhyText4() {
//        return whyText4;
//    }
//
//    public void setWhyText4(String whyText4) {
//        this.whyText4 = whyText4;
//    }
//
//    public String getWhyText5() {
//        return whyText5;
//    }
//
//    public void setWhyText5(String whyText5) {
//        this.whyText5 = whyText5;
//    }
//
//    public String getRootCauseText() {
//        return rootCauseText;
//    }
//
//    public void setRootCauseText(String rootCauseText) {
//        this.rootCauseText = rootCauseText;
//    }
//
//    public String getPopUpTitle() {
//        return popUpTitle;
//    }
//
//    public void setPopUpTitle(String popUpTitle) {
//        this.popUpTitle = popUpTitle;
//    }
//
//    public boolean isShowPopup() {
//        return showPopup;
//    }
//
//    public void setShowPopup(boolean showPopup) {
//        this.showPopup = showPopup;
//    }
}
