// LINT_TAG 25348F9E06E393E760201C28BE4BC73C16E69B7241CC5EB1EC3B48D79647E58D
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
