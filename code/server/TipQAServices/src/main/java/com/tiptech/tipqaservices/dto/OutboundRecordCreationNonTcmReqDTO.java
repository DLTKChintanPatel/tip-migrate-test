// LINT_TAG BE14C9BADA09F3591F682D651CD27518C607E5D7BB47DEB2EEE58CA86C99C997
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.math.BigDecimal;
import java.util.List;

public class OutboundRecordCreationNonTcmReqDTO extends BaseRequestDTO {
    private String workOrder; // shop data work order
    private Long stepOrder; // shop data operation step
    private String transactionTypeId; // if the data is integer on client side, then send it as a string
    private BigDecimal transactionQuantity;
    private List<OutboundRecordCreationNonTcmDTO> transactionMaterialList;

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
     
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getWorkOrder() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nWork Order (workOrder) : " + getWorkOrder();
            throw new IllegalArgumentException(message);
        }
        if (this.getStepOrder()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nStep Order (stepOrder) : " + getStepOrder();
            throw new IllegalArgumentException(message);
        }
        if (this.getTransactionTypeId()== null) {
            String message = "Request expects a value for the following : \nReceived the values :\nTransaction Type Id (transactionTypeId) : " + getTransactionTypeId();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
