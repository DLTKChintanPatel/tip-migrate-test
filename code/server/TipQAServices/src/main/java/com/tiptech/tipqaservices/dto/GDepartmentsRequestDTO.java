// LINT_TAG 181D5FA12225AB0902DBF8369D0D8E0DB3B11F539566C485EB6CD1BF1FE42918
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.GDepartmentToAprovals;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Ryali
 */
public class GDepartmentsRequestDTO extends RequestDTO {
    
     private long gdepartmentsPk;
     private String deptCode;
     private String deptNumber;
     private String deptName;
     private String businessUnit;
     private String appliesToDmViewer;
     private String rstatus;
     private boolean isDeleted;
    private List<GDepartmentToAprovals> gDepartmentToAprovalsList;

    public long getGdepartmentsPk() {
        return gdepartmentsPk;
    }

    public void setGdepartmentsPk(long gdepartmentsPk) {
        this.gdepartmentsPk = gdepartmentsPk;
    }

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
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

    public List<GDepartmentToAprovals> getgDepartmentToAprovalsList() {
        return gDepartmentToAprovalsList;
    }

    public void setgDepartmentToAprovalsList(List<GDepartmentToAprovals> gDepartmentToAprovalsList) {
        this.gDepartmentToAprovalsList = gDepartmentToAprovalsList;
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
