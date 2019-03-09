// LINT_TAG DE4705E356B69A651D5D319CDBFB6446E3AD2F2D76C2B0F65D6A07CA1567382E

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtTransactionInByEmployeeRequestDTO extends BaseDTO {
    private long gtToolUsePk;
    private long gtMasterPk;
    private String toolNum;
    private String gtype;
    private String inEmployee;
    private String businessUnit;
    private String inStockRoom;
    private String toolNumStatus;
    private String whoModified;
    private String toolCriticalityCode;
    private Long priority;
    private String toolUseInText;
    private boolean toolUseInUpdated;
    private Date calDueDate;
    private String location;
    
    public long getGtToolUsePk(){
        return gtToolUsePk;
    }
    
    public void setGtToolUsePk(long gtToolUsePk){
        this.gtToolUsePk = gtToolUsePk;
    }
    
    public long getGtMasterPk(){
        return gtMasterPk;
    }
    
    public void setGtMasterPk(long gtMasterPk){
        this.gtMasterPk = gtMasterPk;
    }
    
    public String getToolNum(){
        return toolNum;
    }
    
    public void setToolNum(String toolNum){
        this.toolNum = toolNum;
    }
    
    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getInEmployee(){
        return inEmployee;
    }
    
    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }
    public String getInStockRoom(){
        return inStockRoom;
    }
    
    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }
    
    public String getWhoModified(){
        return whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
    public String getToolCriticalityCode(){
        return toolCriticalityCode;
    }
    
    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }
    
    public long getProperty(){
        return priority;
    }
    
    public void setProperty(long priority){
        this.priority = priority;
    }
    
    public String getToolUseInText(){
        return toolUseInText;
    }
    
    public void setToolUseInText(String toolUseInText) {
        this.toolUseInText = toolUseInText;
    }
    
    public boolean isToolUseInUpdated(){
        return toolUseInUpdated;
    }
    
    public void setIsToolUseInUpdated(boolean toolUseInUpdated) {
        this.toolUseInUpdated = toolUseInUpdated;
    }
    
    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Long getPriority() {
        return priority;
    }

    public void setPriority(Long priority) {
        this.priority = priority;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
