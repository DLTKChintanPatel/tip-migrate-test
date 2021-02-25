// LINT_TAG D1E7A132CACB0E36F8AA9BB0615607D618AE478578E99E43EDFD99C8E43BDE4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;

import java.util.List;

public class TcMassApproveRequestDTO extends BaseRequestDTO {
    List<DeviceApprovalRequestDTO> deviceApprovalListToApprove;

    public List<DeviceApprovalRequestDTO> getDeviceApprovalListToApprove() {
        return deviceApprovalListToApprove;
    }

    public void setDeviceApprovalListToApprove(List<DeviceApprovalRequestDTO> deviceApprovalListToApprove) {
        this.deviceApprovalListToApprove = deviceApprovalListToApprove;
    }
}
