// LINT_TAG 98D3FA49ED41C09AD59190971BCCE2F103D29B6307C096DCDAB0387F7E8EC2FA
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
