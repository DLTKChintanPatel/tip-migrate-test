// LINT_TAG 2416484AD57ED989EE8C77A2DF31EE54478F67B0F3602ED8FCE759B07255687C
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class TraceableConfigurationPickListRequestDTO extends UserLoginResponseDTO {

    private String workOrder;
    private String partNumber;
    private String serialNumber;
    private String receiverNumber;
    private String lotCode;
    private String dateCode;
    private String traceCode;
    private String heatCode;
    private String componentBomConfigID;
    private String inventoryItemNumber;
    private boolean validateLotCode;
    private boolean validateDateCode;
    private boolean validateTraceCode;
    private boolean validateHeatCode;
    private boolean validateReceiverNumber;
    private boolean validateWorkOrder;
    private boolean validateSerialNumber;
    private boolean validatePartNumber;
    private boolean validateInventoryItemNumber;
    private boolean validateShelfLifeExpire;
    private boolean validateShelfLifeWipExpire;
    private Integer id;
    private String llSupplyType;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date shelfLifeExpiration;

    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpiration;
    private boolean shelfLifeExpireValidate;
    private boolean shelfLifeWipExpireValidate;
    

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getComponentBomConfigID() {
        return componentBomConfigID;
    }

    public void setComponentBomConfigID(String componentBomConfigID) {
        this.componentBomConfigID = componentBomConfigID;
    }

    public boolean isValidateDateCode() {
        return validateDateCode;
    }

    public void setValidateDateCode(boolean validateDateCode) {
        this.validateDateCode = validateDateCode;
    }

    public boolean isValidateTraceCode() {
        return validateTraceCode;
    }

    public void setValidateTraceCode(boolean validateTraceCode) {
        this.validateTraceCode = validateTraceCode;
    }

    public boolean isValidateHeatCode() {
        return validateHeatCode;
    }

    public void setValidateHeatCode(boolean validateHeatCode) {
        this.validateHeatCode = validateHeatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public boolean isValidateReceiverNumber() {
        return validateReceiverNumber;
    }

    public void setValidateReceiverNumber(boolean validateReceiverNumber) {
        this.validateReceiverNumber = validateReceiverNumber;
    }

    public boolean isValidateWorkOrder() {
        return validateWorkOrder;
    }

    public void setValidateWorkOrder(boolean validateWorkOrder) {
        this.validateWorkOrder = validateWorkOrder;
    }

    public boolean isValidateSerialNumber() {
        return validateSerialNumber;
    }

    public void setValidateSerialNumber(boolean validateSerialNumber) {
        this.validateSerialNumber = validateSerialNumber;
    }

    public Date getShelfLifeExpiration() {
        return shelfLifeExpiration;
    }

    public void setShelfLifeExpiration(Date shelfLifeExpiration) {
        this.shelfLifeExpiration = shelfLifeExpiration;
    }

    public Date getShelfLifeWipExpiration() {
        return shelfLifeWipExpiration;
    }

    public void setShelfLifeWipExpiration(Date shelfLifeWipExpiration) {
        this.shelfLifeWipExpiration = shelfLifeWipExpiration;
    }

    public boolean isShelfLifeExpireValidate() {
        return shelfLifeExpireValidate;
    }

    public void setShelfLifeExpireValidate(boolean shelfLifeExpireValidate) {
        this.shelfLifeExpireValidate = shelfLifeExpireValidate;
    }

    public boolean isShelfLifeWipExpireValidate() {
        return shelfLifeWipExpireValidate;
    }

    public void setShelfLifeWipExpireValidate(boolean shelfLifeWipExpireValidate) {
        this.shelfLifeWipExpireValidate = shelfLifeWipExpireValidate;
    }

    public boolean isValidatePartNumber() {
        return validatePartNumber;
    }

    public void setValidatePartNumber(boolean validatePartNumber) {
        this.validatePartNumber = validatePartNumber;
    }

    public String getLlSupplyType() {
        return llSupplyType;
    }

    public void setLlSupplyType(String llSupplyType) {
        this.llSupplyType = llSupplyType;
    }

    public boolean isValidateInventoryItemNumber() {
        return validateInventoryItemNumber;
    }

    public void setValidateInventoryItemNumber(boolean validateInventoryItemNumber) {
        this.validateInventoryItemNumber = validateInventoryItemNumber;
    }

    public boolean isValidateShelfLifeExpire() {
        return validateShelfLifeExpire;
    }

    public void setValidateShelfLifeExpire(boolean validateShelfLifeExpire) {
        this.validateShelfLifeExpire = validateShelfLifeExpire;
    }

    public boolean isValidateShelfLifeWipExpire() {
        return validateShelfLifeWipExpire;
    }

    public void setValidateShelfLifeWipExpire(boolean validateShelfLifeWipExpire) {
        this.validateShelfLifeWipExpire = validateShelfLifeWipExpire;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Traceable Configuration Pick List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
