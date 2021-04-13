// LINT_TAG F1530B69513C363AAF55415B308BBCC7B8E453180274EF17745F0574E6D66119
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DashboardActionCountDTO;
import com.tiptech.tipqadatamodel.dto.DashboardApprGrpCountDTO;

import java.util.List;

/**
 *
 * @author Paul
 */
public class DashboardCountResponseDTO extends BaseDTO {

    private List<DashboardActionCountDTO> dashboardAssignedToCountList;
    private List<DashboardApprGrpCountDTO> dashboardApprGroupCountList;

    public DashboardCountResponseDTO() {
        super();
    }

    public List<DashboardActionCountDTO> getDashboardAssignedToCountList() {
        return dashboardAssignedToCountList;
    }

    public void setDashboardAssignedToCountList(List<DashboardActionCountDTO> dashboardAssignedToCountList) {
        this.dashboardAssignedToCountList = dashboardAssignedToCountList;
    }

    public List<DashboardApprGrpCountDTO> getDashboardApprGroupCountList() {
        return dashboardApprGroupCountList;
    }

    public void setDashboardApprGroupCountList(List<DashboardApprGrpCountDTO> dashboardApprGroupCountList) {
        this.dashboardApprGroupCountList = dashboardApprGroupCountList;
    }
}
