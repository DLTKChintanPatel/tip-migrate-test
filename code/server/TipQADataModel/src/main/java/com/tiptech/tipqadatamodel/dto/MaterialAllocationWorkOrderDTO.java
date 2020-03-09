// LINT_TAG CCF4D7DE335F572828654DA8BA8A8902C3AA7B299C44C17BD65FF76559587127
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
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
    
    //G_ITEM_MASTER
    private String partDesc;
    private String traceBySerialNumber;
    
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
    }
}
