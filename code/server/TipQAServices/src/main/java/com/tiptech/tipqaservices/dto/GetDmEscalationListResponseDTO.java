// LINT_TAG DDB4F4A707E3B1501CA6F57256D2AE0D8A7110EA0A70358C42E1439A4A1609B7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetDmEscalationListResponseDTO extends BaseDTO {

    private List<DmDocument> dmDocumentList;

    public GetDmEscalationListResponseDTO() {
    }

    public List<DmDocument> getDmDocumentList() {
        return dmDocumentList;
    }

    public void setDmDocumentList(List<DmDocument> dmDocumentList) {
        this.dmDocumentList = dmDocumentList;
    }

}
