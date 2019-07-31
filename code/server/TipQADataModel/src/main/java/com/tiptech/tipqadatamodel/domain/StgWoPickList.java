// LINT_TAG 976C1560E820A77F00B494161FEFDEED8532A441212EC0D4C85A95859C39C49
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgWoPickList extends StgMasterBase {
    private long woPickListId;
    private String workOrder;
    private long picklistSeqNo;
    private String component;
    private String componentDesc;
    private String componentRev;
    private String warehouse;
    private String operation;
    private String floorStockCode;
    private String stockLocation;
    private Long qtyRequired;
    private Long qtyIssued;
    private String batchLotCode;
    private String dateCode;
    private String receiverNumber;
    private String serialNumber;
    private String heatCode;
    private String lowerWorkOrder;
    private String llComponentBomConfigId;
}
