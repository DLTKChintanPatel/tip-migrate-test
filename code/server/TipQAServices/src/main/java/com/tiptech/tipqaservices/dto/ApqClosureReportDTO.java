// LINT_TAG 57401B101B188C4E603DB71C3B06AF18816BC711786C7BEFF8738E762983D165
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;


public class ApqClosureReportDTO {
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private long revision;
    private List<MemoTextForReportDTO> closCom;
    private String attachment;
    private String revisedBy;
    private String apqDocumentCompleted;
    private List<DataSegmentForReportDTO> dataSegmentList;

    public Date getDateRev() {
        return dateRev;
    }

    public void setDateRev(Date dateRev) {
        this.dateRev = dateRev;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public List<MemoTextForReportDTO> getClosCom() {
        return closCom;
    }

    public void setClosCom(List<MemoTextForReportDTO> closCom) {
        this.closCom = closCom;
    }

    public String getAttachment() {
        return attachment;
    }

    public void setAttachment(String attachment) {
        this.attachment = attachment;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getApqDocumentCompleted() {
        return apqDocumentCompleted;
    }

    public void setApqDocumentCompleted(String apqDocumentCompleted) {
        this.apqDocumentCompleted = apqDocumentCompleted;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
