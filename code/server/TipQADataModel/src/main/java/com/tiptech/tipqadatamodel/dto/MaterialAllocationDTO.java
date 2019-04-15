// LINT_TAG E8445ECBE7CBA7E34C0901E06AB9D3C266DFBD60858D56A76250DF14B355B0E7
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class MaterialAllocationDTO {
    //IM_MATERIAL_ALLOCATION
    private long imMaterialAllocationPk;
    private String workOrder;
    private String inventoryItemNumber;
    private String allocationStatus;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    
    //TCM_INVENTORY
    private String inventoryStatus;
    private String lotCode;
    private String container;
    private Date shelfLifeExpirationDate;
    private long remainingRoomMinutes;
    
    //G_WORK_ORDER
    private String partNumber;
    
    //G_ITEM_MASTER
    private String partDesc;
    
    //G_ITEM_MASTER_EXT
    private Long shelfLifeWarningDays;
    
    //TCM_TRANSACTION
    private String preReleaseNumber;
    private Date roomTemperatureExpirationDate;
    
    //Additional Fields
    private boolean showSelfLifeExpirationWarning;
    private long selfLifeExpirationHours;
    
    public MaterialAllocationDTO() {
        
    }
    
    public MaterialAllocationDTO(Object[] element) {
        int i = 0;
        this.imMaterialAllocationPk = ((Number)element[i++]).longValue();
        this.workOrder = (String)element[i++];
        this.inventoryItemNumber = (String)element[i++];
        this.allocationStatus = (String)element[i++];
        this.whoModified = (String)element[i++];
        this.dateModified = (Date)element[i++];
        this.businessUnit = (String)element[i++];
        this.inventoryStatus = (String)element[i++];
        this.lotCode = (String)element[i++];
        this.container = (String)element[i++];
        this.shelfLifeExpirationDate = (Date)element[i++];
        this.remainingRoomMinutes = ((Number)element[i++]).longValue();
        this.partNumber = (String)element[i++];
        this.partDesc = (String)element[i++];
        this.shelfLifeWarningDays = element[i] != null ? ((BigDecimal)element[i]).longValue() : null;
        i++;
        this.preReleaseNumber = (String)element[i++];
        this.roomTemperatureExpirationDate = (Date)element[i++];
    }
}
