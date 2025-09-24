// LINT_TAG F18E852A76A931A70CB3E8B8B09C228B3F5005D48579FE5D16D631F2950F8B10
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class CmClosureReportDTO {
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateRev;
    private long revision;
    private List<MemoTextForReportDTO> closCom;
    private String attachment;
    private String revisedBy;
    private String cmDocumentCompleted;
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

    public String getCmDocumentCompleted() {
        return cmDocumentCompleted;
    }

    public void setCmDocumentCompleted(String cmDocumentCompleted) {
        this.cmDocumentCompleted = cmDocumentCompleted;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }
}
