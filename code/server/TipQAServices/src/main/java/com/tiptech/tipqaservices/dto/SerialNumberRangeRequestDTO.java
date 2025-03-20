// LINT_TAG 35F23BDCC2F1857C4D2385A97D56D23C4A2327AD9B2EE21D8CEE7AAC3AC14C13
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Rich
 */
public class SerialNumberRangeRequestDTO {
    private String startingSerial;
    private String endingSerial;
    private String serialPattern;
    private Integer quantity;
    private String businessUnit;
    private String moduleType;
    private String checkDupPnSn;
    private String snUniqueOrSnPn;
    private String partNumber;
    private boolean removeStarting;
    private boolean checkEndingSnOfItemMasterExceeded;
    private String endingSnOfItemMaster;

    private String specialCharacters;

    private Boolean activateSnSpecialChars;

    public String getStartingSerial() {
        return startingSerial;
    }

    public void setStartingSerial(String startingSerial) {
        this.startingSerial = startingSerial;
    }

    public String getEndingSerial() {
        return endingSerial;
    }

    public void setEndingSerial(String endingSerial) {
        this.endingSerial = endingSerial;
    }

    public String getSerialPattern() {
        return serialPattern;
    }

    public void setSerialPattern(String serialPattern) {
        this.serialPattern = serialPattern;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getCheckDupPnSn() {
        return checkDupPnSn;
    }

    public void setCheckDupPnSn(String checkDupPnSn) {
        this.checkDupPnSn = checkDupPnSn;
    }

    public boolean isRemoveStarting() {
        return removeStarting;
    }

    public void setRemoveStarting(boolean removeStarting) {
        this.removeStarting = removeStarting;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getStartingSerial() == null) { // || this.getEndingSerial() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nStarting Serial Number : " + getStartingSerial()
                    + ":\nEnding Serial Number : " + getEndingSerial();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public String getSnUniqueOrSnPn() {
        return snUniqueOrSnPn;
    }

    public void setSnUniqueOrSnPn(String snUniqueOrSnPn) {
        this.snUniqueOrSnPn = snUniqueOrSnPn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean isCheckEndingSnOfItemMasterExceeded() {
        return checkEndingSnOfItemMasterExceeded;
    }

    public void setCheckEndingSnOfItemMasterExceeded(boolean checkEndingSnOfItemMasterExceeded) {
        this.checkEndingSnOfItemMasterExceeded = checkEndingSnOfItemMasterExceeded;
    }

    public String getEndingSnOfItemMaster() {
        return endingSnOfItemMaster;
    }

    public void setEndingSnOfItemMaster(String endingSnOfItemMaster) {
        this.endingSnOfItemMaster = endingSnOfItemMaster;
    }

    public String getSpecialCharacters() {
        return specialCharacters;
    }

    public void setSpecialCharacters(String specialCharacters) {
        this.specialCharacters = specialCharacters;
    }

    public Boolean getActivateSnSpecialChars() {
        return activateSnSpecialChars;
    }

    public void setActivateSnSpecialChars(Boolean activateSnSpecialChars) {
        this.activateSnSpecialChars = activateSnSpecialChars;
    }
}
