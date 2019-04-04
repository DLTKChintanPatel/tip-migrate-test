// LINT_TAG A81223D5908F60D0D9E0B9D75CF520C27F642C3D4013E5BE6CC3C8A27AC7B93E
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import lombok.Getter;
import lombok.Setter;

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
    
    //Don't Know
    private String description;
    private String preReleaseNumber;
    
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
        
        //TODO
//        this.description = (String)element[i++];
//        this.preReleaseNumber = (String)element[i++];
    }
}
