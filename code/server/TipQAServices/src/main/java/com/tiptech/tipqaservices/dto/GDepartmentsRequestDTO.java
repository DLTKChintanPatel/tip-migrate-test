// LINT_TAG DA56DBF7AEB16216720944844708C0247C09C7B1C668101646305FB52FC32141
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Ryali
 */
public class GDepartmentsRequestDTO extends RequestDTO {
    
     private long gDepartmentsPk;
     private String deptCode;
     private String deptNumber;
     private String deptName;
     private String businessUnit;
     private String appliesToDmViewer;
     private String RStatus;

    public long getgDepartmentsPk() {
        return gDepartmentsPk;
    }

    public void setgDepartmentsPk(long gDepartmentsPk) {
        this.gDepartmentsPk = gDepartmentsPk;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getDeptName() {
        return deptName;
    }

    public void setDeptName(String deptName) {
        this.deptName = deptName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToDmViewer() {
        return appliesToDmViewer;
    }

    public void setAppliesToDmViewer(String appliesToDmViewer) {
        this.appliesToDmViewer = appliesToDmViewer;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
    
}
