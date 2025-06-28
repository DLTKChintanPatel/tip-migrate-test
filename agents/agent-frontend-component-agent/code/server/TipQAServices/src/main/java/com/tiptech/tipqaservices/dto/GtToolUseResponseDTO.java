// LINT_TAG E3E27247659324643AE5D76A3CAF2F11970D763D6F64485200ECF394C254EA13
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtToolUseResponseDTO extends BaseDTO {
    
     private String toolNum;
     private String gtype;
     private String toolNumStatus;
     private String outEmployee;
     private String inEmployee;
     private Date outDate;
     private Date inDate;
     private Date dueDate;
     private Long toolUseInMtsn;
     private Long toolUseOutMtsn;
     private String workOrder;
     private Long outQty;
     private String outLocation;
     private String inLocation;
     private String outStockRoom;
     private String inStockRoom;
     private String project;
     private String deptNum;
     private long toolUseSn;
     private String issuedToLocation;
     private long toolUseGroup;
     private String businessUnit;
     private String parentToolNum;
     private String factoryCode;
     private String workCenter;
     private String programCode;
     private String contract;
     private String gtStatusCode;
     private long gtToolUsePk;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Long getToolUseInMtsn() {
        return toolUseInMtsn;
    }

    public void setToolUseInMtsn(Long toolUseInMtsn) {
        this.toolUseInMtsn = toolUseInMtsn;
    }

    public Long getToolUseOutMtsn() {
        return toolUseOutMtsn;
    }

    public void setToolUseOutMtsn(Long toolUseOutMtsn) {
        this.toolUseOutMtsn = toolUseOutMtsn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getOutQty() {
        return outQty;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getInLocation() {
        return inLocation;
    }

    public void setInLocation(String inLocation) {
        this.inLocation = inLocation;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public long getToolUseSn() {
        return toolUseSn;
    }

    public void setToolUseSn(long toolUseSn) {
        this.toolUseSn = toolUseSn;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public long getToolUseGroup() {
        return toolUseGroup;
    }

    public void setToolUseGroup(long toolUseGroup) {
        this.toolUseGroup = toolUseGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentToolNum() {
        return parentToolNum;
    }

    public void setParentToolNum(String parentToolNum) {
        this.parentToolNum = parentToolNum;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public long getGtToolUsePk() {
        return gtToolUsePk;
    }

    public void setGtToolUsePk(long gtToolUsePk) {
        this.gtToolUsePk = gtToolUsePk;
    }
    
}
