package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.lang.reflect.Field;

public class WorkOrderCompleteRequest implements TipQADataModelIF {

    private String businessUnit;
    private String orderNum;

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
        Field[] fields = this.getClass().getFields();
        if (fields != null && fields.length > 0) {
            try {
                for (Field field : fields) {
                    strBuilder.append(field.getName());
                    strBuilder.append(" : ");
                    strBuilder.append(field.get(this).toString());
                    strBuilder.append("\n");
                }
            } catch (IllegalArgumentException iae) {
                //do nothing since this method is only for logging
            } catch (IllegalAccessException ex) {
                //do nothing 
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }

    
}
