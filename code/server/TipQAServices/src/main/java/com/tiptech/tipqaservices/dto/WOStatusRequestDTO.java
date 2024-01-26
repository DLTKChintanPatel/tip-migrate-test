//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class WOStatusRequestDTO extends BaseDTO{
    
    private String businessUnit;
    private String masterBusinessUnit;
    private String orderNum;
    private String operation;
    private String stepOrder;
    private String subStepOrder;
    private List<String> serials;
    private String partNum;
    private Boolean repairOrderView;
    private boolean isSerialized;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }
    
    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(String stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(String subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public List<String> getSerials() {
        return serials;
    }

    public void setSerials(List<String> serials) {
        this.serials = serials;
    }

    public String getPartNum() {
        return partNum;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public Boolean getRepairOrderView() {
        return repairOrderView;
    }

    public void setRepairOrderView(Boolean repairOrderView) {
        this.repairOrderView = repairOrderView;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }
    
    
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (result) {
            /**
             * Login ID, Business Unit and order num cannot be null. They are
             * mandatory for WO status request. Login ID has already been
             * validated
             */
            if ((businessUnit == null) || (orderNum == null)) {
                StringBuffer message;
                message = new StringBuffer(500)
                        .append("Work Order status functionality expects a value for the following :")
                        .append("\nReceived the values :")
                        .append("\nBusiness Unit : ").append(businessUnit)
                        .append("\nWO Number : ").append(orderNum);
                throw new IllegalArgumentException(message.toString());

            }
            result = true;
        }
        return result;
    }

}
