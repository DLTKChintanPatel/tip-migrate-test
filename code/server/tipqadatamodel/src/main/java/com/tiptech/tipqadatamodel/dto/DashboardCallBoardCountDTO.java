// LINT_TAG E222A31D87802CDF43C262B6E91C42E056C35C8CB5906FA0AA3D3D72FB998079
package com.tiptech.tipqadatamodel.dto;

public class DashboardCallBoardCountDTO {
    private String approvalGroup;
    private String businessUnit;
    private Integer sfeInspectionCount;

    public DashboardCallBoardCountDTO() {
    }

    public DashboardCallBoardCountDTO(String approvalGroup, String businessUnit, Integer sfeInspectionCount) {
        this.approvalGroup = approvalGroup;
        this.businessUnit = businessUnit;
        this.sfeInspectionCount = sfeInspectionCount;
    }

    public DashboardCallBoardCountDTO(Object[] queryResponse) {
        int index = 0;
        this.businessUnit = (String) queryResponse[index++];
        this.approvalGroup = (String) queryResponse[index++];
        this.sfeInspectionCount = (Integer) queryResponse[index];
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        approvalGroup = approvalGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Integer getSfeInspectionCount() {
        return sfeInspectionCount;
    }

    public void setSfeInspectionCount(Integer sfeInspectionCount) {
        this.sfeInspectionCount = sfeInspectionCount;
    }

    @Override
    public String toString() {
        return "DashboardCallBoardCountDTO{" +
                "ApprovalGroup='" + approvalGroup + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", sfeInspectionCount=" + sfeInspectionCount +
                '}';
    }
}
