// LINT_TAG E0ADE79E73087451D6268EA8A71001EAB47F87968E229DFE3E3C9E451F21868B
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiReportFullPODetailsDTO {
    private String headerNotes;
    private String lineNotes;
    private List<ReceivingInspectionAttachmentReportDTO> attList;
    private List<ReceivingInspectionPurchasingDetailReportDTO> clauseList;

    public String getHeaderNotes() {
        return headerNotes;
    }

    public void setHeaderNotes(String headerNotes) {
        this.headerNotes = headerNotes;
    }

    public String getLineNotes() {
        return lineNotes;
    }

    public void setLineNotes(String lineNotes) {
        this.lineNotes = lineNotes;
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
