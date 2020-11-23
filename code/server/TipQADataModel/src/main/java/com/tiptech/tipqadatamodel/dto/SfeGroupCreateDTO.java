// LINT_TAG 6A9811526FF536A10510B3C8CDC92EC1881E190589101338EA27A96E539DEA55
package com.tiptech.tipqadatamodel.dto;

public class SfeGroupCreateDTO {
    private long minStepSn;
    private Long groupQuantity;
    private String serialNumber;
    private long gSerialAssignPk;

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public Long getGroupQuantity() {
        return groupQuantity;
    }

    public void setGroupQuantity(Long groupQuantity) {
        this.groupQuantity = groupQuantity;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public long getgSerialAssignPk() {
        return gSerialAssignPk;
    }

    public void setgSerialAssignPk(long gSerialAssignPk) {
        this.gSerialAssignPk = gSerialAssignPk;
    }

}
