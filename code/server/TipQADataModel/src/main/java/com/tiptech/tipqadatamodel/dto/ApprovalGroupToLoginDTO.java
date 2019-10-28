// LINT_TAG D51B355DA81D9A87BB8F8D7ACCFF3B7D548E53AC2FB708271AEF2D10DCF6AA41
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

/**
 *
 * @author lgh
 */
public class ApprovalGroupToLoginDTO extends BaseDTO {
    
    private String approvalGroup;
    private String loginId;
    private String firstName;
    private String lastName;
    private String email;
    private boolean useAsPrimary;
    
    public ApprovalGroupToLoginDTO(Object[] queryResult){
        this.approvalGroup = (String)queryResult[0];
        this.loginId = (String)queryResult[1];
        this.firstName = (String)queryResult[2];
        this.lastName = (String)queryResult[3];
        this.useAsPrimary = StringHelper.simpleStringToBoolean((String)queryResult[4]);
        this.email = (String)queryResult[5];
    }
    
    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public boolean isUseAsPrimary() {
        return useAsPrimary;
    }

    public void setUseAsPrimary(boolean useAsPrimary) {
        this.useAsPrimary = useAsPrimary;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
