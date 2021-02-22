// LINT_TAG C6FC1323AE34A606B679B2E87F2C1F8BEC10FA7430FEB8272C3F50499D89B873
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;

import java.util.List;

public class TcMassApproveRequestDTO extends BaseRequestDTO {
    List<DeviceApprovalRequestDTO> deviceApprovalList;

    public List<DeviceApprovalRequestDTO> getDeviceApprovalList() {
        return deviceApprovalList;
    }

    public void setDeviceApprovalList(List<DeviceApprovalRequestDTO> deviceApprovalList) {
        this.deviceApprovalList = deviceApprovalList;
    }
}
