// LINT_TAG 81E1B4FB1E2AD720388566CE57C725F86A997B65749FEFB4F8A89B0A1C6A5F98
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class RiResultSaveResponseDTO extends BaseDTO {

    private RiRecord riRecord;
    private RiFirstArticle riFirstArticle;

    public RiResultSaveResponseDTO() {
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public RiFirstArticle getRiFirstArticle() {
        return riFirstArticle;
    }

    public void setRiFirstArticle(RiFirstArticle riFirstArticle) {
        this.riFirstArticle = riFirstArticle;
    }

}
