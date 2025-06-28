// LINT_TAG 5ABE2A68A895A5982A5E9CA0B14E5A6CFDF2481D7BF7D659D8FCDA9EA681E033
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationDTO;
import java.util.List;

public class TCMWORelationsResponseDTO extends BaseDTO {
    
    List<TCMWORelationDTO> tcmWoRelationList;

    public List<TCMWORelationDTO> getTcmWoRelationList() {
        return tcmWoRelationList;
    }

    public void setTcmWoRelationList(List<TCMWORelationDTO> tcmWoRelationList) {
        this.tcmWoRelationList = tcmWoRelationList;
    }
}
