// LINT_TAG 1061922251BCBC5E1C33506568B7BA2609E11E305E871A8E150010C6A37F9E1
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class RiReportMemoTextAttListDTO {
    private List<MemoTextForReportDTO> memoTextContent;
    private List<ReceivingInspectionAttachmentReportDTO> attList;

    public List<MemoTextForReportDTO> getMemoTextContent() {
        return memoTextContent;
    }

    public void setMemoTextContent(List<MemoTextForReportDTO> memoTextContent) {
        this.memoTextContent = memoTextContent;
    }

    public List<ReceivingInspectionAttachmentReportDTO> getAttList() {
        return attList;
    }

    public void setAttList(List<ReceivingInspectionAttachmentReportDTO> attList) {
        this.attList = attList;
    }
}
