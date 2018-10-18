// LINT_TAG B0F5E133C83A13F0E6606EC88363F9A6962318EA8458AD14BE99B1DB0555D5CE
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
