// LINT_TAG 3A8005B49C41DD261CDF204556B31A48F99064A38C9F097D5789B89CD5564FE1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSubTierAssociation;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RICriteriaRequestDTO extends RequestDTO {
    private String businessUnit;
    private Long risn;
    private boolean initialize;
    private boolean preview;
    private Boolean autoChangeStatusToStarted;
    private String partRevision;
    private String manufacturer;
    private String factoryCode;
    private String location;
    private String supplier;
    private String siteCode;
    private String iitype;
    private String reinspect;
    private String faiIncomplete;
    private List<RiTransact> serialList;
    private String receiverNum;
    private String partNumber;
    private String partGroup;
    private String poNumber;
    private String lineNumber;
    private String commRefNum;
    private String partFamily;
    private String lotQty;
    private String customerNumber;
    private String warehouse;
    private String inspOrigin;
    private List<String> userAcceptedWarnings;
    List<RiSubTierAssociation> riSubTierAssociations;
    private boolean checkForAutomation;
    private Long selectedSourceInspection;
    private String programCode;
    private boolean validateRiIdentification;
    private String wdsProject;
    private String contract;
    private String partCriticalityCode;
    private boolean overwriteRiData;
    private String validationStep;

    public RICriteriaRequestDTO() {}

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public boolean isInitialize() {
        return initialize;
    }

    public void setInitialize(boolean initialize) {
        this.initialize = initialize;
    }

    public boolean isPreview() {
        return preview;
    }

    public void setPreview(boolean preview) {
        this.preview = preview;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getReinspect() {
        return reinspect;
    }

    public void setReinspect(String reinspect) {
        this.reinspect = reinspect;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getIitype() {
        return iitype;
    }

    public void setIitype(String iitype) {
        this.iitype = iitype;
    }

    public String getFaiIncomplete() {
        return faiIncomplete;
    }

    public void setFaiIncomplete(String faiIncomplete) {
        this.faiIncomplete = faiIncomplete;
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

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(String lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getLotQty() {
        return lotQty;
    }

    public void setLotQty(String lotQty) {
        this.lotQty = lotQty;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public List<RiTransact> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<RiTransact> serialList) {
        this.serialList = serialList;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public List<RiSubTierAssociation> getRiSubTierAssociations() {
        return riSubTierAssociations;
    }

    public void setRiSubTierAssociations(List<RiSubTierAssociation> riSubTierAssociations) {
        this.riSubTierAssociations = riSubTierAssociations;
    }

    public String getInspOrigin() {
        return inspOrigin;
    }

    public void setInspOrigin(String inspOrigin) {
        this.inspOrigin = inspOrigin;
    }

    public boolean isCheckForAutomation() {
        return checkForAutomation;
    }

    public void setCheckForAutomation(boolean checkForAutomation) {
        this.checkForAutomation = checkForAutomation;
    }

    public Long getSelectedSourceInspection() {
        return selectedSourceInspection;
    }

    public void setSelectedSourceInspection(Long selectedSourceInspection) {
        this.selectedSourceInspection = selectedSourceInspection;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        return message;
    }

    @Override
    public String toString() {
        return "RICriteriaRequestDTO{" + "businessUnit=" + businessUnit + ", risn=" + risn + ", initialize=" + initialize + ", preview=" + preview + ", partRevision=" + partRevision + ", manufacturer=" + manufacturer + ", factoryCode=" + factoryCode + ", location=" + location + ", supplier=" + supplier + ", siteCode=" + siteCode + ", iitype=" + iitype + ", reinspect=" + reinspect + ", faiIncomplete=" + faiIncomplete + ", serialList=" + serialList + ", receiverNum=" + receiverNum + ", partNumber=" + partNumber + ", partGroup=" + partGroup + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", commRefNum=" + commRefNum + ", partFamily=" + partFamily + ", lotQty=" + lotQty + ", customerNumber=" + customerNumber + ", warehouse=" + warehouse + ", inspOrigin=" + inspOrigin + ", userAcceptedWarnings=" + userAcceptedWarnings + ", riSubTierAssociations=" + riSubTierAssociations + '}';
    }

    public boolean isValidateRiIdentification() {
        return validateRiIdentification;
    }

    public void setValidateRiIdentification(boolean validateRiIdentification) {
        this.validateRiIdentification = validateRiIdentification;
    }

    public String getWdsProject() {
        return wdsProject;
    }

    public void setWdsProject(String wdsProject) {
        this.wdsProject = wdsProject;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public boolean isOverwriteRiData() {
        return overwriteRiData;
    }

    public void setOverwriteRiData(boolean overwriteRiData) {
        this.overwriteRiData = overwriteRiData;
    }
    
    public Boolean getAutoChangeStatusToStarted() {
        return autoChangeStatusToStarted;
    }

    public void setAutoChangeStatusToStarted(Boolean autoChangeStatusToStarted) {
        this.autoChangeStatusToStarted = autoChangeStatusToStarted;
    }

    public String getValidationStep() {
        return validationStep;
    }

    public void setValidationStep(String validationStep) {
        this.validationStep = validationStep;
    }
}
