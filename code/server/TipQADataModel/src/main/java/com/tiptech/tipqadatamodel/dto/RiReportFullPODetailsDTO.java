// LINT_TAG E0ADE79E73087451D6268EA8A71001EAB47F87968E229DFE3E3C9E451F21868B
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiReportFullPODetailsDTO {
    private List<MemoTextForReportDTO> headerNotesContent;
    private List<MemoTextForReportDTO> lineNotesContent;
    private List<ReceivingInspectionAttachmentReportDTO> attList;
    private List<ReceivingInspectionPurchasingDetailReportDTO> clauseList;

    public List<MemoTextForReportDTO> getHeaderNotesContent() {
        return headerNotesContent;
    }

    public void setHeaderNotesContent(List<MemoTextForReportDTO> headerNotesContent) {
        this.headerNotesContent = headerNotesContent;
    }

    public List<MemoTextForReportDTO> getLineNotesContent() {
        return lineNotesContent;
    }

    public void setLineNotesContent(List<MemoTextForReportDTO> lineNotesContent) {
        this.lineNotesContent = lineNotesContent;
    }

    public List<ReceivingInspectionPurchasingDetailReportDTO> getClauseList() {
        return clauseList;
    }

    public void setClauseList(List<ReceivingInspectionPurchasingDetailReportDTO> clauseList) {
        this.clauseList = clauseList;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getAttList() {
        return attList;
    }

    public void setAttList(List<ReceivingInspectionAttachmentReportDTO> attList) {
        this.attList = attList;
    }
}
