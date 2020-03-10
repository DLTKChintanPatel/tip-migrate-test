// LINT_TAG D0C4155F95429EE09A307D06C8E5F817D51C0EC3D5049484E0FAA53C769BA82E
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
