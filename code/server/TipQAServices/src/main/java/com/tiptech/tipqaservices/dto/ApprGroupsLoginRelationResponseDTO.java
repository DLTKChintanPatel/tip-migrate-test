// LINT_TAG C327FCB273CB7C3DA304FB65BC2DCA92C8195A2F57285E223CF1A30BCBA6B716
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
    private List<String> invalidLoginIds;

    public ApprGroupsLoginRelationResponseDTO() {
    }

    public List<GApprGroupsToLoginRel> getRelations() {
        return relations;
    }

    public void setRelations(List<GApprGroupsToLoginRel> relations) {
        this.relations = relations;
    }

    public List<String> getInvalidLoginIds() {
        return invalidLoginIds;
    }

    public void setInvalidLoginIds(List<String> invalidLoginIds) {
        this.invalidLoginIds = invalidLoginIds;
    }

}
