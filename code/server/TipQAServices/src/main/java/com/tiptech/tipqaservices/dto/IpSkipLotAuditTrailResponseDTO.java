// LINT_TAG A5D9E99EF99D0CD75DC672D0E70F423AA0F15DA6FC6D13F9D42173E76D1E3C99
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSkipLotAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class IpSkipLotAuditTrailResponseDTO extends BaseDTO {
    private List<IpSkipLotAudit> ipSkipLotAuditTrailList;

    public List<IpSkipLotAudit> getIpSkipLotAuditTrailList() {
        return ipSkipLotAuditTrailList;
    }

    public void setIpSkipLotAuditTrailList(List<IpSkipLotAudit> ipSkipLotAuditTrailList) {
        this.ipSkipLotAuditTrailList = ipSkipLotAuditTrailList;
    }
}