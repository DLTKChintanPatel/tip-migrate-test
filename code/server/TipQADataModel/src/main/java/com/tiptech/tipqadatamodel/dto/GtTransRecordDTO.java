// LINT_TAG CE5BFC1C801FDA627761BC5EACEA92C893062E676DA856688BEFB2D04D9D20F6
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtTransRecordDTO {

    private String businessUnit;
    private String toolNum;
    private String toolNumDesc;
    private String gtype;
    private String gtStatusCode;
    private String inToolType;
    private String outToolType;
    private String toolNumStatus;
    private String custodian;
    private String inEmployee;
    private String inEmployeeWorkShift;
    private String outEmployee;
    private String outEmployeeWorkShift;
    private String outEmployeeSupervisor;
    private String lastname;
    private String outStockRoom;
    private String inStockRoom;
    private String outLocation;
    private String inLocation;
    private String manufacturer;
    private String workOrder;
    private String project;
    private String contract;
    private String factoryCode;
    private String workCenter;
    private String location;
    private String parentToolNum;
    private String vNumber;
    private String vName;
    private String siteCode;
    private String poNumber;
    private Long lineNumber;
    private String programCode;
    private String inPrimaryLocContact;
    private String inSecondaryLocContact;
    private String inAlternateLocContact;
    private String inPrimaryGtLocContact;
    private String inSecondaryGtLocContact;
    private String inAlternateGtLocContact;
    private String outPrimaryLocContact;
    private String outSecondaryLocContact;
    private String outAlternateLocContact;
    private String outPrimaryGtLocContact;
    private String outSecondaryGtLocContact;
    private String outAlternateGtLocContact;
    private String customerName;
    private String owningContract;
    private String contractAuthDoc;
    private String receivingDocument;
    private Long uidHdrsn;
    private Long inMtsn;
    private Long outMtsn;
    private Long gtCustTransPk;
    private Long gtToolUsePk;
    private Long gtTransUsePk;
    private Long gtVendUsePk;
    private Long releaseNum;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date outDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date inDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractAuthDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date contractDate;

    private List<CustomDataDTO> additionalFields;
    private String compositeKey;
    

    public GtTransRecordDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getInToolType() {
        return inToolType;
    }

    public void setInToolType(String inToolType) {
        this.inToolType = inToolType;
    }

    public String getOutToolType() {
        return outToolType;
    }

    public void setOutToolType(String outToolType) {
        this.outToolType = outToolType;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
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

    public String getCustodian() {
        return custodian;
    }

    public void setCustodian(String custodian) {
        this.custodian = custodian;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public String getInEmployeeWorkShift() {
        return inEmployeeWorkShift;
    }

    public void setInEmployeeWorkShift(String inEmployeeWorkShift) {
        this.inEmployeeWorkShift = inEmployeeWorkShift;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getOutEmployeeWorkShift() {
        return outEmployeeWorkShift;
    }

    public void setOutEmployeeWorkShift(String outEmployeeWorkShift) {
        this.outEmployeeWorkShift = outEmployeeWorkShift;
    }

    public String getOutEmployeeSupervisor() {
        return outEmployeeSupervisor;
    }

    public void setOutEmployeeSupervisor(String outEmployeeSupervisor) {
        this.outEmployeeSupervisor = outEmployeeSupervisor;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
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

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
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

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getParentToolNum() {
        return parentToolNum;
    }

    public void setParentToolNum(String parentToolNum) {
        this.parentToolNum = parentToolNum;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getInPrimaryLocContact() {
        return inPrimaryLocContact;
    }

    public void setInPrimaryLocContact(String inPrimaryLocContact) {
        this.inPrimaryLocContact = inPrimaryLocContact;
    }

    public String getInSecondaryLocContact() {
        return inSecondaryLocContact;
    }

    public void setInSecondaryLocContact(String inSecondaryLocContact) {
        this.inSecondaryLocContact = inSecondaryLocContact;
    }

    public String getInAlternateLocContact() {
        return inAlternateLocContact;
    }

    public void setInAlternateLocContact(String inAlternateLocContact) {
        this.inAlternateLocContact = inAlternateLocContact;
    }

    public String getInPrimaryGtLocContact() {
        return inPrimaryGtLocContact;
    }

    public void setInPrimaryGtLocContact(String inPrimaryGtLocContact) {
        this.inPrimaryGtLocContact = inPrimaryGtLocContact;
    }

    public String getInSecondaryGtLocContact() {
        return inSecondaryGtLocContact;
    }

    public void setInSecondaryGtLocContact(String inSecondaryGtLocContact) {
        this.inSecondaryGtLocContact = inSecondaryGtLocContact;
    }

    public String getInAlternateGtLocContact() {
        return inAlternateGtLocContact;
    }

    public void setInAlternateGtLocContact(String inAlternateGtLocContact) {
        this.inAlternateGtLocContact = inAlternateGtLocContact;
    }

    public String getOutPrimaryLocContact() {
        return outPrimaryLocContact;
    }

    public void setOutPrimaryLocContact(String outPrimaryLocContact) {
        this.outPrimaryLocContact = outPrimaryLocContact;
    }

    public String getOutSecondaryLocContact() {
        return outSecondaryLocContact;
    }

    public void setOutSecondaryLocContact(String outSecondaryLocContact) {
        this.outSecondaryLocContact = outSecondaryLocContact;
    }

    public String getOutAlternateLocContact() {
        return outAlternateLocContact;
    }

    public void setOutAlternateLocContact(String outAlternateLocContact) {
        this.outAlternateLocContact = outAlternateLocContact;
    }

    public String getOutPrimaryGtLocContact() {
        return outPrimaryGtLocContact;
    }

    public void setOutPrimaryGtLocContact(String outPrimaryGtLocContact) {
        this.outPrimaryGtLocContact = outPrimaryGtLocContact;
    }

    public String getOutSecondaryGtLocContact() {
        return outSecondaryGtLocContact;
    }

    public void setOutSecondaryGtLocContact(String outSecondaryGtLocContact) {
        this.outSecondaryGtLocContact = outSecondaryGtLocContact;
    }

    public String getOutAlternateGtLocContact() {
        return outAlternateGtLocContact;
    }

    public void setOutAlternateGtLocContact(String outAlternateGtLocContact) {
        this.outAlternateGtLocContact = outAlternateGtLocContact;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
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

    public Date getContractDate() {
        return contractDate;
    }

    public void setContractDate(Date contractDate) {
        this.contractDate = contractDate;
    }

    public String getReceivingDocument() {
        return receivingDocument;
    }

    public void setReceivingDocument(String receivingDocument) {
        this.receivingDocument = receivingDocument;
    }

    public Long getUidHdrsn() {
        return uidHdrsn;
    }

    public void setUidHdrsn(Long uidHdrsn) {
        this.uidHdrsn = uidHdrsn;
    }

    public Long getInMtsn() {
        return inMtsn;
    }

    public void setInMtsn(Long inMtsn) {
        this.inMtsn = inMtsn;
    }

    public Long getOutMtsn() {
        return outMtsn;
    }

    public void setOutMtsn(Long outMtsn) {
        this.outMtsn = outMtsn;
    }

    public Long getGtCustTransPk() {
        return gtCustTransPk;
    }

    public void setGtCustTransPk(Long gtCustTransPk) {
        this.gtCustTransPk = gtCustTransPk;
    }

    public Long getGtToolUsePk() {
        return gtToolUsePk;
    }

    public void setGtToolUsePk(Long gtToolUsePk) {
        this.gtToolUsePk = gtToolUsePk;
    }

    public Long getGtTransUsePk() {
        return gtTransUsePk;
    }

    public void setGtTransUsePk(Long gtTransUsePk) {
        this.gtTransUsePk = gtTransUsePk;
    }

    public Long getGtVendUsePk() {
        return gtVendUsePk;
    }

    public void setGtVendUsePk(Long gtVendUsePk) {
        this.gtVendUsePk = gtVendUsePk;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
}
