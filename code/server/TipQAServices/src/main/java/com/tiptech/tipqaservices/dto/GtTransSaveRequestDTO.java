// LINT_TAG 2A85A9CF8A1B013A22DBB619498D45C4FF88302C79AA1E192A36B73EBFE3BCC0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;

public class GtTransSaveRequestDTO extends BaseRequestDTO {
    GtTransRecordDTO gtTransRecordDTO;
    boolean inCommentsUpdated;
    boolean outCommentsUpdated;
    String inComments;
    String outComments;

    public GtTransRecordDTO getGtTransRecordDTO() {
        return gtTransRecordDTO;
    }

    public void setGtTransRecordDTO(GtTransRecordDTO gtTransRecordDTO) {
        this.gtTransRecordDTO = gtTransRecordDTO;
    }

    public boolean isInCommentsUpdated() {
        return inCommentsUpdated;
    }

    public void setInCommentsUpdated(boolean inCommentsUpdated) {
        this.inCommentsUpdated = inCommentsUpdated;
    }

    public boolean isOutCommentsUpdated() {
        return outCommentsUpdated;
    }

    public void setOutCommentsUpdated(boolean outCommentsUpdated) {
        this.outCommentsUpdated = outCommentsUpdated;
    }

    public String getInComments() {
        return inComments;
    }

    public void setInComments(String inComments) {
        this.inComments = inComments;
    }

    public String getOutComments() {
        return outComments;
    }

    public void setOutComments(String outComments) {
        this.outComments = outComments;
    }
}
