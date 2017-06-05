package com.tiptech.tipqaservices.dto;

import java.util.List;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TraceableConfigurationLotHeatCodeResponseDTO extends BaseDTO {
   
    private String serialNumber;
    private String partNumber;
    private String masterBusinessUnit;
    private String businessUnit;
    private List<String> lotCode;
    private String heatCode;
    private boolean isManufacturePart;
    private boolean isPurchasePart;
    private boolean validateLotCode;

    public boolean isValidateLotCode() {
        return validateLotCode;
    }

    public void setValidateLotCode(boolean validateLotCode) {
        this.validateLotCode = validateLotCode;
    }

    public boolean isIsManufacturePart() {
        return isManufacturePart;
    }

    public void setIsManufacturePart(boolean isManufacturePart) {
        this.isManufacturePart = isManufacturePart;
    }

    public boolean isIsPurchasePart() {
        return isPurchasePart;
    }

    public void setIsPurchasePart(boolean isPurchasePart) {
        this.isPurchasePart = isPurchasePart;
    }

    public List<String> getLotCode() {
        return lotCode;
    }

    public void setLotCode(List<String> lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
