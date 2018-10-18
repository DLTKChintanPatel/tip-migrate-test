// LINT_TAG 8F76245400667A9D4402B2770F99E85B087B4460791113405F5D15C319EF4B17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class ApprGroupsListResponseDTO extends BaseDTO {

    private List<GApprGroups> groupList;

    public ApprGroupsListResponseDTO() {
    }

    public List<GApprGroups> getGroupList() {
        return groupList;
    }

    public void setGroupList(List<GApprGroups> groupList) {
        this.groupList = groupList;
    }

}
