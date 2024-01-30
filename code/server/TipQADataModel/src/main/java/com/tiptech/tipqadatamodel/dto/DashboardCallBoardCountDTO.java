// LINT_TAG 77A1FA278DDE3FA6D0DDBD3BB7E146A5712EA0E68CBF520EF57FA9B928E05093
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
        this.sfeInspectionCount = ((Number) queryResponse[index]).intValue();
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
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
