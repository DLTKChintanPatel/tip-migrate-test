// LINT_TAG 8161138E4338A5D1AE791BCB082E99FAFFA78EF6DA093FC0ABC2594FBF418CCC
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
