/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;


@Getter
@Setter
@NoArgsConstructor
@ToString
public class MdPwadmin extends DomainBase {
    private String securityGroup;
    private String businessUnit;
    private String alwEditMfgPlan;
    private String alwPriorRlsPlan;
    private String alwRmvHold;
    private String alwAssocMfgPlan;
    private String alwAddRequirement;
    private String allowApprovalOverride;
    private String alwEditWorkOrder;
    private long mdPwadminPk;
}
