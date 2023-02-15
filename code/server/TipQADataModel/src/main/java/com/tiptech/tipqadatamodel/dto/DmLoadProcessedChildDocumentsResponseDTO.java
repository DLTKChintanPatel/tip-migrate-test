package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class DmLoadProcessedChildDocumentsResponseDTO extends BaseDTO {

    private List<DmDocument> childDocs;

    public DmLoadProcessedChildDocumentsResponseDTO() {

    }

    public List<DmDocument> getChildDocs() {
        return childDocs;
    }

    public void setChildDocs(List<DmDocument> childDocs) {
        this.childDocs = childDocs;
    }
}
