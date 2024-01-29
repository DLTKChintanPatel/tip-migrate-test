// LINT_TAG 6946C16650E7179142899EDD4D813890F95C82C1CF34D3015C5899332A8AB0D4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ApprGroupsOverviewResponseDTO extends BaseDTO {

    private List<ApprGroupsOverviewDTO> approvalGroupRelOverview;

    public ApprGroupsOverviewResponseDTO() {
    }

    public List<ApprGroupsOverviewDTO> getApprovalGroupRelOverview() {
        return approvalGroupRelOverview;
    }

    public void setApprovalGroupRelOverview(List<ApprGroupsOverviewDTO> approvalGroupRelOverview) {
        this.approvalGroupRelOverview = approvalGroupRelOverview;
    }

}
