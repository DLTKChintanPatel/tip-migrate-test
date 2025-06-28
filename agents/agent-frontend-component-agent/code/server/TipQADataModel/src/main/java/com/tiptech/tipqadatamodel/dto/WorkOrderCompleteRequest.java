// LINT_TAG 57621882A83F1198B04A88A9D7546898333620EE890122CB06BF76B21D0F2511
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.lang.reflect.Field;
import static java.util.Objects.isNull;

public class WorkOrderCompleteRequest implements TipQADataModelIF {

    private String businessUnit;
    private String orderNum;

    public WorkOrderCompleteRequest() {
    }

    public WorkOrderCompleteRequest(String businessUnit, String orderNum) {
        this.businessUnit = businessUnit;
        this.orderNum = orderNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }
    
    @Override
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        for (Field field : this.getClass().getDeclaredFields()){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                if (!isNull(field.get(this))){
                    strBuilder.append(field.get(this).toString());
                } else {
                    strBuilder.append("null");
                }
                strBuilder.append("\n");
            } catch (IllegalArgumentException | IllegalAccessException e) {
                //do nothing since this method is only for logging
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }

    
}
