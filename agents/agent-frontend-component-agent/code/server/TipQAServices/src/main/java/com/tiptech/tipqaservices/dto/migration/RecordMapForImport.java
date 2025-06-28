// LINT_TAG 5EC0EC2C615AC509AC740887EC6EE174D5DE098F394087F76376D8FC049C8F27
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.FmeProcessReport;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClassCode;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GInspSkillClass;
import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import com.tiptech.tipqadatamodel.domain.GNotificationTemplate;
import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GStandardDisp;
import com.tiptech.tipqadatamodel.domain.GStandardText;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtToolFamily;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcTaskCode;
import com.tiptech.tipqadatamodel.domain.NcTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.RskPotAreaOfImpact;
import com.tiptech.tipqadatamodel.domain.RskProcessReport;
import com.tiptech.tipqadatamodel.domain.SrQICCodes;
import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmRoomSetup;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmSurveyFreq;
import com.tiptech.tipqadatamodel.domain.TmTrainingMethod;
import com.tiptech.tipqadatamodel.domain.TmTrainingType;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

public class RecordMapForImport {
    private Map<String, RecordAndStatus<GNotificationTemplate>> notificationTemplateMap = new HashMap<>();
    private Map<String, RecordAndStatus<GApprGroups>> approvalGroupsMap = new HashMap<>();
    private Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> gTaskPlanTempMap = new HashMap<>();
    private Map<String, RecordAndStatus<ApqProcessReport>> apqProcessRptMap = new HashMap<>();
    private Map<String, RecordAndStatus<CustomElementDTO>> customElementMap = new HashMap<>();
    private Map<String, RecordAndStatus<DmTypeMigrationDTO>> dmTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<DmProcessReport>> dmProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<DmCategory>> dmCategoryMap = new HashMap<>();
    private Map<String, RecordAndStatus<GTaskCode>> gTaskCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GtTypeMigrationDTO>> gtTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GProcessCodes>> processCodesMap = new HashMap<>();
    private Map<String, RecordAndStatus<CaTypeMigrationDTO>> caTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GStandardText>> standardTextMap = new HashMap<>();
    private Map<String, RecordAndStatus<GCategory>> categoryCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GCauseCodes>> causeCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GCaCode>> correctCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GDefectLocation>> defectLocationMap = new HashMap<>();
    private Map<String, RecordAndStatus<GFactoryCode>> factoryCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<CaTaskPlanTemplateUpper>> caTaskPlanTempMap = new HashMap<>();
    private Map<String, RecordAndStatus<CaProcessReport>> caProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<GtToolFamily>> gtToolFamilyMap = new HashMap<>();
    private Map<String, RecordAndStatus<IpTypeMigrationDTO>> ipTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GOperationStatus>> gOperationStatusMap = new HashMap<>();
    private Map<String, RecordAndStatus<SrValidStatus>> supplierStatusMap = new HashMap<>();
    private Map<String, RecordAndStatus<AmTypeMigrationDTO>> amTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChCustomerType>> chCustomerTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChEventLocation>> chEventLocationMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChProcessReport>> chProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChProductGroup>> chProductGroupMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChProductSubgroup>> chProductSubgroupMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChSource>> chSourceMap = new HashMap<>();
    private Map<String, RecordAndStatus<GAutoLevel>> gAutoLevelMap = new HashMap<>();
    private Map<String, RecordAndStatus<GSamplePlanMigrationDTO>> gSamplePlanMap = new HashMap<>();
    private Map<String, RecordAndStatus<GSampleLevelMigrationDTO>> gSampleLevelMap = new HashMap<>();
    private Map<String, RecordAndStatus<GDefectCodes>> defectCodesMap = new HashMap<>();
    private Map<String, RecordAndStatus<GClassCode>> classCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GComplaintCode>> complaintCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GDispCodes>> dispCodesMap = new HashMap<>();
    private Map<String, RecordAndStatus<GProgramCode>> programCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GLocationCodes>> locationCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GStandardDisp>> standardDispMap = new HashMap<>();
    private Map<String, RecordAndStatus<NcProcessReport>> ncProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<SrQICCodes>> srQicCodesMap = new HashMap<>();
    private Map<String, RecordAndStatus<FmeProcessReport>> fmeProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<NcTaskPlanTemplateUpper>> ncTaskPlanMap = new HashMap<>();
    private Map<String, RecordAndStatus<NcTaskCode>> ncTaskCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GInspSkillClass>> skillClassMap = new HashMap<>();
    private Map<String, RecordAndStatus<SkillLevelMigrationDTO>> skillLevelMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmTrainingType>> trainingTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmTrainingMethod>> trainingMethodMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmRoomSetup>> roomSetupMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmCourseTemplates>> courseTemplatesMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmSurveyFreq>> surveyFreqMap = new HashMap<>();
    private Map<String, RecordAndStatus<ChTypeMigrationDTO>> chTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GCountryCode>> countryCodeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GManufacturerMigrationDTO>> manufacturerMap = new HashMap<>();
    private Map<String, RecordAndStatus<NcTypeMigrationDTO>> ncTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<GSetupDTO>> gSetupTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<TmSetup>> tmParameterMap = new HashMap<>();
    private Map<String, RecordAndStatus<SaveImSetupRequestDTO>> tcmParameterMap = new HashMap<>();
    private Map<String, RecordAndStatus<FmeTypeMigrationDTO>> fmeTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<RiParameterMigrationDTO>> riParameterMap = new HashMap<>();
    private Map<String, RecordAndStatus<SrCategoryMigrationDTO>> srCategoryMap = new HashMap<>();
    private Map<String, RecordAndStatus<IpSetupUpdateRequestDTO>> ipParameterMap = new HashMap<>();
    private Map<String, RecordAndStatus<SnSetupDTO>> snSetupMap = new HashMap<>();
    private Map<String, RecordAndStatus<GtStockRoom>> gtStockRoomMap = new HashMap<>();
    private Map<String, RecordAndStatus<SpcSetupDTO>> spcParameterMap = new HashMap<>();
    private Map<String, RecordAndStatus<RskTypeMigrationDTO>> rskTypeMap = new HashMap<>();
    private Map<String, RecordAndStatus<RskProcessReport>> rskProcessReportMap = new HashMap<>();
    private Map<String, RecordAndStatus<RskPotAreaOfImpact>> rskPotAreaOfImpactMap = new HashMap<>();

    private static <T> RecordAndStatus<T> getDefaultRecordValue(T record) {
        return new RecordAndStatus<>(record);
    }

    public static <T> Map<String, RecordAndStatus<T>> convertToListToRecordMap(List<T> list, Function<T, String> getKey) {
        if(list != null && !list.isEmpty()) {
            Map<String, RecordAndStatus<T>> map = new HashMap<>();
            for(T record: list) {
                map.put(getKey.apply(record), getDefaultRecordValue(record));
            }
            return map;
        }
        return new HashMap<>();
    }

    public static <T> Map<String, RecordAndStatus<T>> convertToObjtToRecordMap(T obj, Function<T, String> getKey) {
        if(obj != null) {
            Map<String, RecordAndStatus<T>> map = new HashMap<>();
            map.put(getKey.apply(obj), getDefaultRecordValue(obj));
            return map;
        }
        return new HashMap<>();
    }

    public Map<String, RecordAndStatus<GNotificationTemplate>> getNotificationTemplateMap() {
        return notificationTemplateMap;
    }

    public void setNotificationTemplateMap(Map<String, RecordAndStatus<GNotificationTemplate>> notificationTemplateMap) {
        this.notificationTemplateMap = notificationTemplateMap;
    }

    public Map<String, RecordAndStatus<GApprGroups>> getApprovalGroupsMap() {
        return approvalGroupsMap;
    }

    public void setApprovalGroupsMap(Map<String, RecordAndStatus<GApprGroups>> approvalGroupsMap) {
        this.approvalGroupsMap = approvalGroupsMap;
    }

    public Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> getgTaskPlanTempMap() {
        return gTaskPlanTempMap;
    }

    public void setgTaskPlanTempMap(Map<String, RecordAndStatus<GTaskPlanTemplateUpper>> gTaskPlanTempMap) {
        this.gTaskPlanTempMap = gTaskPlanTempMap;
    }

    public Map<String, RecordAndStatus<ApqProcessReport>> getApqProcessRptMap() {
        return apqProcessRptMap;
    }

    public void setApqProcessRptMap(Map<String, RecordAndStatus<ApqProcessReport>> apqProcessRptMap) {
        this.apqProcessRptMap = apqProcessRptMap;
    }

    public Map<String, RecordAndStatus<CustomElementDTO>> getCustomElementMap() {
        return customElementMap;
    }

    public void setCustomElementMap(Map<String, RecordAndStatus<CustomElementDTO>> customElementMap) {
        this.customElementMap = customElementMap;
    }

    public Map<String, RecordAndStatus<DmTypeMigrationDTO>> getDmTypeMap() {
        return dmTypeMap;
    }

    public void setDmTypeMap(Map<String, RecordAndStatus<DmTypeMigrationDTO>> dmTypeMap) {
        this.dmTypeMap = dmTypeMap;
    }

    public Map<String, RecordAndStatus<DmProcessReport>> getDmProcessReportMap() {
        return dmProcessReportMap;
    }

    public void setDmProcessReportMap(Map<String, RecordAndStatus<DmProcessReport>> dmProcessReportMap) {
        this.dmProcessReportMap = dmProcessReportMap;
    }

    public Map<String, RecordAndStatus<DmCategory>> getDmCategoryMap() {
        return dmCategoryMap;
    }

    public void setDmCategoryMap(Map<String, RecordAndStatus<DmCategory>> dmCategoryMap) {
        this.dmCategoryMap = dmCategoryMap;
    }

    public Map<String, RecordAndStatus<GTaskCode>> getgTaskCodeMap() {
        return gTaskCodeMap;
    }

    public void setgTaskCodeMap(Map<String, RecordAndStatus<GTaskCode>> gTaskCodeMap) {
        this.gTaskCodeMap = gTaskCodeMap;
    }

    public Map<String, RecordAndStatus<GtTypeMigrationDTO>> getGtTypeMap() {
        return gtTypeMap;
    }

    public void setGtTypeMap(Map<String, RecordAndStatus<GtTypeMigrationDTO>> gtTypeMap) {
        this.gtTypeMap = gtTypeMap;
    }

    public Map<String, RecordAndStatus<GProcessCodes>> getProcessCodesMap() {
        return processCodesMap;
    }

    public void setProcessCodesMap(Map<String, RecordAndStatus<GProcessCodes>> processCodesMap) {
        this.processCodesMap = processCodesMap;
    }

    public Map<String, RecordAndStatus<CaTypeMigrationDTO>> getCaTypeMap() {
        return caTypeMap;
    }

    public void setCaTypeMap(Map<String, RecordAndStatus<CaTypeMigrationDTO>> caTypeMap) {
        this.caTypeMap = caTypeMap;
    }

    public Map<String, RecordAndStatus<GStandardText>> getStandardTextMap() {
        return standardTextMap;
    }

    public void setStandardTextMap(Map<String, RecordAndStatus<GStandardText>> standardTextMap) {
        this.standardTextMap = standardTextMap;
    }

    public Map<String, RecordAndStatus<GCategory>> getCategoryCodeMap() {
        return categoryCodeMap;
    }

    public void setCategoryCodeMap(Map<String, RecordAndStatus<GCategory>> categoryCodeMap) {
        this.categoryCodeMap = categoryCodeMap;
    }

    public Map<String, RecordAndStatus<GCauseCodes>> getCauseCodeMap() {
        return causeCodeMap;
    }

    public void setCauseCodeMap(Map<String, RecordAndStatus<GCauseCodes>> causeCodeMap) {
        this.causeCodeMap = causeCodeMap;
    }

    public Map<String, RecordAndStatus<GCaCode>> getCorrectCodeMap() {
        return correctCodeMap;
    }

    public void setCorrectCodeMap(Map<String, RecordAndStatus<GCaCode>> correctCodeMap) {
        this.correctCodeMap = correctCodeMap;
    }

    public Map<String, RecordAndStatus<GDefectLocation>> getDefectLocationMap() {
        return defectLocationMap;
    }

    public void setDefectLocationMap(Map<String, RecordAndStatus<GDefectLocation>> defectLocationMap) {
        this.defectLocationMap = defectLocationMap;
    }

    public Map<String, RecordAndStatus<GFactoryCode>> getFactoryCodeMap() {
        return factoryCodeMap;
    }

    public void setFactoryCodeMap(Map<String, RecordAndStatus<GFactoryCode>> factoryCodeMap) {
        this.factoryCodeMap = factoryCodeMap;
    }

    public Map<String, RecordAndStatus<CaTaskPlanTemplateUpper>> getCaTaskPlanTempMap() {
        return caTaskPlanTempMap;
    }

    public void setCaTaskPlanTempMap(Map<String, RecordAndStatus<CaTaskPlanTemplateUpper>> caTaskPlanTempMap) {
        this.caTaskPlanTempMap = caTaskPlanTempMap;
    }

    public Map<String, RecordAndStatus<CaProcessReport>> getCaProcessReportMap() {
        return caProcessReportMap;
    }

    public void setCaProcessReportMap(Map<String, RecordAndStatus<CaProcessReport>> caProcessReportMap) {
        this.caProcessReportMap = caProcessReportMap;
    }

    public Map<String, RecordAndStatus<GtToolFamily>> getGtToolFamilyMap() {
        return gtToolFamilyMap;
    }

    public void setGtToolFamilyMap(Map<String, RecordAndStatus<GtToolFamily>> gtToolFamilyMap) {
        this.gtToolFamilyMap = gtToolFamilyMap;
    }

    public Map<String, RecordAndStatus<IpTypeMigrationDTO>> getIpTypeMap() {
        return ipTypeMap;
    }

    public void setIpTypeMap(Map<String, RecordAndStatus<IpTypeMigrationDTO>> ipTypeMap) {
        this.ipTypeMap = ipTypeMap;
    }

    public Map<String, RecordAndStatus<GOperationStatus>> getgOperationStatusMap() {
        return gOperationStatusMap;
    }

    public void setgOperationStatusMap(Map<String, RecordAndStatus<GOperationStatus>> gOperationStatusMap) {
        this.gOperationStatusMap = gOperationStatusMap;
    }

    public Map<String, RecordAndStatus<SrValidStatus>> getSupplierStatusMap() {
        return supplierStatusMap;
    }

    public void setSupplierStatusMap(Map<String, RecordAndStatus<SrValidStatus>> supplierStatusMap) {
        this.supplierStatusMap = supplierStatusMap;
    }

    public Map<String, RecordAndStatus<AmTypeMigrationDTO>> getAmTypeMap() {
        return amTypeMap;
    }

    public void setAmTypeMap(Map<String, RecordAndStatus<AmTypeMigrationDTO>> amTypeMap) {
        this.amTypeMap = amTypeMap;
    }

    public Map<String, RecordAndStatus<ChCustomerType>> getChCustomerTypeMap() {
        return chCustomerTypeMap;
    }

    public void setChCustomerTypeMap(Map<String, RecordAndStatus<ChCustomerType>> chCustomerTypeMap) {
        this.chCustomerTypeMap = chCustomerTypeMap;
    }

    public Map<String, RecordAndStatus<ChEventLocation>> getChEventLocationMap() {
        return chEventLocationMap;
    }

    public void setChEventLocationMap(Map<String, RecordAndStatus<ChEventLocation>> chEventLocationMap) {
        this.chEventLocationMap = chEventLocationMap;
    }

    public Map<String, RecordAndStatus<ChProcessReport>> getChProcessReportMap() {
        return chProcessReportMap;
    }

    public void setChProcessReportMap(Map<String, RecordAndStatus<ChProcessReport>> chProcessReportMap) {
        this.chProcessReportMap = chProcessReportMap;
    }

    public Map<String, RecordAndStatus<ChProductGroup>> getChProductGroupMap() {
        return chProductGroupMap;
    }

    public void setChProductGroupMap(Map<String, RecordAndStatus<ChProductGroup>> chProductGroupMap) {
        this.chProductGroupMap = chProductGroupMap;
    }

    public Map<String, RecordAndStatus<ChProductSubgroup>> getChProductSubgroupMap() {
        return chProductSubgroupMap;
    }

    public void setChProductSubgroupMap(Map<String, RecordAndStatus<ChProductSubgroup>> chProductSubgroupMap) {
        this.chProductSubgroupMap = chProductSubgroupMap;
    }

    public Map<String, RecordAndStatus<ChSource>> getChSourceMap() {
        return chSourceMap;
    }

    public void setChSourceMap(Map<String, RecordAndStatus<ChSource>> chSourceMap) {
        this.chSourceMap = chSourceMap;
    }

    public Map<String, RecordAndStatus<GAutoLevel>> getgAutoLevelMap() {
        return gAutoLevelMap;
    }

    public void setgAutoLevelMap(Map<String, RecordAndStatus<GAutoLevel>> gAutoLevelMap) {
        this.gAutoLevelMap = gAutoLevelMap;
    }

    public Map<String, RecordAndStatus<GSamplePlanMigrationDTO>> getgSamplePlanMap() {
        return gSamplePlanMap;
    }

    public void setgSamplePlanMap(Map<String, RecordAndStatus<GSamplePlanMigrationDTO>> gSamplePlanMap) {
        this.gSamplePlanMap = gSamplePlanMap;
    }

    public Map<String, RecordAndStatus<GSampleLevelMigrationDTO>> getgSampleLevelMap() {
        return gSampleLevelMap;
    }

    public void setgSampleLevelMap(Map<String, RecordAndStatus<GSampleLevelMigrationDTO>> gSampleLevelMap) {
        this.gSampleLevelMap = gSampleLevelMap;
    }

    public Map<String, RecordAndStatus<GDefectCodes>> getDefectCodesMap() {
        return defectCodesMap;
    }

    public void setDefectCodesMap(Map<String, RecordAndStatus<GDefectCodes>> defectCodesMap) {
        this.defectCodesMap = defectCodesMap;
    }

    public Map<String, RecordAndStatus<GClassCode>> getClassCodeMap() {
        return classCodeMap;
    }

    public void setClassCodeMap(Map<String, RecordAndStatus<GClassCode>> classCodeMap) {
        this.classCodeMap = classCodeMap;
    }

    public Map<String, RecordAndStatus<GComplaintCode>> getComplaintCodeMap() {
        return complaintCodeMap;
    }

    public void setComplaintCodeMap(Map<String, RecordAndStatus<GComplaintCode>> complaintCodeMap) {
        this.complaintCodeMap = complaintCodeMap;
    }

    public Map<String, RecordAndStatus<GDispCodes>> getDispCodesMap() {
        return dispCodesMap;
    }

    public void setDispCodesMap(Map<String, RecordAndStatus<GDispCodes>> dispCodesMap) {
        this.dispCodesMap = dispCodesMap;
    }

    public Map<String, RecordAndStatus<GProgramCode>> getProgramCodeMap() {
        return programCodeMap;
    }

    public void setProgramCodeMap(Map<String, RecordAndStatus<GProgramCode>> programCodeMap) {
        this.programCodeMap = programCodeMap;
    }

    public Map<String, RecordAndStatus<GLocationCodes>> getLocationCodeMap() {
        return locationCodeMap;
    }

    public void setLocationCodeMap(Map<String, RecordAndStatus<GLocationCodes>> locationCodeMap) {
        this.locationCodeMap = locationCodeMap;
    }

    public Map<String, RecordAndStatus<GStandardDisp>> getStandardDispMap() {
        return standardDispMap;
    }

    public void setStandardDispMap(Map<String, RecordAndStatus<GStandardDisp>> standardDispMap) {
        this.standardDispMap = standardDispMap;
    }

    public Map<String, RecordAndStatus<NcProcessReport>> getNcProcessReportMap() {
        return ncProcessReportMap;
    }

    public void setNcProcessReportMap(Map<String, RecordAndStatus<NcProcessReport>> ncProcessReportMap) {
        this.ncProcessReportMap = ncProcessReportMap;
    }

    public Map<String, RecordAndStatus<SrQICCodes>> getSrQicCodesMap() {
        return srQicCodesMap;
    }

    public void setSrQicCodesMap(Map<String, RecordAndStatus<SrQICCodes>> srQicCodesMap) {
        this.srQicCodesMap = srQicCodesMap;
    }

    public Map<String, RecordAndStatus<FmeProcessReport>> getFmeProcessReportMap() {
        return fmeProcessReportMap;
    }

    public void setFmeProcessReportMap(Map<String, RecordAndStatus<FmeProcessReport>> fmeProcessReportMap) {
        this.fmeProcessReportMap = fmeProcessReportMap;
    }

    public Map<String, RecordAndStatus<NcTaskPlanTemplateUpper>> getNcTaskPlanMap() {
        return ncTaskPlanMap;
    }

    public void setNcTaskPlanMap(Map<String, RecordAndStatus<NcTaskPlanTemplateUpper>> ncTaskPlanMap) {
        this.ncTaskPlanMap = ncTaskPlanMap;
    }

    public Map<String, RecordAndStatus<NcTaskCode>> getNcTaskCodeMap() {
        return ncTaskCodeMap;
    }

    public void setNcTaskCodeMap(Map<String, RecordAndStatus<NcTaskCode>> ncTaskCodeMap) {
        this.ncTaskCodeMap = ncTaskCodeMap;
    }

    public Map<String, RecordAndStatus<GInspSkillClass>> getSkillClassMap() {
        return skillClassMap;
    }

    public void setSkillClassMap(Map<String, RecordAndStatus<GInspSkillClass>> skillClassMap) {
        this.skillClassMap = skillClassMap;
    }

    public Map<String, RecordAndStatus<SkillLevelMigrationDTO>> getSkillLevelMap() {
        return skillLevelMap;
    }

    public void setSkillLevelMap(Map<String, RecordAndStatus<SkillLevelMigrationDTO>> skillLevelMap) {
        this.skillLevelMap = skillLevelMap;
    }

    public Map<String, RecordAndStatus<TmTrainingType>> getTrainingTypeMap() {
        return trainingTypeMap;
    }

    public void setTrainingTypeMap(Map<String, RecordAndStatus<TmTrainingType>> trainingTypeMap) {
        this.trainingTypeMap = trainingTypeMap;
    }

    public Map<String, RecordAndStatus<TmTrainingMethod>> getTrainingMethodMap() {
        return trainingMethodMap;
    }

    public void setTrainingMethodMap(Map<String, RecordAndStatus<TmTrainingMethod>> trainingMethodMap) {
        this.trainingMethodMap = trainingMethodMap;
    }

    public Map<String, RecordAndStatus<TmRoomSetup>> getRoomSetupMap() {
        return roomSetupMap;
    }

    public void setRoomSetupMap(Map<String, RecordAndStatus<TmRoomSetup>> roomSetupMap) {
        this.roomSetupMap = roomSetupMap;
    }

    public Map<String, RecordAndStatus<TmCourseTemplates>> getCourseTemplatesMap() {
        return courseTemplatesMap;
    }

    public void setCourseTemplatesMap(Map<String, RecordAndStatus<TmCourseTemplates>> courseTemplatesMap) {
        this.courseTemplatesMap = courseTemplatesMap;
    }

    public Map<String, RecordAndStatus<TmSurveyFreq>> getSurveyFreqMap() {
        return surveyFreqMap;
    }

    public void setSurveyFreqMap(Map<String, RecordAndStatus<TmSurveyFreq>> surveyFreqMap) {
        this.surveyFreqMap = surveyFreqMap;
    }

    public Map<String, RecordAndStatus<ChTypeMigrationDTO>> getChTypeMap() {
        return chTypeMap;
    }

    public void setChTypeMap(Map<String, RecordAndStatus<ChTypeMigrationDTO>> chTypeMap) {
        this.chTypeMap = chTypeMap;
    }

    public Map<String, RecordAndStatus<GCountryCode>> getCountryCodeMap() {
        return countryCodeMap;
    }

    public void setCountryCodeMap(Map<String, RecordAndStatus<GCountryCode>> countryCodeMap) {
        this.countryCodeMap = countryCodeMap;
    }

    public Map<String, RecordAndStatus<GManufacturerMigrationDTO>> getManufacturerMap() {
        return manufacturerMap;
    }

    public void setManufacturerMap(Map<String, RecordAndStatus<GManufacturerMigrationDTO>> manufacturerMap) {
        this.manufacturerMap = manufacturerMap;
    }

    public Map<String, RecordAndStatus<NcTypeMigrationDTO>> getNcTypeMap() {
        return ncTypeMap;
    }

    public void setNcTypeMap(Map<String, RecordAndStatus<NcTypeMigrationDTO>> ncTypeMap) {
        this.ncTypeMap = ncTypeMap;
    }

    public Map<String, RecordAndStatus<GSetupDTO>> getgSetupTypeMap() {
        return gSetupTypeMap;
    }

    public void setgSetupTypeMap(Map<String, RecordAndStatus<GSetupDTO>> gSetupTypeMap) {
        this.gSetupTypeMap = gSetupTypeMap;
    }

    public Map<String, RecordAndStatus<TmSetup>> getTmParameterMap() {
        return tmParameterMap;
    }

    public void setTmParameterMap(Map<String, RecordAndStatus<TmSetup>> tmParameterMap) {
        this.tmParameterMap = tmParameterMap;
    }

    public Map<String, RecordAndStatus<SaveImSetupRequestDTO>> getTcmParameterMap() {
        return tcmParameterMap;
    }

    public void setTcmParameterMap(Map<String, RecordAndStatus<SaveImSetupRequestDTO>> tcmParameterMap) {
        this.tcmParameterMap = tcmParameterMap;
    }

    public Map<String, RecordAndStatus<FmeTypeMigrationDTO>> getFmeTypeMap() {
        return fmeTypeMap;
    }

    public void setFmeTypeMap(Map<String, RecordAndStatus<FmeTypeMigrationDTO>> fmeTypeMap) {
        this.fmeTypeMap = fmeTypeMap;
    }

    public Map<String, RecordAndStatus<RiParameterMigrationDTO>> getRiParameterMap() {
        return riParameterMap;
    }

    public void setRiParameterMap(Map<String, RecordAndStatus<RiParameterMigrationDTO>> riParameterMap) {
        this.riParameterMap = riParameterMap;
    }

    public Map<String, RecordAndStatus<SrCategoryMigrationDTO>> getSrCategoryMap() {
        return srCategoryMap;
    }

    public void setSrCategoryMap(Map<String, RecordAndStatus<SrCategoryMigrationDTO>> srCategoryMap) {
        this.srCategoryMap = srCategoryMap;
    }

    public Map<String, RecordAndStatus<IpSetupUpdateRequestDTO>> getIpParameterMap() {
        return ipParameterMap;
    }

    public void setIpParameterMap(Map<String, RecordAndStatus<IpSetupUpdateRequestDTO>> ipParameterMap) {
        this.ipParameterMap = ipParameterMap;
    }

    public Map<String, RecordAndStatus<SnSetupDTO>> getSnSetupMap() {
        return snSetupMap;
    }

    public void setSnSetupMap(Map<String, RecordAndStatus<SnSetupDTO>> snSetupMap) {
        this.snSetupMap = snSetupMap;
    }

    public Map<String, RecordAndStatus<GtStockRoom>> getGtStockRoomMap() {
        return gtStockRoomMap;
    }

    public void setGtStockRoomMap(Map<String, RecordAndStatus<GtStockRoom>> gtStockRoomMap) {
        this.gtStockRoomMap = gtStockRoomMap;
    }

    public Map<String, RecordAndStatus<SpcSetupDTO>> getSpcParameterMap() {
        return spcParameterMap;
    }

    public void setSpcParameterMap(Map<String, RecordAndStatus<SpcSetupDTO>> spcParameterMap) {
        this.spcParameterMap = spcParameterMap;
    }

    public Map<String, RecordAndStatus<RskTypeMigrationDTO>> getRskTypeMap() {
        return rskTypeMap;
    }

    public void setRskTypeMap(Map<String, RecordAndStatus<RskTypeMigrationDTO>> rskTypeMap) {
        this.rskTypeMap = rskTypeMap;
    }

    public Map<String, RecordAndStatus<RskProcessReport>> getRskProcessReportMap() {
        return rskProcessReportMap;
    }

    public void setRskProcessReportMap(Map<String, RecordAndStatus<RskProcessReport>> rskProcessReportMap) {
        this.rskProcessReportMap = rskProcessReportMap;
    }

    public Map<String, RecordAndStatus<RskPotAreaOfImpact>> getRskPotAreaOfImpactMap() {
        return rskPotAreaOfImpactMap;
    }

    public void setRskPotAreaOfImpactMap(Map<String, RecordAndStatus<RskPotAreaOfImpact>> rskPotAreaOfImpactMap) {
        this.rskPotAreaOfImpactMap = rskPotAreaOfImpactMap;
    }
}
