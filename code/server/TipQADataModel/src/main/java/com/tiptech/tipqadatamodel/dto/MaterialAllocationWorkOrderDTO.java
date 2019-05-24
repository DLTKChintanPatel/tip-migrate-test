// LINT_TAG C9B7468BC28612A5326E65B2119EF3E43C441510D2ADD505098CC69E2BDB337D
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
        
    }
}
