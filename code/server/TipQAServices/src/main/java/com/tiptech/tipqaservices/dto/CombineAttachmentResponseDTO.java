package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CombineAttachmentResponseDTO extends BaseDTO {

    private List<Long> combinedAttachmentGrpList;

    public List<Long> getCombinedAttachmentGrpList() {
        return combinedAttachmentGrpList;
    }

    public void setCombinedAttachmentGrpList(List<Long> combinedAttachmentGrpList) {
        this.combinedAttachmentGrpList = combinedAttachmentGrpList;
    }
}
