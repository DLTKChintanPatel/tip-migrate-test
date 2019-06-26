// LINT_TAG 144518AE56625DF50E9A027C6EF5F9A9A165171E73C3AE635728A3726EE66143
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
