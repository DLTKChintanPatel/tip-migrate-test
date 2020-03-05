// LINT_TAG 2064918F8712AB4DE1B3338BD0CFB814582647D1830A36CD45D49ACBF06E38C8
package com.tiptech.tipqadatamodel.dto;


import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

@NoArgsConstructor
@Getter
@Setter
public class WorkOrderManufacturingDTO {
    public long planNumber;
    public long planRevision;
    public String alternate;
    public String planApprovalStatus;
    public String priorPlanOnHold;
    public String mrpRouteRev;
    public String message;
    
    public WorkOrderManufacturingDTO(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "WorkOrderManufacturingDTO{" + "planNumber=" + planNumber + ", planRevision=" + planRevision + ", alternate=" + alternate + ", planApprovalStatus=" + planApprovalStatus + ", priorPlanOnHold=" + priorPlanOnHold + ", mrpRouteRev=" + mrpRouteRev + ", message=" + message + '}';
    }
    
}
