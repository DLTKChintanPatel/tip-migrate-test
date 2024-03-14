// LINT_TAG B4C79A4BFEE03876A719F21AF30D3B15E8D996C41528C9FA055AC47ADEA77DEC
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