// LINT_TAG 3EF02A077D551FA4F2A5B93ED8A5092F46881E2ED8249D892A646F9988F43073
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
    private long locatorId;
    private long projectId;
    private long taskId;
    private String planningGroup;
    private long transactionId;
}
