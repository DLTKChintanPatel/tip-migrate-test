// LINT_TAG 4B174C87D0C18CBA9932857941471954CC076DA9D483AFB50E93EFF83EB92402
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;

import java.util.List;

public class TcMassApproveRequestDTO extends BaseRequestDTO {
    List<DeviceApprovalRequestDTO> deviceApprovalListToComplete;

    public List<DeviceApprovalRequestDTO> getDeviceApprovalListToComplete() {
        return deviceApprovalListToComplete;
    }

    public void setDeviceApprovalListToComplete(List<DeviceApprovalRequestDTO> deviceApprovalListToComplete) {
        this.deviceApprovalListToComplete = deviceApprovalListToComplete;
    }
}
