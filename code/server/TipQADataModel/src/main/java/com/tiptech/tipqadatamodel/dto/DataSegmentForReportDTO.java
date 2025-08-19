// LINT_TAG 6C40A5DB2EC8899FB016C70D1E1CAA8335373BC65371D4ECE06217B536CC7A0
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DataSegmentForReportDTO extends LabelValuePairDTO {
    private boolean attachmentType;
    private List<String> attachmentNames;
    private List<MemoTextForReportDTO> memoTextContent;

    public DataSegmentForReportDTO(String fieldLabel, String fieldValue, boolean attachmentType) {
        super(fieldLabel, fieldValue);
        this.attachmentType = attachmentType;
    }

    public DataSegmentForReportDTO(String fieldLabel, String fieldValue) {
        super(fieldLabel, fieldValue);
        this.attachmentType = false;
    }

    public DataSegmentForReportDTO() {
    }

    public boolean isAttachmentType() {
        return attachmentType;
    }

    public void setAttachmentType(boolean attachmentType) {
        this.attachmentType = attachmentType;
    }

    public List<String> getAttachmentNames() {
        return attachmentNames;
    }

    public void setAttachmentNames(List<String> attachmentNames) {
        this.attachmentNames = attachmentNames;
    }

    public List<MemoTextForReportDTO> getMemoTextContent() {
        return memoTextContent;
    }

    public void setMemoTextContent(List<MemoTextForReportDTO> memoTextContent) {
        this.memoTextContent = memoTextContent;
    }
}
