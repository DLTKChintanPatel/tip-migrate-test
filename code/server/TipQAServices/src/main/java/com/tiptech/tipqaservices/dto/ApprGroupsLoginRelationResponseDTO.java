// LINT_TAG 64E4511513163773036327BA410E16231BE380A2591569B4099225106C72C0D6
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
