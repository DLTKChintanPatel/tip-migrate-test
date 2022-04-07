// LINT_TAG 3CED972A656B321BFA5B017C70B265D75FBE5340030F07EC0BBF992B41B5FFFB
package com.tiptech.tipqadatamodel.dto;

public class SerialNumberByStepRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private Long minStepSn;

    public SerialNumberByStepRequestDTO() {
    }

    public SerialNumberByStepRequestDTO(String workOrder, Long minStepSn, String businessUnit) {
        this.workOrder = workOrder;
        this.minStepSn = minStepSn;
        this.setBusinessUnit(businessUnit);
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(Long minStepSn) {
        this.minStepSn = minStepSn;
    }
}
