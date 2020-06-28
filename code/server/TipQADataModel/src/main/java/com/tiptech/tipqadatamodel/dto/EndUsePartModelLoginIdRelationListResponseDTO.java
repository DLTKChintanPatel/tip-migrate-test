// LINT_TAG 1C8B009DBA8877E0361D606016CA4AE087D59AD44D868A2EB2136E8219BF6A9
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class EndUsePartModelLoginIdRelationListResponseDTO extends BaseDTO {
    List<EndUsePartModelLoginRelationDTO> relationList;

    public List<EndUsePartModelLoginRelationDTO> getRelationList() {
        return relationList;
    }

    public void setRelationList(List<EndUsePartModelLoginRelationDTO> relationList) {
        this.relationList = relationList;
    }

}
