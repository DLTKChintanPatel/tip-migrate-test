// LINT_TAG B1858A667A08101BF396771E2A1EDE4296B7ACC43B0C2B664FB2906CC7830C22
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
        
    }
}
