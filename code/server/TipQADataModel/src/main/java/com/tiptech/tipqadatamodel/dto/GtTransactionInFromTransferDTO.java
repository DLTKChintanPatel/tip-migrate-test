// LINT_TAG 286AF88C5579799D477C153646E25BD544D4B96E1800977D3DC1F9C62511F66D
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;

public class GtTransactionInFromTransferDTO {
    //GT_MASTER
    private long gtMasterPk;
    private String toolNum;
    private String testStationNum;
    private String toolNumDesc;
    private String partNumber;
    private String partRevision;
    private Date calDueDate;
    private String unitOfMeasure;
    private String gtStatusCode;
    private String skillLevel;
    private String recalcCalDue;
    private Date statusCodeDate;
    private Date recalcCalStatusDate;
    private String businessUnit;
    private String location;

    //GT_TRANS_USE
    private long gtTransUsePk;
    private String outToolType;
    private String outStockRoom;
    private String outLocation;
    private Long outQty;
    private String inToolType;
    private String inStockRoom;
    private String inLocation;
    private Long inQty;
    private String outEmployee;
    private Date outDate;
    private long outMtsn;

    //AC_IDS
    private String outEmployeeFirstName;
    private String outEmployeeLastName;

    //AC_IDS_BUM
    private String outEmployeeDepartment;
    private String outEmployeeWorkShift;

    //G_ITEM_MASTER
    private String partDesc;
    
    //INTERVAL_COUNT from GT_PREVENT_MAINTENANCE
    private long intervalCount;
    
    //For memo text
    private String commentInText;
    private String useAssetStockLocRel;
    private List<GtAssetToStockRoomDTO> assetToStockRoomLocationList;
    
    public GtTransactionInFromTransferDTO() {
        
    }
    
    public GtTransactionInFromTransferDTO(Object[] element) {
        int i = 0;
        this.gtMasterPk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.toolNum = (String)element[i++];
        this.testStationNum = (String)element[i++];
        this.toolNumDesc = (String)element[i++];
        this.partNumber = (String)element[i++];
        this.partRevision = (String)element[i++];
        this.calDueDate = (Date)element[i++];
        this.unitOfMeasure = (String)element[i++];
        this.gtStatusCode = (String)element[i++];
        this.skillLevel = (String)element[i++];
        this.recalcCalDue = (String)element[i++];
        this.statusCodeDate = (Date)element[i++];
        this.recalcCalStatusDate = (Date)element[i++];
        this.businessUnit = (String)element[i++];
        this.gtTransUsePk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.outToolType = (String)element[i++];
        this.outStockRoom = (String)element[i++];
        this.outLocation = (String)element[i++];
        this.outQty = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.inToolType = (String)element[i++];
        this.inStockRoom = (String)element[i++];
        this.inLocation = (String)element[i++];
        this.inQty = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.outEmployee = (String)element[i++];
        this.outDate = (Date)element[i++];
        this.outMtsn = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.outEmployeeFirstName = (String)element[i++];
        this.outEmployeeLastName = (String)element[i++];
        this.outEmployeeDepartment = (String)element[i++];
        this.outEmployeeWorkShift = (String)element[i++];
        this.partDesc = (String)element[i++];
        this.location = (String) element[i++];
        this.intervalCount = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.useAssetStockLocRel = (String) element[i++];
    }

    public void setOutMtsn(long outMtsn) {
        this.outMtsn = outMtsn;
    }

    public long getOutMtsn() {
        return outMtsn;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public void setRecalcCalDue(String recalcCalDue) {
        this.recalcCalDue = recalcCalDue;
    }

    public void setStatusCodeDate(Date statusCodeDate) {
        this.statusCodeDate = statusCodeDate;
    }

    public void setRecalcCalStatusDate(Date recalcCalStatusDate) {
        this.recalcCalStatusDate = recalcCalStatusDate;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setGtTransUsePk(long gtTransUsePk) {
        this.gtTransUsePk = gtTransUsePk;
    }

    public void setOutToolType(String outToolType) {
        this.outToolType = outToolType;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public void setInToolType(String inToolType) {
        this.inToolType = inToolType;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public void setInLocation(String inLocation) {
        this.inLocation = inLocation;
    }

    public void setInQty(Long inQty) {
        this.inQty = inQty;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public void setOutEmployeeFirstName(String outEmployeeFirstName) {
        this.outEmployeeFirstName = outEmployeeFirstName;
    }

    public void setOutEmployeeLastName(String outEmployeeLastName) {
        this.outEmployeeLastName = outEmployeeLastName;
    }

    public void setOutEmployeeDepartment(String outEmployeeDepartment) {
        this.outEmployeeDepartment = outEmployeeDepartment;
    }

    public void setOutEmployeeWorkShift(String outEmployeeWorkShift) {
        this.outEmployeeWorkShift = outEmployeeWorkShift;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public void setIntervalCount(long intervalCount) {
        this.intervalCount = intervalCount;
    }

    public void setCommentInText(String commentInText) {
        this.commentInText = commentInText;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public String getToolNum() {
        return toolNum;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public String getRecalcCalDue() {
        return recalcCalDue;
    }

    public Date getStatusCodeDate() {
        return statusCodeDate;
    }

    public Date getRecalcCalStatusDate() {
        return recalcCalStatusDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public long getGtTransUsePk() {
        return gtTransUsePk;
    }

    public String getOutToolType() {
        return outToolType;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public Long getOutQty() {
        return outQty;
    }

    public String getInToolType() {
        return inToolType;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public String getInLocation() {
        return inLocation;
    }

    public Long getInQty() {
        return inQty;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public Date getOutDate() {
        return outDate;
    }

    public String getOutEmployeeFirstName() {
        return outEmployeeFirstName;
    }

    public String getOutEmployeeLastName() {
        return outEmployeeLastName;
    }

    public String getOutEmployeeDepartment() {
        return outEmployeeDepartment;
    }

    public String getOutEmployeeWorkShift() {
        return outEmployeeWorkShift;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public long getIntervalCount() {
        return intervalCount;
    }

    public String getCommentInText() {
        return commentInText;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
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
