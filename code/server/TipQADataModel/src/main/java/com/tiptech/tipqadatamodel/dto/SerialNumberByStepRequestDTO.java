// LINT_TAG 90F18021AD05C6F05FE5CA4BF4CA55FB49A50B3F3A1A97905631B8876A65BB12
package com.tiptech.tipqadatamodel.dto;

public class SerialNumberByStepRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private Long minStepSn;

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
