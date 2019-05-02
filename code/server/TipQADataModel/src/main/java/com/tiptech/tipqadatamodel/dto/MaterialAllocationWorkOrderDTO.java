// LINT_TAG 664AE603C82D2D061DDE567F404D474DE788C3E48C48D9939DC7371969B54FEE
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
