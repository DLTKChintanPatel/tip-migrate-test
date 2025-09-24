// LINT_TAG D75D73A20CB9E79E200142B9CEFB7EE338406B9CBB8B8ADBD96660AC1A8A3C63
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class CmProcessingReportDTO {
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date cmExtension;
    private String owner;
    private String category;
    private String changeClassification;
    private String changePriority;
    private String cmWhoResp;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String changeDisposition;
    private List<MemoTextForReportDTO> changeDesc;
    private List<MemoTextForReportDTO> processingText;
    private List<MemoTextForReportDTO> reasonForChange;

    private List<CmEngChngReqRelDTO> cmProcessingEngChangeList;
    private List<DataSegmentForReportDTO> dataSegmentList;

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getCmExtension() {
        return cmExtension;
    }

    public void setCmExtension(Date cmExtension) {
        this.cmExtension = cmExtension;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public String getCmWhoResp() {
        return cmWhoResp;
    }

    public void setCmWhoResp(String cmWhoResp) {
        this.cmWhoResp = cmWhoResp;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getChangeDisposition() {
        return changeDisposition;
    }

    public void setChangeDisposition(String changeDisposition) {
        this.changeDisposition = changeDisposition;
    }

    public List<MemoTextForReportDTO> getChangeDesc() {
        return changeDesc;
    }

    public void setChangeDesc(List<MemoTextForReportDTO> changeDesc) {
        this.changeDesc = changeDesc;
    }

    public List<MemoTextForReportDTO> getProcessingText() {
        return processingText;
    }

    public void setProcessingText(List<MemoTextForReportDTO> processingText) {
        this.processingText = processingText;
    }

    public List<MemoTextForReportDTO> getReasonForChange() {
        return reasonForChange;
    }

    public void setReasonForChange(List<MemoTextForReportDTO> reasonForChange) {
        this.reasonForChange = reasonForChange;
    }

    public List<CmEngChngReqRelDTO> getCmProcessingEngChangeList() {
        return cmProcessingEngChangeList;
    }

    public void setCmProcessingEngChangeList(List<CmEngChngReqRelDTO> cmProcessingEngChangeList) {
        this.cmProcessingEngChangeList = cmProcessingEngChangeList;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
