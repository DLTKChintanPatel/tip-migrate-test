// LINT_TAG 88AADD46684337E19EE16B90E6ED08E62235CAC2723F07B44E0EADE5BA639620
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
