// LINT_TAG 109535DE33C9F5FAA4A6D350B2E304CAAAAE739A95089B331C4DCCCBD751A370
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


public class FmeClosureReportDTO {
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private long revision;
    private String closCom;
    private String attachment;
    private String revisedBy;
    private String fmeDocumentCompleted;
    private List<DataSegmentForReportDTO> dataSegmentList;
    private List<MemoTextForReportDTO> closureCommentContent;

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

    public String getClosCom() {
        return closCom;
    }

    public void setClosCom(String closCom) {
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

    public String getFmeDocumentCompleted() {
        return fmeDocumentCompleted;
    }

    public void setFmeDocumentCompleted(String fmeDocumentCompleted) {
        this.fmeDocumentCompleted = fmeDocumentCompleted;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public List<MemoTextForReportDTO> getClosureCommentContent() {
        return closureCommentContent;
    }

    public void setClosureCommentContent(List<MemoTextForReportDTO> closureCommentContent) {
        this.closureCommentContent = closureCommentContent;
    }
}
