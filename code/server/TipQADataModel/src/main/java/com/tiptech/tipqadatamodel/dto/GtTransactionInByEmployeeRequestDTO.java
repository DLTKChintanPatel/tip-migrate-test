// LINT_TAG 906489726F09E86F93224B55413B54DE0BB1FE3D858A049432D33AFD93EF3187

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class GtTransactionInByEmployeeRequestDTO {
    private String toolNum;
    private String toolNumDesc;
    private String testStationNum;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date outDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dueDate;
    private String locationCode;
    private String workOrder;
    private String project;
    private String partNumber;
    private String partDesc;
    private String partRevision;
    private String outEmployee;
    private String inEmployee;
    private String firstName;
    private String lastName;
    private String deptNum;
    private String outLocation;
    private String outStockRoom;
    private String inLocation;
    private Long outQty;
    private String unitOfMeasure;
    private String recalcCalDue;
    private String gtStatusCode;
    private String issuedToLocation;
    private String toolNumStatus;
    private String whoModified;
    private String toolCriticalityCode;
    private Long priority;
    
    // Fields
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date calDueDate;
    private String location;

    // Additional Fields
    private long gtMasterPk;
    private long gtToolUsePk;
    private String inStockRoom;
    private String gtype;
    private String businessUnit;
    private Long frequency;
    private String frequencyType;
    private long intervalCount;
    private String toolUseInText;
    private boolean toolUseInUpdated;
    private long outMtsn;
    private String commentInText;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date inDate;
    private String useAssetStockLocRel;
    private List<GtAssetToStockRoomDTO> assetToStockRoomLocationList;

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public GtTransactionInByEmployeeRequestDTO() {
    }
    
    public GtTransactionInByEmployeeRequestDTO(Object[] element){
        int i = 0;
        this.toolNum = (String) element[i++];
        this.toolNumDesc = (String) element[i++];
        this.testStationNum = (String) element[i++];
        this.calDueDate = (Date) element[i++];
        this.dueDate = (Date) element[i++];
        this.partNumber = (String) element[i++];
        this.partRevision = (String) element[i++];
        this.unitOfMeasure = (String) element[i++];
        this.recalcCalDue = (String) element[i++];
        this.gtStatusCode = (String) element[i++];
        this.toolCriticalityCode = (String) element[i++];
        this.priority = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.location = (String) element[i++];
        this.inStockRoom = (String) element[i++];
        this.gtype = (String) element[i++];
        this.frequency = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.frequencyType = (String) element[i++];
        
        this.outDate = (Date) element[i++];
        this.workOrder = (String) element[i++];
        this.project = (String) element[i++];
        this.outEmployee = (String) element[i++];
        this.outLocation = (String) element[i++];
        this.outStockRoom = (String) element[i++];
        this.inLocation = (String) element[i++];
        this.outQty = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.issuedToLocation = (String) element[i++];
        this.outMtsn = element[i] == null ? null : ((Number) element[i++]).longValue();
        
        this.locationCode = (String) element[i++];
        this.partDesc = (String) element[i++];
        this.gtMasterPk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.gtToolUsePk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        
        this.firstName = (String) element[i++];
        this.lastName = (String) element[i++];
        this.deptNum = (String) element[i++]; 
        this.intervalCount = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.businessUnit = (String) element[i++];
        this.useAssetStockLocRel = (String) element[i++];
    }

    public void setOutMtsn(long outMtsn) {
        this.outMtsn = outMtsn;
    }

    public long getOutMtsn() {
        return outMtsn;
    }

    public void setCommentInText(String commentInText) {
        this.commentInText = commentInText;
    }

    public String getCommentInText() {
        return commentInText;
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

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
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

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getInLocation() {
        return inLocation;
    }

    public void setInLocation(String inLocation) {
        this.inLocation = inLocation;
    }

    public Long getOutQty() {
        return outQty;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getRecalcCalDue() {
        return recalcCalDue;
    }

    public void setRecalcCalDue(String recalcCalDue) {
        this.recalcCalDue = recalcCalDue;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getToolCriticalityCode() {
        return toolCriticalityCode;
    }

    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }

    public Long getPriority() {
        return priority;
    }

    public void setPriority(Long priority) {
        this.priority = priority;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public long getGtToolUsePk() {
        return gtToolUsePk;
    }

    public void setGtToolUsePk(long gtToolUsePk) {
        this.gtToolUsePk = gtToolUsePk;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public long getIntervalCount() {
        return intervalCount;
    }

    public void setIntervalCount(long intervalCount) {
        this.intervalCount = intervalCount;
    }

    public String getToolUseInText() {
        return toolUseInText;
    }

    public void setToolUseInText(String toolUseInText) {
        this.toolUseInText = toolUseInText;
    }

    public boolean isToolUseInUpdated() {
        return toolUseInUpdated;
    }

    public void setToolUseInUpdated(boolean toolUseInUpdated) {
        this.toolUseInUpdated = toolUseInUpdated;
    }

    public String getUseAssetStockLocRel() {
        return useAssetStockLocRel;
    }

    public void setUseAssetStockLocRel(String useAssetStockLocRel) {
        this.useAssetStockLocRel = useAssetStockLocRel;
    }

    public List<GtAssetToStockRoomDTO> getAssetToStockRoomLocationList() {
        return assetToStockRoomLocationList;
    }

    public void setAssetToStockRoomLocationList(List<GtAssetToStockRoomDTO> assetToStockRoomLocationList) {
        this.assetToStockRoomLocationList = assetToStockRoomLocationList;
    }
}
