package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ApprGroupsLoginRelationResponseDTO extends BaseDTO {

    private List<GApprGroupsToLoginRel> relations;

    public ApprGroupsLoginRelationResponseDTO() {
    }

    public List<GApprGroupsToLoginRel> getRelations() {
        return relations;
    }

    public void setRelations(List<GApprGroupsToLoginRel> relations) {
        this.relations = relations;
    }

}
