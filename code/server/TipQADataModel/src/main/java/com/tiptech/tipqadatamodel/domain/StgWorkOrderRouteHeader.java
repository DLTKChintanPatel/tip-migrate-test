// LINT_TAG 48E539160A7C438AC5DD5F97B0AE1D95AB152B7B52E386FEA0F4A65491986487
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
public class StgWorkOrderRouteHeader extends StgMasterBase {
    private long workOrderRouteHeaderId;
    private String workOrder;
    private String mrpRouteRev;
    
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private Long templateRouteNumberUsed;
    private String workOrderStatus;
}
