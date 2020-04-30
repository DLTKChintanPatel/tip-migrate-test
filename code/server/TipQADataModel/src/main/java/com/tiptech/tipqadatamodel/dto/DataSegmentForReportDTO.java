// LINT_TAG 393705F557AFB57F66C57CCEDCB33E41E78608130A534C69986EBAF20E693256
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class DataSegmentForReportDTO extends LabelValuePairDTO {
    private boolean attachmentType;
    private List<String> attachmentNames;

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
}
