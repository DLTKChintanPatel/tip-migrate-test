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
public class CriteriaDetailReportDTO {
    private List<LabelValuePairDTO> criteriaDetail;
    private String descriptionText1;
    private String descriptionText2;
    private List<MemoTextForReportDTO> descriptionContent1;
    private List<MemoTextForReportDTO> descriptionContent2;
    private List<String> attachmentNames1;
    private List<String> attachmentNames2;

    public List<LabelValuePairDTO> getCriteriaDetail() {
        return criteriaDetail;
    }

    public void setCriteriaDetail(List<LabelValuePairDTO> criteriaDetail) {
        this.criteriaDetail = criteriaDetail;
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

    public List<MemoTextForReportDTO> getDescriptionContent1() {
        return descriptionContent1;
    }

    public void setDescriptionContent1(List<MemoTextForReportDTO> descriptionContent1) {
        this.descriptionContent1 = descriptionContent1;
    }

    public List<MemoTextForReportDTO> getDescriptionContent2() {
        return descriptionContent2;
    }

    public void setDescriptionContent2(List<MemoTextForReportDTO> descriptionContent2) {
        this.descriptionContent2 = descriptionContent2;
    }
}
