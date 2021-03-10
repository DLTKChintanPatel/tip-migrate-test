// LINT_TAG 4A688B81C86B6AB32630767B3B639031ED3DA2738184BF0593674BB393B48074
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class CreateUpdatePlanApprovalRequestDTO extends BaseRequestDTO {
    private List<GPlanAppr> approvalList;
    private List<String> workOrderList;
    private Long planNumber;
    private Long planRevision;
    private String planApprovalStatus;
    private String workOrder;
    private List<GWorkOrders> updatedChildWorkOrders;
    
    public List<GPlanAppr> getApprovalList() {
        return approvalList;
    }

    public void setApprovalList(List<GPlanAppr> approvalList) {
        this.approvalList = approvalList;
    }

    public Long getPlanNumber() {
        return (planNumber != null ? planNumber : 0L);
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = (planNumber != null ? planNumber : 0L);
    }

    public Long getPlanRevision() {
        return (planRevision != null ? planRevision : 0L);
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = (planRevision != null ? planRevision : 0L);
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public List<String> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<String> workOrderList) {
        this.workOrderList = workOrderList;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public List<GWorkOrders> getUpdatedChildWorkOrders() {
        return updatedChildWorkOrders;
    }

    public void setUpdatedChildWorkOrders(List<GWorkOrders> updatedChildWorkOrders) {
        this.updatedChildWorkOrders = updatedChildWorkOrders;
    }
}
