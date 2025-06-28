// LINT_TAG E9BE330B28F049A56BEB1F9FDA82AD023969BD72010165663177A0B0874D269D
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MaterialAllocationWorkOrderDTO {
    //G_WORK_ORDERS
    private long GWorkOrdersPk;
    private String workOrder;
    private String partNumber;
    private Long orderQty;
    private Date jobdate;
    private Date schCompleteDate;
    private String project;
    
    //G_ITEM_MASTER
    private String partDesc;
    private String traceBySerialNumber;

    @JsonProperty("isSerialized")
    private boolean isSerialized;
    
    public MaterialAllocationWorkOrderDTO(Object[] element) {
        int i = 0;
        this.GWorkOrdersPk = ((BigDecimal)element[i++]).longValue();
        this.workOrder = (String)element[i++];
        this.partNumber = (String)element[i++];
        this.orderQty = element[i] == null ? null : ((Number)element[i]).longValue();
        i++;
        this.jobdate = element[i] == null ? null : (Date)element[i];
        i++;
        this.partDesc = (String)element[i++];
        this.schCompleteDate = element[i] == null ? null : (Date)element[i];
        i++;
        this.traceBySerialNumber = (String)element[i++];
        this.project = (String) element[i];
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean isSerialized() {
        return isSerialized;
    }

    public void setSerialized(boolean serialized) {
        isSerialized = serialized;
    }
}
