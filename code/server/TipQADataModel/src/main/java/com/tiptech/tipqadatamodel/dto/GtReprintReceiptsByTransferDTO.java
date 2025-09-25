// LINT_TAG AFF0199C843FAAA5429379781913FD6F864630A5557D2C913A086D96DE4E04BA
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
import java.util.List;

public class GtReprintReceiptsByTransferDTO {
    private String toolNum;
    private String outEmployee;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date outDate;
    private String outLocation;
    private String businessUnit;
    private String outStockRoom;
    private String inStockRoom;
    private Long transUseOutMtsn;
    private String firstname;
    private String lastname;
    private String toolNumDesc;
    private String workShift;
    private Long toolUseGroup;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date calDueDate;
    private String partNumber;
    private String partRevision;
    private String transOutDisplayMessage;
    @JsonIgnore
    private List<MemoTextForReportDTO> commentContent;

    public GtReprintReceiptsByTransferDTO() {}
    
    public GtReprintReceiptsByTransferDTO(Object item[]) {
        this.toolNum = (String)item[0];
        this.outEmployee = (String)item[1];
        this.outDate = (Date)item[2];
        this.outLocation = (String)item[3];
        this.businessUnit = (String)item[4];
        this.outStockRoom = (String)item[5];
        this.inStockRoom = (String)item[6];
        this.transUseOutMtsn = (item[7] != null) ? ((Number)item[7]).longValue() : null;
        this.firstname = (String)item[8];
        this.lastname = (String)item[9];
        this.toolNumDesc = (String)item[10];
        this.workShift = (String)item[11];
        this.toolUseGroup = ((Number)item[12]).longValue();
        this.calDueDate = (Date)item[13];
        this.partNumber = (String)item[14];
        this.partRevision = (String)item[15];
        this.transOutDisplayMessage = (String)item[16];
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public Long getTransUseOutMtsn() {
        return transUseOutMtsn;
    }

    public void setTransUseOutMtsn(Long transUseOutMtsn) {
        this.transUseOutMtsn = transUseOutMtsn;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public Long getToolUseGroup() {
        return toolUseGroup;
    }

    public void setToolUseGroup(Long toolUseGroup) {
        this.toolUseGroup = toolUseGroup;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getTransOutDisplayMessage() {
        return transOutDisplayMessage;
    }

    public void setTransOutDisplayMessage(String transOutDisplayMessage) {
        this.transOutDisplayMessage = transOutDisplayMessage;
    }

    public List<MemoTextForReportDTO> getCommentContent() {
        return commentContent;
    }

    public void setCommentContent(List<MemoTextForReportDTO> commentContent) {
        this.commentContent = commentContent;
    }
}
