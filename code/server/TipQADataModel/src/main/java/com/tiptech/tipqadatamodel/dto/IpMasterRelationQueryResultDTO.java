// LINT_TAG 44AF1D917841B5E6932B65179B7E838C210415D54770E989B078A6CBBFF70841
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpMaster;

import java.util.List;

public class IpMasterRelationQueryResultDTO extends BaseDTO {
    List<IpMaster> ipMasterList;

    public List<IpMaster> getIpMasterList() {
        return ipMasterList;
    }

    public void setIpMasterList(List<IpMaster> ipMasterList) {
        this.ipMasterList = ipMasterList;
    }
}
