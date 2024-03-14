// LINT_TAG FCD01147433CB843EE16EC1650EB72A7A110BAB33EB6BEEB517E68B956C1EFE
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.dao.GExportImportLogDAO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class ExportTracker {
    private String businessUnit;
    private String parentDirPath;
    private String temporaryZipDirPath;
    private ExportBuSettingsRequestDTO requestParams;

    private Set<String> notificationTemplateSet = new HashSet<>();
    private Set<String> taskCodeSet = new HashSet<>();
    private Set<String> causeCodeSet = new HashSet<>();
    private Set<String> complaintCodeSet = new HashSet<>();
    private Set<String> categoryCodeSet = new HashSet<>();
    private Set<String> correctCodeSet = new HashSet<>();
    private Set<String> ncTaskPlanTemplateSet = new HashSet<>();
    private Set<String> defectLocationSet = new HashSet<>();
    private Set<String> approvalGroupSet = new HashSet<>();
    private Set<String> dmCategoryCodeSet = new HashSet<>();
    private Set<String> dmProcessReportHeaderSet = new HashSet<>();
    private Set<String> defectCodeSet = new HashSet<>();
    private Set<String> classCodeSet = new HashSet<>();
    private Set<String> gAutoLevelSet = new HashSet<>();
    private Set<String> gSampleLevelSet = new HashSet<>();
    private Set<String> gAqlSampleSet = new HashSet<>();
    private Set<String> gSamplePlanSet = new HashSet<>();
    private Set<String> gOperationStatusSet = new HashSet<>();
    private Set<String> ChSourceCodeSet = new HashSet<>();
    private Set<String> SrQicCodeSet = new HashSet<>();
    private Set<String> dmTaskPlanTemplateSet = new HashSet<>();
    private Set<String> processCodeSet = new HashSet<>();
    private Set<String> standardTextDescriptionSet = new HashSet<>();
    private Set<String> caTaskPlanTemplateSet = new HashSet<>();
    private Set<String> gtToolFamilySet = new HashSet<>();
    private Set<String> stockRoomSet = new HashSet<>();
    private Set<String> caProcessReportSet = new HashSet<>();
    private Set<String> apqProcessReportSet = new HashSet<>();
    private Set<String> attachmentSet = new HashSet<>();
    private Set<String> factoryCodeSet = new HashSet<>();
    private Set<Long> customElementPkSet = new HashSet<>();
    private Set<String> dmTypeSet = new HashSet<>();
    private Set<String> apqTypeSet = new HashSet<>();
    private Set<String> gtTypeSet = new HashSet<>();
    private Set<String> caTypeSet = new HashSet<>();
    private Set<String> ipTypeSet = new HashSet<>();
    private Set<String> supplierStatusSet = new HashSet<>();
    private Set<String> amTypeSet = new HashSet<>();
    private Set<String> chCustomerTypeSet = new HashSet<>();
    private Set<String> chEventLocationSet = new HashSet<>();
    private Set<String> chProcessReportSet = new HashSet<>();
    private Set<String> chProductGroupSet = new HashSet<>();
    private Set<String> chProductSubgroupSet = new HashSet<>();
    private Set<String> dispCodeSet = new HashSet<>();
    private Set<String> programCodeSet = new HashSet<>();
    private Set<String> locationCodeSet = new HashSet<>();
    private Set<String> standardDispSet = new HashSet<>();
    private Set<String> ncProcessReportSet = new HashSet<>();
    private Set<String> fmeProcessReportSet = new HashSet<>();
    private Set<String> ncTaskCodeSet = new HashSet<>();
    private Set<String> skillClassSet = new HashSet<>();
    private Set<String> skillLevelSet = new HashSet<>();
    private Set<String> trainingTypeSet = new HashSet<>();
    private Set<String> trainingMethodSet = new HashSet<>();
    private Set<String> roomSetupSet = new HashSet<>();
    private Set<String> courseTemplateSet = new HashSet<>();
    private Set<String> surveyFreqSet = new HashSet<>();
    private Set<String> chTypeSet = new HashSet<>();
    private Set<String> manufacturerSet = new HashSet<>();
    private Set<String> countryCodeSet = new HashSet<>();
    private Set<String> ncTypeSet = new HashSet<>();
    private Set<String> fmeTypeSet = new HashSet<>();
    private Set<String> srCategorySet = new HashSet<>();
    private Set<String> rskTypeSet = new HashSet<>();
    private Set<String> rskProcessReportSet = new HashSet<>();
    private Set<String> rskPotAreaOfImpactSet = new HashSet<>();
    private Set<String> cmTypeSet = new HashSet<>();
    private Set<String> acBusinessUnitSet = new HashSet<>();
    private Set<String> securityGroupSet = new HashSet<>();
    private Set<String> menuItemAccessKeySet = new HashSet<>();

    private MigrationLoggerService migrationLoggerService;

    public ExportTracker(GExportImportLogDAO exportImportLogDAO, DateUtils dateUtils, String businessUnit) {
        migrationLoggerService = new MigrationLoggerService(exportImportLogDAO, dateUtils, businessUnit);
        setBusinessUnit(businessUnit);
    }

    public ExportBuSettingsRequestDTO getRequestParams() {
        return requestParams;
    }

    public void setRequestParams(ExportBuSettingsRequestDTO requestParams) {
        this.requestParams = requestParams;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getParentDirPath() {
        return parentDirPath;
    }

    public void setParentDirPath(String parentDirPath) {
        this.parentDirPath = parentDirPath;
    }

    public String getTemporaryZipDirPath() {
        return temporaryZipDirPath;
    }

    public void setTemporaryZipDirPath(String temporaryZipDirPath) {
        this.temporaryZipDirPath = temporaryZipDirPath;
    }

    public Set<String> getNotificationTemplateSet() {
        return notificationTemplateSet;
    }

    public void setNotificationTemplateSet(Set<String> notificationTemplateSet) {
        this.notificationTemplateSet = notificationTemplateSet;
    }

    public MigrationLoggerService getMigrationLoggerService() {
        return migrationLoggerService;
    }

    public void logStart(String loginId, String firstName, String lastName) {
        String name = (StringHelper.denull(firstName) + " " + StringHelper.denull(lastName)).trim();
        if (!name.isEmpty()) {
            name = "(" + name + ")";
        }
        this.migrationLoggerService.info("Started Export Parameters by " + loginId + name);
    }

    public void logComplete() {
        this.migrationLoggerService.info("Completed Export Parameters");
        this.migrationLoggerService.insertPendingLogsIntoDB();
    }

    public void logExportFailure(String recordType, String recordDetails, Exception ex) {
        if (!StringHelper.isNullorEmpty(recordDetails)) {
            recordDetails = " (" + recordDetails + ")";
        }
        migrationLoggerService.exception(recordType + recordDetails + " cannot be exported.", ex);
    }

    private String wrapWithParenthesis(String str) {
        return StringHelper.isNullorEmpty(str) ? "" : ("(" + str + ")");
    }

    private void logExportFailInBatch(String recordType, List<String> failedRecords, Exception ex) {
        migrationLoggerService.exception("An exception occurred while exporting " + recordType + " in batch. The last failed record: " + wrapWithParenthesis(failedRecords.get(0)) + ".", ex);
    }

    public void logExportFailureInBatch(String recordType, Set<String> failedRecords, Exception ex) {
        logExportFailInBatch(recordType, new ArrayList<>(failedRecords), ex);
    }

    public void logNotFound(String recordType, String recordDetails) {
        if (!StringHelper.isNullorEmpty(recordDetails)) {
            recordDetails = " (" + recordDetails + ")";
        }
        migrationLoggerService.warning(recordType + recordDetails + " cannot be exported because the record not found.");
    }

    public void logExportSuccess(String recordType, String recordDetails) {
        if (!StringHelper.isNullorEmpty(recordDetails)) {
            recordDetails = " (" + recordDetails + ")";
        }
        migrationLoggerService.info(recordType + recordDetails + " has been exported.");
    }

    public Set<String> getTaskCodeSet() {
        return taskCodeSet;
    }

    public void setTaskCodeSet(Set<String> taskCodeSet) {
        this.taskCodeSet = taskCodeSet;
    }

    public Set<String> getCauseCodeSet() {
        return causeCodeSet;
    }

    public void setCauseCodeSet(Set<String> causeCodeSet) {
        this.causeCodeSet = causeCodeSet;
    }

    public Set<String> getComplaintCodeSet() {
        return complaintCodeSet;
    }

    public void setComplaintCodeSet(Set<String> complaintCodeSet) {
        this.complaintCodeSet = complaintCodeSet;
    }

    public Set<String> getCategoryCodeSet() {
        return categoryCodeSet;
    }

    public void setCategoryCodeSet(Set<String> categoryCodeSet) {
        this.categoryCodeSet = categoryCodeSet;
    }

    public Set<String> getCorrectCodeSet() {
        return correctCodeSet;
    }

    public void setCorrectCodeSet(Set<String> correctCodeSet) {
        this.correctCodeSet = correctCodeSet;
    }

    public Set<String> getNcTaskPlanTemplateSet() {
        return ncTaskPlanTemplateSet;
    }

    public void setNcTaskPlanTemplateSet(Set<String> ncTaskPlanTemplateSet) {
        this.ncTaskPlanTemplateSet = ncTaskPlanTemplateSet;
    }

    public Set<String> getDefectLocationSet() {
        return defectLocationSet;
    }

    public void setDefectLocationSet(Set<String> defectLocationSet) {
        this.defectLocationSet = defectLocationSet;
    }

    public Set<String> getApprovalGroupSet() {
        return approvalGroupSet;
    }

    public void setApprovalGroupSet(Set<String> approvalGroupSet) {
        this.approvalGroupSet = approvalGroupSet;
    }

    public Set<String> getDmCategoryCodeSet() {
        return dmCategoryCodeSet;
    }

    public void setDmCategoryCodeSet(Set<String> dmCategoryCodeSet) {
        this.dmCategoryCodeSet = dmCategoryCodeSet;
    }

    public Set<String> getDmProcessReportHeaderSet() {
        return dmProcessReportHeaderSet;
    }

    public void setDmProcessReportHeaderSet(Set<String> dmProcessReportHeaderSet) {
        this.dmProcessReportHeaderSet = dmProcessReportHeaderSet;
    }

    public Set<String> getDefectCodeSet() {
        return defectCodeSet;
    }

    public void setDefectCodeSet(Set<String> defectCodeSet) {
        this.defectCodeSet = defectCodeSet;
    }

    public Set<String> getClassCodeSet() {
        return classCodeSet;
    }

    public void setClassCodeSet(Set<String> classCodeSet) {
        this.classCodeSet = classCodeSet;
    }

    public Set<String> getgAutoLevelSet() {
        return gAutoLevelSet;
    }

    public void setgAutoLevelSet(Set<String> gAutoLevelSet) {
        this.gAutoLevelSet = gAutoLevelSet;
    }

    public Set<String> getgSampleLevelSet() {
        return gSampleLevelSet;
    }

    public void setgSampleLevelSet(Set<String> gSampleLevelSet) {
        this.gSampleLevelSet = gSampleLevelSet;
    }

    public Set<String> getgAqlSampleSet() {
        return gAqlSampleSet;
    }

    public void setgAqlSampleSet(Set<String> gAqlSampleSet) {
        this.gAqlSampleSet = gAqlSampleSet;
    }

    public Set<String> getgSamplePlanSet() {
        return gSamplePlanSet;
    }

    public void setgSamplePlanSet(Set<String> gSamplePlanSet) {
        this.gSamplePlanSet = gSamplePlanSet;
    }

    public Set<String> getgOperationStatusSet() {
        return gOperationStatusSet;
    }

    public void setgOperationStatusSet(Set<String> gOperationStatusSet) {
        this.gOperationStatusSet = gOperationStatusSet;
    }

    public Set<String> getChSourceCodeSet() {
        return ChSourceCodeSet;
    }

    public void setChSourceCodeSet(Set<String> chSourceCodeSet) {
        ChSourceCodeSet = chSourceCodeSet;
    }

    public Set<String> getSrQicCodeSet() {
        return SrQicCodeSet;
    }

    public void setSrQicCodeSet(Set<String> srQicCodeSet) {
        SrQicCodeSet = srQicCodeSet;
    }

    public Set<String> getDmTaskPlanTemplateSet() {
        return dmTaskPlanTemplateSet;
    }

    public void setDmTaskPlanTemplateSet(Set<String> dmTaskPlanTemplateSet) {
        this.dmTaskPlanTemplateSet = dmTaskPlanTemplateSet;
    }

    public Set<String> getProcessCodeSet() {
        return processCodeSet;
    }

    public void setProcessCodeSet(Set<String> processCodeSet) {
        this.processCodeSet = processCodeSet;
    }

    public Set<String> getStandardTextDescriptionSet() {
        return standardTextDescriptionSet;
    }

    public void setStandardTextDescriptionSet(Set<String> standardTextDescriptionSet) {
        this.standardTextDescriptionSet = standardTextDescriptionSet;
    }

    public Set<String> getCaTaskPlanTemplateSet() {
        return caTaskPlanTemplateSet;
    }

    public void setCaTaskPlanTemplateSet(Set<String> caTaskPlanTemplateSet) {
        this.caTaskPlanTemplateSet = caTaskPlanTemplateSet;
    }

    public Set<String> getGtToolFamilySet() {
        return gtToolFamilySet;
    }

    public void setGtToolFamilySet(Set<String> gtToolFamilySet) {
        this.gtToolFamilySet = gtToolFamilySet;
    }

    public Set<String> getStockRoomSet() {
        return stockRoomSet;
    }

    public void setStockRoomSet(Set<String> stockRoomSet) {
        this.stockRoomSet = stockRoomSet;
    }

    public Set<String> getCaProcessReportSet() {
        return caProcessReportSet;
    }

    public void setCaProcessReportSet(Set<String> caProcessReportSet) {
        this.caProcessReportSet = caProcessReportSet;
    }

    public Set<String> getApqProcessReportSet() {
        return apqProcessReportSet;
    }

    public void setApqProcessReportSet(Set<String> apqProcessReportSet) {
        this.apqProcessReportSet = apqProcessReportSet;
    }

    public Set<String> getAttachmentSet() {
        return attachmentSet;
    }

    public void setAttachmentSet(Set<String> attachmentSet) {
        this.attachmentSet = attachmentSet;
    }

    public Set<Long> getCustomElementPkSet() {
        return customElementPkSet;
    }

    public void setCustomElementPkSet(Set<Long> customElementPkSet) {
        this.customElementPkSet = customElementPkSet;
    }

    public Set<String> getFactoryCodeSet() {
        return factoryCodeSet;
    }

    public void setFactoryCodeSet(Set<String> factoryCodeSet) {
        this.factoryCodeSet = factoryCodeSet;
    }

    public Set<String> getDmTypeSet() {
        return dmTypeSet;
    }

    public void setDmTypeSet(Set<String> dmTypeSet) {
        this.dmTypeSet = dmTypeSet;
    }

    public Set<String> getApqTypeSet() {
        return apqTypeSet;
    }

    public void setApqTypeSet(Set<String> apqTypeSet) {
        this.apqTypeSet = apqTypeSet;
    }

    public Set<String> getGtTypeSet() {
        return gtTypeSet;
    }

    public void setGtTypeSet(Set<String> gtTypeSet) {
        this.gtTypeSet = gtTypeSet;
    }

    public Set<String> getCaTypeSet() {
        return caTypeSet;
    }

    public void setCaTypeSet(Set<String> caTypeSet) {
        this.caTypeSet = caTypeSet;
    }

    public Set<String> getIpTypeSet() {
        return ipTypeSet;
    }

    public void setIpTypeSet(Set<String> ipTypeSet) {
        this.ipTypeSet = ipTypeSet;
    }

    public Set<String> getSupplierStatusSet() {
        return supplierStatusSet;
    }

    public void setSupplierStatusSet(Set<String> supplierStatusSet) {
        this.supplierStatusSet = supplierStatusSet;
    }

    public Set<String> getAmTypeSet() {
        return amTypeSet;
    }

    public void setAmTypeSet(Set<String> amTypeSet) {
        this.amTypeSet = amTypeSet;
    }

    public Set<String> getChCustomerTypeSet() {
        return chCustomerTypeSet;
    }

    public void setChCustomerTypeSet(Set<String> chCustomerTypeSet) {
        this.chCustomerTypeSet = chCustomerTypeSet;
    }

    public Set<String> getChEventLocationSet() {
        return chEventLocationSet;
    }

    public void setChEventLocationSet(Set<String> chEventLocationSet) {
        this.chEventLocationSet = chEventLocationSet;
    }

    public Set<String> getChProcessReportSet() {
        return chProcessReportSet;
    }

    public void setChProcessReportSet(Set<String> chProcessReportSet) {
        this.chProcessReportSet = chProcessReportSet;
    }

    public Set<String> getChProductGroupSet() {
        return chProductGroupSet;
    }

    public void setChProductGroupSet(Set<String> chProductGroupSet) {
        this.chProductGroupSet = chProductGroupSet;
    }

    public Set<String> getChProductSubgroupSet() {
        return chProductSubgroupSet;
    }

    public void setChProductSubgroupSet(Set<String> chProductSubgroupSet) {
        this.chProductSubgroupSet = chProductSubgroupSet;
    }

    public Set<String> getDispCodeSet() {
        return dispCodeSet;
    }

    public void setDispCodeSet(Set<String> dispCodeSet) {
        this.dispCodeSet = dispCodeSet;
    }

    public Set<String> getProgramCodeSet() {
        return programCodeSet;
    }

    public void setProgramCodeSet(Set<String> programCodeSet) {
        this.programCodeSet = programCodeSet;
    }

    public Set<String> getLocationCodeSet() {
        return locationCodeSet;
    }

    public void setLocationCodeSet(Set<String> locationCodeSet) {
        this.locationCodeSet = locationCodeSet;
    }

    public Set<String> getStandardDispSet() {
        return standardDispSet;
    }

    public void setStandardDispSet(Set<String> standardDispSet) {
        this.standardDispSet = standardDispSet;
    }

    public Set<String> getNcProcessReportSet() {
        return ncProcessReportSet;
    }

    public void setNcProcessReportSet(Set<String> ncProcessReportSet) {
        this.ncProcessReportSet = ncProcessReportSet;
    }

    public Set<String> getFmeProcessReportSet() {
        return fmeProcessReportSet;
    }

    public void setFmeProcessReportSet(Set<String> fmeProcessReportSet) {
        this.fmeProcessReportSet = fmeProcessReportSet;
    }

    public Set<String> getNcTaskCodeSet() {
        return ncTaskCodeSet;
    }

    public void setNcTaskCodeSet(Set<String> ncTaskCodeSet) {
        this.ncTaskCodeSet = ncTaskCodeSet;
    }

    public Set<String> getSkillClassSet() {
        return skillClassSet;
    }

    public void setSkillClassSet(Set<String> skillClassSet) {
        this.skillClassSet = skillClassSet;
    }

    public Set<String> getSkillLevelSet() {
        return skillLevelSet;
    }

    public void setSkillLevelSet(Set<String> skillLevelSet) {
        this.skillLevelSet = skillLevelSet;
    }

    public Set<String> getTrainingTypeSet() {
        return trainingTypeSet;
    }

    public void setTrainingTypeSet(Set<String> trainingTypeSet) {
        this.trainingTypeSet = trainingTypeSet;
    }

    public Set<String> getTrainingMethodSet() {
        return trainingMethodSet;
    }

    public void setTrainingMethodSet(Set<String> trainingMethodSet) {
        this.trainingMethodSet = trainingMethodSet;
    }

    public Set<String> getRoomSetupSet() {
        return roomSetupSet;
    }

    public void setRoomSetupSet(Set<String> roomSetupSet) {
        this.roomSetupSet = roomSetupSet;
    }

    public Set<String> getCourseTemplateSet() {
        return courseTemplateSet;
    }

    public void setCourseTemplateSet(Set<String> courseTemplateSet) {
        this.courseTemplateSet = courseTemplateSet;
    }

    public Set<String> getSurveyFreqSet() {
        return surveyFreqSet;
    }

    public void setSurveyFreqSet(Set<String> surveyFreqSet) {
        this.surveyFreqSet = surveyFreqSet;
    }

    public Set<String> getChTypeSet() {
        return chTypeSet;
    }

    public void setChTypeSet(Set<String> chTypeSet) {
        this.chTypeSet = chTypeSet;
    }

    public Set<String> getManufacturerSet() {
        return manufacturerSet;
    }

    public void setManufacturerSet(Set<String> manufacturerSet) {
        this.manufacturerSet = manufacturerSet;
    }

    public Set<String> getCountryCodeSet() {
        return countryCodeSet;
    }

    public void setCountryCodeSet(Set<String> countryCodeSet) {
        this.countryCodeSet = countryCodeSet;
    }

    public Set<String> getNcTypeSet() {
        return ncTypeSet;
    }

    public void setNcTypeSet(Set<String> ncTypeSet) {
        this.ncTypeSet = ncTypeSet;
    }

    public Set<String> getFmeTypeSet() {
        return fmeTypeSet;
    }

    public void setFmeTypeSet(Set<String> fmeTypeSet) {
        this.fmeTypeSet = fmeTypeSet;
    }

    public Set<String> getSrCategorySet() {
        return srCategorySet;
    }

    public void setSrCategorySet(Set<String> srCategorySet) {
        this.srCategorySet = srCategorySet;
    }

    public Set<String> getRskTypeSet() {
        return rskTypeSet;
    }

    public void setRskTypeSet(Set<String> rskTypeSet) {
        this.rskTypeSet = rskTypeSet;
    }

    public Set<String> getRskProcessReportSet() {
        return rskProcessReportSet;
    }

    public void setRskProcessReportSet(Set<String> rskProcessReportSet) {
        this.rskProcessReportSet = rskProcessReportSet;
    }

    public Set<String> getRskPotAreaOfImpactSet() {
        return rskPotAreaOfImpactSet;
    }

    public void setRskPotAreaOfImpactSet(Set<String> rskPotAreaOfImpactSet) {
        this.rskPotAreaOfImpactSet = rskPotAreaOfImpactSet;
    }

    public void setMigrationLoggerService(MigrationLoggerService migrationLoggerService) {
        this.migrationLoggerService = migrationLoggerService;
    }

    public Set<String> getCmTypeSet() {
        return cmTypeSet;
    }

    public void setCmTypeSet(Set<String> cmTypeSet) {
        this.cmTypeSet = cmTypeSet;
    }

    public Set<String> getAcBusinessUnitSet() {
        return acBusinessUnitSet;
    }

    public void setAcBusinessUnitSet(Set<String> acBusinessUnitSet) {
        this.acBusinessUnitSet = acBusinessUnitSet;
    }

    public Set<String> getSecurityGroupSet() {
        return securityGroupSet;
    }

    public void setSecurityGroupSet(Set<String> securityGroupSet) {
        this.securityGroupSet = securityGroupSet;
    }

    public Set<String> getMenuItemAccessKeySet() {
        return menuItemAccessKeySet;
    }

    public void setMenuItemAccessKeySet(Set<String> menuItemAccessKeySet) {
        this.menuItemAccessKeySet = menuItemAccessKeySet;
    }
}
