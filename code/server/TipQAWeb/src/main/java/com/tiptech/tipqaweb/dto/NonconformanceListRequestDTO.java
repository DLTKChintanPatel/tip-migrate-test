//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class NonconformanceListRequestDTO extends BaseDTO {
    
    private String atRework;
    private String businessUnit;
    private String masterBusinessUnit;
    private String orderNum;
    private String operation;
    private String stepOrder;
    private String subStepOrder;
    private String partNum;
    private Long ipsn;
    private List<String> serialsList;

    public String getAtRework() {
        return atRework;        
    }

    public void setAtRework(String atRework) {
        this.atRework = atRework;
    }
    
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

    public String getPartNum() {
        return partNum;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public List<String> getSerialsList() {
        return serialsList;
    }

    public void setSerialsList(List<String> serialsList) {
        this.serialsList = serialsList;
    }
    
    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (result) {
            /**
             * Login ID, Business Unit, order num, operation,
             * step order, sub step order, serials, lot quantity, and 
             * nc type, atRework cannot be null.
             * They are mandatory for NC request. 
             * Login ID has already been validated.
             */
            if ((getBusinessUnit() == null) || (orderNum == null) || (operation == null)
                    || (stepOrder == null) || (subStepOrder == null) //|| (serials == null)
                    ) {
                StringBuffer msg = new StringBuffer(500)
                        .append("NC List request expects a value for the following : ")
                        .append("\nReceived the values :")
                        .append("\nBusiness Unit : " + getBusinessUnit())
                        .append("\nWO Number : " + orderNum)
                        .append("\nOperation : " + operation)
                        .append("\nStep Order : " + stepOrder)
                        .append("\nSub-step order : " + subStepOrder);
                        //.append("\nSerials : " + ((serials != null) ? Arrays.toString(serials) : "null"))
                throw new IllegalArgumentException(msg.toString());
            }
            result = true;
        }
        return result;
    }
    
    
}
