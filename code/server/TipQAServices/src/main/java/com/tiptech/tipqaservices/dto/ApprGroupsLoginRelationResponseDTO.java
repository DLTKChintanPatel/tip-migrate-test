// LINT_TAG 1765BBF18433D48CA2C0D4A79203F7CE4ADA97B9A4B99750FEDFC7CA83208B71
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
