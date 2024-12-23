// LINT_TAG ABF649B1851AA49E6E6C04AC7218D0BFF6BBF95AB3D06FB4F7B649BD93029996
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.math.BigDecimal;
import java.util.List;

public class OutboundRecordCreationNonTcmReqDTO extends BaseRequestDTO {
    private String workOrder; // shop data work order
    private Long stepOrder; // shop data operation step
    private String transactionTypeId; // if the data is integer on client side, then send it as a string
    private BigDecimal transactionQuantity;
    private String transactionType; // P = positive, N=Negative
    private List<OutboundRecordCreationNonTcmDTO> transactionMaterialList;
    private String hostMrpType;

    private String lineNumber;

    private String transactedBy;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getTransactionTypeId() {
        return transactionTypeId;
    }

    public void setTransactionTypeId(String transactionTypeId) {
        this.transactionTypeId = transactionTypeId;
    }

    public BigDecimal getTransactionQuantity() {
        return transactionQuantity;
    }

    public void setTransactionQuantity(BigDecimal transactionQuantity) {
        this.transactionQuantity = transactionQuantity;
    }

    public List<OutboundRecordCreationNonTcmDTO> getTransactionMaterialList() {
        return transactionMaterialList;
    }

    public void setTransactionMaterialList(List<OutboundRecordCreationNonTcmDTO> transactionMaterialList) {
        this.transactionMaterialList = transactionMaterialList;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getWorkOrder() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nWork Order (workOrder) : " + getWorkOrder();
            throw new IllegalArgumentException(message);
        }
        if (this.getStepOrder()== null && !EnumTypes.MRP_TYPE.DELTEK.getValue().equals(this.getHostMrpType())) {
            String message = "Request expects a value for the following : \nReceived the values :\nStep Order (stepOrder) : " + getStepOrder();
            throw new IllegalArgumentException(message);
        }
//        if (this.getTransactionTypeId()== null) {
//            String message = "Request expects a value for the following : \nReceived the values :\nTransaction Type Id (transactionTypeId) : " + getTransactionTypeId();
//            throw new IllegalArgumentException(message);
//        }
        result = true;

        return result;
    }

    public String getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(String lineNumber) {
        this.lineNumber = lineNumber;
    }
    public String getTransactedBy() { return transactedBy; }

    public void setTransactedBy(String transactedBy) { this.transactedBy = transactedBy; }
}
