/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author CSD5595
 */
public class GtCustTransRequestDTO extends BaseRequestDTO{
    
     private String toolNum;
     private String gtype;
     private String toolNumStatus;
     private String customerNumber;
     private String owningContract;
     private String contractAuthDoc;
     private Date contractAuthDate;
     private String shipperNumber;
     private Date shipperDate;
     private String shipperAuthDoc;
     private Date shipperAuthDate;
     private String shipperDd250;
     private String shipperDd1149;
     private String receivingDocument;
     private BigDecimal uidHdrsn;
     private String postUid;
     private String outEmployee;
     private String inEmployee;
     private Date outDate;
     private Date inDate;
     private Date dueDate;
     private Long custUseInMtsn;
     private Long custUseOutMtsn;
     private Long outQty;
     private String outLocation;
     private String inLocation;
     private String outStockRoom;
     private String inStockRoom;
     private String deptNum;
     private long custUseSn;
     private String issuedToLocation;
     private long custUseGroup;
     private String businessUnit;
     private String parentToolNum;
     private String programCode;
     private Date contractDate;
     private String sendProgramNotification;
     private boolean isNew;

   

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

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getOwningContract() {
        return owningContract;
    }

    public void setOwningContract(String owningContract) {
        this.owningContract = owningContract;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }

    public Date getShipperDate() {
        return shipperDate;
    }

    public void setShipperDate(Date shipperDate) {
        this.shipperDate = shipperDate;
    }

    public String getShipperAuthDoc() {
        return shipperAuthDoc;
    }

    public void setShipperAuthDoc(String shipperAuthDoc) {
        this.shipperAuthDoc = shipperAuthDoc;
    }

    public Date getShipperAuthDate() {
        return shipperAuthDate;
    }

    public void setShipperAuthDate(Date shipperAuthDate) {
        this.shipperAuthDate = shipperAuthDate;
    }

    public String getShipperDd250() {
        return shipperDd250;
    }

    public void setShipperDd250(String shipperDd250) {
        this.shipperDd250 = shipperDd250;
    }

    public String getShipperDd1149() {
        return shipperDd1149;
    }

    public void setShipperDd1149(String shipperDd1149) {
        this.shipperDd1149 = shipperDd1149;
    }

    public String getReceivingDocument() {
        return receivingDocument;
    }

    public void setReceivingDocument(String receivingDocument) {
        this.receivingDocument = receivingDocument;
    }

    public BigDecimal getUidHdrsn() {
        return uidHdrsn;
    }

    public void setUidHdrsn(BigDecimal uidHdrsn) {
        this.uidHdrsn = uidHdrsn;
    }

    public String getPostUid() {
        return postUid;
    }

    public void setPostUid(String postUid) {
        this.postUid = postUid;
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

    public Long getCustUseInMtsn() {
        return custUseInMtsn;
    }

    public void setCustUseInMtsn(Long custUseInMtsn) {
        this.custUseInMtsn = custUseInMtsn;
    }

    public Long getCustUseOutMtsn() {
        return custUseOutMtsn;
    }

    public void setCustUseOutMtsn(Long custUseOutMtsn) {
        this.custUseOutMtsn = custUseOutMtsn;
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

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public long getCustUseSn() {
        return custUseSn;
    }

    public void setCustUseSn(long custUseSn) {
        this.custUseSn = custUseSn;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public long getCustUseGroup() {
        return custUseGroup;
    }

    public void setCustUseGroup(long custUseGroup) {
        this.custUseGroup = custUseGroup;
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

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public Date getContractDate() {
        return contractDate;
    }

    public void setContractDate(Date contractDate) {
        this.contractDate = contractDate;
    }

    public String getSendProgramNotification() {
        return sendProgramNotification;
    }

    public void setSendProgramNotification(String sendProgramNotification) {
        this.sendProgramNotification = sendProgramNotification;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public void setgtCustTrans(String string) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }

    public void setGtType(String string) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }
}
