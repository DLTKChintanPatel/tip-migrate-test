// LINT_TAG 64E639AED15A7B37DDC0C3C2B2FAAF660F127BA85B378C7D9FF1611FF340B2A7
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtInventoryTrans;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.Date;
import java.util.List;

public class ConsumableTransactionOutRequestDTO extends BaseRequestDTO {
    private String gtType;
    private String stockRoom;
    private String loginId;
    private String location;
    private String project;
    private String contract;
    private String workOrder;
    private String comments;
    private Date dateTaken;
    private boolean continueCheckOut;
    private List<String> warningAccepted;
    private List<GtInventoryTrans> gtInventoryTransList;

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public Date getDateTaken() {
        return dateTaken;
    }

    public void setDateTaken(Date dateTaken) {
        this.dateTaken = dateTaken;
    }

    public boolean isContinueCheckOut() {
        return continueCheckOut;
    }

    public void setContinueCheckOut(boolean continueCheckOut) {
        this.continueCheckOut = continueCheckOut;
    }

    public List<String> getWarningAccepted() {
        return warningAccepted;
    }

    public void setWarningAccepted(List<String> warningAccepted) {
        this.warningAccepted = warningAccepted;
    }

    public List<GtInventoryTrans> getGtInventoryTransList() {
        return gtInventoryTransList;
    }

    public void setGtInventoryTransList(List<GtInventoryTrans> gtInventoryTransList) {
        this.gtInventoryTransList = gtInventoryTransList;
    }
}
