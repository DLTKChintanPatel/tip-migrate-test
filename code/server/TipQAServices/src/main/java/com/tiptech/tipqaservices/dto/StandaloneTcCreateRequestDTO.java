// LINT_TAG A0478112C1742465BDF3BBB8FE9819BEBB6A80BA5AAE19B3761369283F2B663F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class StandaloneTcCreateRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private String ulReceiverNumber;
    private String ulPartNumber;
    private String ulPartRevision;
    private String ulSerialNumber;
//    private List<String> serialNumberList;
    private BigDecimal quantity;
    private String ulLotCode;
    private String ulDateCode;
    private String ulHeatCode;
    private String ulTraceCode;
    private String useTraceBom;
    private String usePickList;
    private String ulOperation;
    private String upperLevelComments;
    private String loginId;
    private boolean userAcceptedAllWarnings;
    private boolean skipBomUpperLevelValidation;
    private boolean onlyCreateSNUpper;
    private String traceBomPartRev;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date configEffDate;
    private String inventoryItemNumber;
    private long ulsn;
    private long selectedBomUlsn;

    //flags
    private boolean isPnAccepted;
    private boolean isLotCodePnCombAccepted;
    private boolean isLotCodeAccepted;
    private boolean isTraceCodePnCombAccepted;
    private boolean isTraceCodeAccepted;
    private boolean isHeatCodePnCombAccepted;
    private boolean isHeatCodeAccepted;
    private boolean isDateCodePnCombAccepted;
    private boolean isDateCodeAccepted;
    private boolean isPnSnCombAccepted;
    private boolean singleTraceableBomSelected;
    private boolean reactivating;

    private boolean createConfigurationWithLatestBOM;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlPartRevision() {
        return ulPartRevision;
    }

    public void setUlPartRevision(String ulPartRevision) {
        this.ulPartRevision = ulPartRevision;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public String getUlDateCode() {
        return ulDateCode;
    }

    public void setUlDateCode(String ulDateCode) {
        this.ulDateCode = ulDateCode;
    }

    public String getUlHeatCode() {
        return ulHeatCode;
    }

    public void setUlHeatCode(String ulHeatCode) {
        this.ulHeatCode = ulHeatCode;
    }

    public String getUlTraceCode() {
        return ulTraceCode;
    }

    public void setUlTraceCode(String ulTraceCode) {
        this.ulTraceCode = ulTraceCode;
    }

    public String getUseTraceBom() {
        return useTraceBom;
    }

    public void setUseTraceBom(String useTraceBom) {
        this.useTraceBom = useTraceBom;
    }

    public String getUsePickList() {
        return usePickList;
    }

    public void setUsePickList(String usePickList) {
        this.usePickList = usePickList;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public String getUpperLevelComments() {
        return upperLevelComments;
    }

    public void setUpperLevelComments(String upperLevelComments) {
        this.upperLevelComments = upperLevelComments;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public boolean isOnlyCreateSNUpper() {
        return onlyCreateSNUpper;
    }

    public void setOnlyCreateSNUpper(boolean onlyCreateSNUpper) {
        this.onlyCreateSNUpper = onlyCreateSNUpper;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public boolean isSkipBomUpperLevelValidation() {
        return skipBomUpperLevelValidation;
    }

    public void setSkipBomUpperLevelValidation(boolean skipBomUpperLevelValidation) {
        this.skipBomUpperLevelValidation = skipBomUpperLevelValidation;
    }

    public boolean isIsPnAccepted() {
        return isPnAccepted;
    }

    public void setIsPnAccepted(boolean isPnAccepted) {
        this.isPnAccepted = isPnAccepted;
    }

    public boolean isIsLotCodePnCombAccepted() {
        return isLotCodePnCombAccepted;
    }

    public void setIsLotCodePnCombAccepted(boolean isLotCodePnCombAccepted) {
        this.isLotCodePnCombAccepted = isLotCodePnCombAccepted;
    }

    public boolean isIsLotCodeAccepted() {
        return isLotCodeAccepted;
    }

    public void setIsLotCodeAccepted(boolean isLotCodeAccepted) {
        this.isLotCodeAccepted = isLotCodeAccepted;
    }

    public boolean isIsTraceCodePnCombAccepted() {
        return isTraceCodePnCombAccepted;
    }

    public void setIsTraceCodePnCombAccepted(boolean isTraceCodePnCombAccepted) {
        this.isTraceCodePnCombAccepted = isTraceCodePnCombAccepted;
    }

    public boolean isIsTraceCodeAccepted() {
        return isTraceCodeAccepted;
    }

    public void setIsTraceCodeAccepted(boolean isTraceCodeAccepted) {
        this.isTraceCodeAccepted = isTraceCodeAccepted;
    }

    public boolean isIsHeatCodePnCombAccepted() {
        return isHeatCodePnCombAccepted;
    }

    public void setIsHeatCodePnCombAccepted(boolean isHeatCodePnCombAccepted) {
        this.isHeatCodePnCombAccepted = isHeatCodePnCombAccepted;
    }

    public boolean isIsHeatCodeAccepted() {
        return isHeatCodeAccepted;
    }

    public void setIsHeatCodeAccepted(boolean isHeatCodeAccepted) {
        this.isHeatCodeAccepted = isHeatCodeAccepted;
    }

    public boolean isIsDateCodePnCombAccepted() {
        return isDateCodePnCombAccepted;
    }

    public void setIsDateCodePnCombAccepted(boolean isDateCodePnCombAccepted) {
        this.isDateCodePnCombAccepted = isDateCodePnCombAccepted;
    }

    public boolean isIsDateCodeAccepted() {
        return isDateCodeAccepted;
    }

    public void setIsDateCodeAccepted(boolean isDateCodeAccepted) {
        this.isDateCodeAccepted = isDateCodeAccepted;
    }

    public boolean isIsPnSnCombAccepted() {
        return isPnSnCombAccepted;
    }

    public void setIsPnSnCombAccepted(boolean isPnSnCombAccepted) {
        this.isPnSnCombAccepted = isPnSnCombAccepted;
    }

    public String getTraceBomPartRev() {
        return traceBomPartRev;
    }

    public void setTraceBomPartRev(String traceBomPartRev) {
        this.traceBomPartRev = traceBomPartRev;
    }

    public boolean isSingleTraceableBomSelected() {
        return singleTraceableBomSelected;
    }

    public void setSingleTraceableBomSelected(boolean singleTraceableBomSelected) {
        this.singleTraceableBomSelected = singleTraceableBomSelected;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public boolean isCreateConfigurationWithLatestBOM() {
        return createConfigurationWithLatestBOM;
    }

    public void setCreateConfigurationWithLatestBOM(boolean createConfigurationWithLatestBOM) {
        this.createConfigurationWithLatestBOM = createConfigurationWithLatestBOM;
    }

    public long getSelectedBomUlsn() {
        return selectedBomUlsn;
    }

    public void setSelectedBomUlsn(long selectedBomUlsn) {
        this.selectedBomUlsn = selectedBomUlsn;
    }
}
