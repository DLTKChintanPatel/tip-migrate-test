// LINT_TAG 463085541F0E4862F36AD994A0FBF17C9023A6942D7784E512F120D4B5A78F34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;


public class FmeProcessingReportDTO {
    private String owner;
    private String fmeWhoResp;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dueDate;
    private String scheduleStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date fmeExtension;
    private String category;
    private String processingText;
    private List<MemoTextForReportDTO> processingTextContent;

    private List<DataSegmentForReportDTO> dataSegmentList;

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getFmeWhoResp() {
        return fmeWhoResp;
    }

    public void setFmeWhoResp(String fmeWhoResp) {
        this.fmeWhoResp = fmeWhoResp;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getScheduleStatus() {
        return scheduleStatus;
    }

    public void setScheduleStatus(String scheduleStatus) {
        this.scheduleStatus = scheduleStatus;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Date getFmeExtension() {
        return fmeExtension;
    }

    public void setFmeExtension(Date fmeExtension) {
        this.fmeExtension = fmeExtension;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getProcessingText() {
        return processingText;
    }

    public void setProcessingText(String processingText) {
        this.processingText = processingText;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public List<MemoTextForReportDTO> getProcessingTextContent() {
        return processingTextContent;
    }

    public void setProcessingTextContent(List<MemoTextForReportDTO> processingTextContent) {
        this.processingTextContent = processingTextContent;
    }
}
