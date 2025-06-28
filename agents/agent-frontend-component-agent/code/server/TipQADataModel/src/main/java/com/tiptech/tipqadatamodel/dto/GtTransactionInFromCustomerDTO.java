// LINT_TAG D6BAEE54A9D9783C1215126FDAFCD6438F2D74A009FB64E423C11B79364D3E2E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class GtTransactionInFromCustomerDTO {

    private String toolNum; 
    private String testStationNum; 
    private String toolNumDesc; 
    private String partNumber;
    private String partDesc; // G ITEM MASTER
    private String partRevision;
    private String transOutDisplayMessage;
    private String gtStatusCode;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date statusCodeDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date recalcCalStatusDate;
    private String customerName; //
    private String inStockRoom; //CUST TRANS
    private String storedUid;
    private String concatenatedUid;

    // Fields
    private String customerNumber; // CUST TRANS
    private String owningContract;
    private String programCode; //CUST TRANS
    private String receivingDocument;//CUST TRANS
    private String contractAuthDoc;
    private String location;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date contractAuthDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date contractPostDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date calDueDate;
    
    // Additional Fields
    private long gtMasterPk;
    private String stockRoom;
    private String gtype;
    private Long frequency;
    private String frequencyType;
    private long gtCustTransPk;
    private String businessUnit;
    private long intervalCount;
    private String commentInText;
    private long outMtsn;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date inDate;
    private String useAssetStockLocRel;
    private List<GtAssetToStockRoomDTO> assetToStockRoomLocationList;

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public GtTransactionInFromCustomerDTO() {
    }
    
    public GtTransactionInFromCustomerDTO(Object[] element){
        int i = 0;
        this.toolNum = (String) element[i++]; 
        this.testStationNum = (String) element[i++]; 
        this.toolNumDesc = (String) element[i++]; 
        this.partNumber = (String) element[i++];
        this.partDesc = (String) element[i++]; 
        this.partRevision = (String) element[i++];
        this.transOutDisplayMessage = (String) element[i++];
        this.gtStatusCode = (String) element[i++];
        this.statusCodeDate = (Date) element[i++];
        this.recalcCalStatusDate = (Date) element[i++];
        this.customerName = (String) element[i++]; 
        this.inStockRoom = (String) element[i++]; 
        this.storedUid = (String) element[i++];
        this.concatenatedUid = (String) element[i++];
        this.customerNumber = (String) element[i++];
        this.outMtsn = element[i] == null ? null : ((Number) element[i++]).longValue();
        this.owningContract = (String) element[i++];
        this.programCode = (String) element[i++]; 
        this.receivingDocument = (String) element[i++];
        this.contractAuthDoc = (String) element[i++];
        this.location = (String) element[i++];
        this.contractAuthDate = (Date) element[i++];
        this.contractPostDate = (Date) element[i++];
        this.calDueDate = (Date) element[i++];
        this.gtMasterPk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.stockRoom = (String) element[i++];
        this.gtype = (String) element[i++];
        this.frequency = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
        this.frequencyType = (String) element[i++];
        this.gtCustTransPk = element[i] == null ? null : ((Number) element[i]).longValue(); i++;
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

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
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

    public String getTransOutDisplayMessage() {
        return transOutDisplayMessage;
    }

    public void setTransOutDisplayMessage(String transOutDisplayMessage) {
        this.transOutDisplayMessage = transOutDisplayMessage;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public Date getStatusCodeDate() {
        return statusCodeDate;
    }

    public void setStatusCodeDate(Date statusCodeDate) {
        this.statusCodeDate = statusCodeDate;
    }

    public Date getRecalcCalStatusDate() {
        return recalcCalStatusDate;
    }

    public void setRecalcCalStatusDate(Date recalcCalStatusDate) {
        this.recalcCalStatusDate = recalcCalStatusDate;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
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

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getReceivingDocument() {
        return receivingDocument;
    }

    public void setReceivingDocument(String receivingDocument) {
        this.receivingDocument = receivingDocument;
    }

    public String getContractAuthDoc() {
        return contractAuthDoc;
    }

    public void setContractAuthDoc(String contractAuthDoc) {
        this.contractAuthDoc = contractAuthDoc;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Date getContractAuthDate() {
        return contractAuthDate;
    }

    public void setContractAuthDate(Date contractAuthDate) {
        this.contractAuthDate = contractAuthDate;
    }

    public Date getContractPostDate() {
        return contractPostDate;
    }

    public void setContractPostDate(Date contractPostDate) {
        this.contractPostDate = contractPostDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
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

    public long getGtCustTransPk() {
        return gtCustTransPk;
    }

    public void setGtCustTransPk(long gtCustTransPk) {
        this.gtCustTransPk = gtCustTransPk;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getIntervalCount() {
        return intervalCount;
    }

    public void setIntervalCount(long intervalCount) {
        this.intervalCount = intervalCount;
    }

    public String getCommentInText() {
        return commentInText;
    }

    public void setCommentInText(String commentInText) {
        this.commentInText = commentInText;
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
