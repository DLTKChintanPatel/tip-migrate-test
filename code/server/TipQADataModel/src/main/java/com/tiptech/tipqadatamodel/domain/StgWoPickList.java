// LINT_TAG 3D90246C21671D00AEC6304CA4908C2CBE426D2059BD72EA6E0E9943F479999F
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

import java.math.BigDecimal;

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
    private BigDecimal qtyRequired;
    private BigDecimal qtyIssued;
    private String batchLotCode;
    private String dateCode;
    private String receiverNumber;
    private String serialNumber;
    private String heatCode;
    private String lowerWorkOrder;
    private String llComponentBomConfigId;
    private Long locatorId;
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private Long transactionId;
}
