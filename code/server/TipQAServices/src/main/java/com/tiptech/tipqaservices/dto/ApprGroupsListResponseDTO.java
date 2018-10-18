// LINT_TAG 23BCB737B998963067F31011DB9A2CE86674F374CE7D1F77FEA6FBC834315953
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
