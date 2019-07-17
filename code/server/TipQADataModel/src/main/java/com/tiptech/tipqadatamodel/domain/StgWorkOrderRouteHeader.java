// LINT_TAG 3F3900A68B0A0D6916BDA0BB2DE42885F76C715507B694236B20B9D066348658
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
