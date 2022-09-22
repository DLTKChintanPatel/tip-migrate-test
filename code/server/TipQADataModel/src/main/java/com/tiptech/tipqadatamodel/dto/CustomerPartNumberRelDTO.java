// LINT_TAG 51D260425A72E8A51CA6193B085D186DCF3E39A420659C87EB9DB36377F3CBEA
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author Anand
 */
public class CustomerPartNumberRelDTO {

    private long GCustomerPartsPk;
    private String customerNumber;
    private String partNumber;
    private String businessUnit;
    private String autoGenSerialNumber;
    private String serialNumberUniqueness;
    private String autoAssignSerial;
    private String startingSerialNumber;
    private String endingSerialNumber;
    private String lastSerialNumberUsed;
    private String patternNumber;
    private String partFamily;

    private String partDesc;
    private String pTraceBySerialNumber;
    private String pPromptCustSnInfo;
    private String pAutoGenSerialNumber;
    private String pSerialNumberUniqueness;
    private String pStartingSerialNumber;
    private String pLastSerialNumberUsed;
    private String pEndingSerialNumber;
    private String pPartFamily;
    private String pPatternNumber;
    private String origBusinessUnit;

    public CustomerPartNumberRelDTO() {
    }

    public CustomerPartNumberRelDTO(GCustomerParts gCustomerPartsRoot, GItemMaster gItemMasterRoot) {
        BeanUtils.copyProperties(gCustomerPartsRoot, this);
        this.partDesc = gItemMasterRoot.getPartDesc();
        this.pTraceBySerialNumber = gItemMasterRoot.getTraceBySerialNumber();
        this.pPromptCustSnInfo = gItemMasterRoot.getPromptCustSnInfo();
        this.pAutoGenSerialNumber = gItemMasterRoot.getAutoGenSerialNumber();
        this.pSerialNumberUniqueness = gItemMasterRoot.getSerialNumberUniqueness();
        this.pStartingSerialNumber = gItemMasterRoot.getStartingSerialNumber();
        this.pLastSerialNumberUsed = gItemMasterRoot.getLastSerialNumberUsed();
        this.pEndingSerialNumber = gItemMasterRoot.getEndingSerialNumber();
        this.pPartFamily = gItemMasterRoot.getPartFamily();
        this.pPatternNumber = gItemMasterRoot.getPatternNumber();
    }

    public long getGCustomerPartsPk() {
        return GCustomerPartsPk;
    }

    public void setGCustomerPartsPk(long GCustomerPartsPk) {
        this.GCustomerPartsPk = GCustomerPartsPk;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getAutoGenSerialNumber() {
        return autoGenSerialNumber;
    }

    public void setAutoGenSerialNumber(String autoGenSerialNumber) {
        this.autoGenSerialNumber = autoGenSerialNumber;
    }

    public String getSerialNumberUniqueness() {
        return serialNumberUniqueness;
    }

    public void setSerialNumberUniqueness(String serialNumberUniqueness) {
        this.serialNumberUniqueness = serialNumberUniqueness;
    }

    public String getAutoAssignSerial() {
        return autoAssignSerial;
    }

    public void setAutoAssignSerial(String autoAssignSerial) {
        this.autoAssignSerial = autoAssignSerial;
    }

    public String getStartingSerialNumber() {
        return startingSerialNumber;
    }

    public void setStartingSerialNumber(String startingSerialNumber) {
        this.startingSerialNumber = startingSerialNumber;
    }

    public String getEndingSerialNumber() {
        return endingSerialNumber;
    }

    public void setEndingSerialNumber(String endingSerialNumber) {
        this.endingSerialNumber = endingSerialNumber;
    }

    public String getLastSerialNumberUsed() {
        return lastSerialNumberUsed;
    }

    public void setLastSerialNumberUsed(String lastSerialNumberUsed) {
        this.lastSerialNumberUsed = lastSerialNumberUsed;
    }

    public String getPatternNumber() {
        return patternNumber;
    }

    public void setPatternNumber(String patternNumber) {
        this.patternNumber = patternNumber;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getpTraceBySerialNumber() {
        return pTraceBySerialNumber;
    }

    public void setpTraceBySerialNumber(String pTraceBySerialNumber) {
        this.pTraceBySerialNumber = pTraceBySerialNumber;
    }

    public String getpPromptCustSnInfo() {
        return pPromptCustSnInfo;
    }

    public void setpPromptCustSnInfo(String pPromptCustSnInfo) {
        this.pPromptCustSnInfo = pPromptCustSnInfo;
    }

    public String getpAutoGenSerialNumber() {
        return pAutoGenSerialNumber;
    }

    public void setpAutoGenSerialNumber(String pAutoGenSerialNumber) {
        this.pAutoGenSerialNumber = pAutoGenSerialNumber;
    }

    public String getpSerialNumberUniqueness() {
        return pSerialNumberUniqueness;
    }

    public void setpSerialNumberUniqueness(String pSerialNumberUniqueness) {
        this.pSerialNumberUniqueness = pSerialNumberUniqueness;
    }

    public String getpStartingSerialNumber() {
        return pStartingSerialNumber;
    }

    public void setpStartingSerialNumber(String pStartingSerialNumber) {
        this.pStartingSerialNumber = pStartingSerialNumber;
    }

    public String getpLastSerialNumberUsed() {
        return pLastSerialNumberUsed;
    }

    public void setpLastSerialNumberUsed(String pLastSerialNumberUsed) {
        this.pLastSerialNumberUsed = pLastSerialNumberUsed;
    }

    public String getpEndingSerialNumber() {
        return pEndingSerialNumber;
    }

    public void setpEndingSerialNumber(String pEndingSerialNumber) {
        this.pEndingSerialNumber = pEndingSerialNumber;
    }

    public String getpPartFamily() {
        return pPartFamily;
    }

    public void setpPartFamily(String pPartFamily) {
        this.pPartFamily = pPartFamily;
    }

    public String getpPatternNumber() {
        return pPatternNumber;
    }

    public void setpPatternNumber(String pPatternNumber) {
        this.pPatternNumber = pPatternNumber;
    }

    public String getOrigBusinessUnit() { return origBusinessUnit; }

    public void setOrigBusinessUnit(String origBusinessUnit) { this.origBusinessUnit = origBusinessUnit; }
}
