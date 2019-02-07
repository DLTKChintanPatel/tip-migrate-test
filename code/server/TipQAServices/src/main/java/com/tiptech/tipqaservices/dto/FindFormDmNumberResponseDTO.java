// LINT_TAG 6135B995629B8886F951FC934B4A461FFBFA5074CBD72206ADA8CCFD103532E8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormDmNumberRecordDTO;
import java.util.List;

public class FindFormDmNumberResponseDTO extends BaseDTO{
    List<FindFormDmNumberRecordDTO> dmDocumentList;

    public List<FindFormDmNumberRecordDTO> getDmDocumentList() {
        return dmDocumentList;
    }

    public void setDmDocumentList(List<FindFormDmNumberRecordDTO> dmDocumentList) {
        this.dmDocumentList = dmDocumentList;
    }
    
}
