// LINT_TAG 9EE35FBD8F92EDCCC63AF793A2498F55A3A2B1A97339776A5EF55444662B9FD7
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
    private String alwAddRequirement;
    private String allowApprovalOverride;
    private String alwEditWorkOrder;
    private long mdPwadminPk;

    public String getParentRecordBusinessUnitKey() {
        return securityGroup + "-" + businessUnit;
    }
}
