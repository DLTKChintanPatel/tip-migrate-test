//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import static java.util.Objects.isNull;

public class SerialReworkRequestDTO extends BaseDTO {

    private List<String> serialNums;
    private String partNumber;
    private String operation;
    private String businessUnit;
    private Long stepOrder;
    private Long stepOrderSub;

    public List<String> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<String> serialNums) {
        this.serialNums = serialNums;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getOperation() == null || this.getPartNumber() == null || isNull(this.getStepOrder()) || isNull(this.getStepOrderSub())) {
            String message = "Serial Rework request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nOperation : " + getOperation()
                    + ":\nPart Number : " + getPartNumber()
                    + ":\nStep Order : " + getStepOrder()
                    + ":\nSub Step Order : " + getStepOrderSub();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
