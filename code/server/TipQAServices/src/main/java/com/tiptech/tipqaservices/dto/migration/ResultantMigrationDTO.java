// LINT_TAG FFB293578DC89A9EF11CC347687C4FBD1F51BB8FE39BF77733DBB37BDD9D583A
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
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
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
import com.tiptech.tipqadatamodel.dto.BusinessUnitDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import com.tiptech.tipqaservices.dto.GApprGroupMigrationDTO;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;

import java.util.ArrayList;
import java.util.List;

public class ResultantMigrationDTO {
    private List<GNotificationTemplate> notificationTemplateList = new ArrayList<>();
    private List<GTaskCode> gTaskCodeList = new ArrayList<>();
    private List<GCauseCodes> gCauseCodesList = new ArrayList<>();
    private List<GComplaintCode> gComplaintCodeList = new ArrayList<>();
    private List<GCategory> gCategoryList = new ArrayList<>();
    private List<GCaCode> gCaCodeList = new ArrayList<>();
    private List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList = new ArrayList<>();
    private List<GDefectLocation> gDefectLocationList = new ArrayList<>();
    private List<GApprGroups> apprGroupList = new ArrayList<>();
    private List<GApprGroupsToLoginRel> apprGroupsToLoginRelList = new ArrayList<>();
    private List<DmCategory> dmCategoryList = new ArrayList<>();
    private List<DmProcessReport> dmProcessReportList = new ArrayList<>();
    private List<GDefectCodes> defectCodesList = new ArrayList<>();
    private List<GClassCode> classCodeList = new ArrayList<>();
    private List<GAutoLevel> gAutoLevelList = new ArrayList<>();
    private List<GSampleLevelMigrationDTO> gSampleLevelList = new ArrayList<>();
    private List<GAqlSampleMigrationDTO> gAqlSampleList = new ArrayList<>();
    private List<GSamplePlanMigrationDTO> gSamplePlanList = new ArrayList<>();
    private List<GOperationStatus> gOperationStatusList = new ArrayList<>();
    private List<ChSource> chSourceCodeList = new ArrayList<>();
    private List<SrQICCodes> srQicCodeList = new ArrayList<>();
    private List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = new ArrayList<>();
    private List<GProcessCodes> gProcessCodesList = new ArrayList<>();
    private List<GStandardText> gStandardTextList = new ArrayList<>();
    private List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList = new ArrayList<>();
    private List<GtToolFamily> gtToolFamilyList = new ArrayList<>();
    private List<GtStockRoom> gtStockRoomList = new ArrayList<>();
    private List<CaProcessReport> caProcessReportList = new ArrayList<>();
    private List<MigrationAttachmentDTO> attachments = new ArrayList<>();
    private List<ApqProcessReport> apqProcessReportList = new ArrayList<>();
    private List<GFactoryCode> gFactoryCodeList = new ArrayList<>();
    private List<CustomElementDTO> customElementsList = new ArrayList<>();
    private List<DmTypeMigrationDTO> dmTypeList = new ArrayList<>();
    private List<ApqTypeMigrationDTO> apqTypeList = new ArrayList<>();
    private List<GtTypeMigrationDTO> gtTypeList = new ArrayList<>();
    private List<CaTypeMigrationDTO> caTypeList = new ArrayList<>();
    private List<IpTypeMigrationDTO> ipTypeList = new ArrayList<>();
    private List<SrValidStatus> supplierStatusList = new ArrayList<>();
    private List<AmTypeMigrationDTO> amTypeList = new ArrayList<>();
    private List<ChCustomerType> chCustomerTypeList = new ArrayList<>();
    private List<ChEventLocation> chEventLocationList = new ArrayList<>();
    private List<ChProcessReport> chProcessReportList = new ArrayList<>();
    private List<ChProductGroup> chProductGroupList = new ArrayList<>();
    private List<ChProductSubgroup> chProductSubgroupList = new ArrayList<>();
    private List<GDispCodes> gDispCodesList = new ArrayList<>();
    private List<GProgramCode> gProgramCodeList = new ArrayList<>();
    private List<GLocationCodes> gLocationCodesList = new ArrayList<>();
    private List<GStandardDisp> gStandardDispList = new ArrayList<>();
    private List<NcProcessReport> ncProcessReportList = new ArrayList<>();
    private List<FmeProcessReport> fmeProcessReportList = new ArrayList<>();
    private List<NcTaskCode> ncTaskCodeList = new ArrayList<>();
    private List<GInspSkillClass> skillClassList = new ArrayList<>();
    private List<SkillLevelMigrationDTO> skillLevelList = new ArrayList<>();
    private List<TmTrainingType> tmTrainingTypeList = new ArrayList<>();
    private List<TmTrainingMethod> tmTrainingMethodList = new ArrayList<>();
    private List<TmRoomSetup> tmRoomSetupList = new ArrayList<>();
    private List<TmCourseTemplates> tmCourseTemplatesList = new ArrayList<>();
    private List<TmSurveyFreq> tmSurveyFreqList = new ArrayList<>();
    private List<ChTypeMigrationDTO> chTypeList = new ArrayList<>();
    private List<GCountryCode> countryCodeList = new ArrayList<>();
    private List<GManufacturerMigrationDTO> gManufacturerList = new ArrayList<>();
    private List<NcTypeMigrationDTO> ncTypeList = new ArrayList<>();
    private GSetupDTO acParameters;
    private TmSetup tmParameters;
    private SaveImSetupRequestDTO tcmParameters;
    private List<FmeTypeMigrationDTO> fmeTypeList = new ArrayList<>();
    private RiParameterMigrationDTO riParameters;
    private List<SrCategoryMigrationDTO> srCategoryList = new ArrayList<>();
    private IpSetupUpdateRequestDTO ipParameters;
    private List<IpSetupUpdateRequestDTO> ipParametersList;
    private SnSetupDTO snSetup;

    private List<SnSetupDTO> snSetupList;
    private SpcSetupDTO spcParameters;
    private List<RskTypeMigrationDTO> rskTypeList = new ArrayList<>();
    private List<RskProcessReport> rskProcessReportList = new ArrayList<>();
    private List<RskPotAreaOfImpact> rskPotAreaOfImpactsList = new ArrayList<>();
    private List<CmTypeMigrationDTO> cmTypeList = new ArrayList<>();

    private List<BusinessUnitDTO> acBusinessUnitList = new ArrayList<>();

    private List<TmSetup> tmSetupList = new ArrayList<>();
    private List<SaveImSetupRequestDTO> tcmParameterList = new ArrayList<>();

    private List<RiParameterMigrationDTO> riParameterList = new ArrayList<>();

    private List<SpcSetupDTO> spcParameterList = new ArrayList<>();

    private List<GApprGroupMigrationDTO> gApprGroupMigrationDTOList = new ArrayList<>();

    private List<SecurityGroupMigrationDTO> securityGroupMigrationDTOList = new ArrayList<>();

    private List<MenuItemAccessMigrationDTO> menuItemAccessMigrationDTOList = new ArrayList<>();


    public List<GNotificationTemplate> getNotificationTemplateList() {
        return notificationTemplateList;
    }

    public void setNotificationTemplateList(List<GNotificationTemplate> notificationTemplateList) {
        this.notificationTemplateList = notificationTemplateList;
    }

    public List<GTaskCode> getgTaskCodeList() {
        return gTaskCodeList;
    }

    public void setgTaskCodeList(List<GTaskCode> gTaskCodeList) {
        this.gTaskCodeList = gTaskCodeList;
    }

    public List<GCauseCodes> getgCauseCodesList() {
        return gCauseCodesList;
    }

    public void setgCauseCodesList(List<GCauseCodes> gCauseCodesList) {
        this.gCauseCodesList = gCauseCodesList;
    }

    public List<GComplaintCode> getgComplaintCodeList() {
        return gComplaintCodeList;
    }

    public void setgComplaintCodeList(List<GComplaintCode> gComplaintCodeList) {
        this.gComplaintCodeList = gComplaintCodeList;
    }

    public List<GCategory> getgCategoryList() {
        return gCategoryList;
    }

    public void setgCategoryList(List<GCategory> gCategoryList) {
        this.gCategoryList = gCategoryList;
    }

    public List<GCaCode> getgCaCodeList() {
        return gCaCodeList;
    }

    public void setgCaCodeList(List<GCaCode> gCaCodeList) {
        this.gCaCodeList = gCaCodeList;
    }

    public List<NcTaskPlanTemplateUpper> getNcTaskPlanTemplateUpperList() {
        return ncTaskPlanTemplateUpperList;
    }

    public void setNcTaskPlanTemplateUpperList(List<NcTaskPlanTemplateUpper> ncTaskPlanTemplateUpperList) {
        this.ncTaskPlanTemplateUpperList = ncTaskPlanTemplateUpperList;
    }

    public List<GDefectLocation> getgDefectLocationList() {
        return gDefectLocationList;
    }

    public void setgDefectLocationList(List<GDefectLocation> gDefectLocationList) {
        this.gDefectLocationList = gDefectLocationList;
    }

    public List<GApprGroups> getApprGroupList() {
        return apprGroupList;
    }

    public void setApprGroupList(List<GApprGroups> apprGroupList) {
        this.apprGroupList = apprGroupList;
    }

    public List<GApprGroupsToLoginRel> getApprGroupsToLoginRelList() {
        return apprGroupsToLoginRelList;
    }

    public void setApprGroupsToLoginRelList(List<GApprGroupsToLoginRel> apprGroupsToLoginRelList) {
        this.apprGroupsToLoginRelList = apprGroupsToLoginRelList;
    }

    public List<DmCategory> getDmCategoryList() {
        return dmCategoryList;
    }

    public void setDmCategoryList(List<DmCategory> dmCategoryList) {
        this.dmCategoryList = dmCategoryList;
    }

    public List<DmProcessReport> getDmProcessReportList() {
        return dmProcessReportList;
    }

    public void setDmProcessReportList(List<DmProcessReport> dmProcessReportList) {
        this.dmProcessReportList = dmProcessReportList;
    }

    public List<GDefectCodes> getDefectCodesList() {
        return defectCodesList;
    }

    public void setDefectCodesList(List<GDefectCodes> defectCodesList) {
        this.defectCodesList = defectCodesList;
    }

    public List<GClassCode> getClassCodeList() {
        return classCodeList;
    }

    public void setClassCodeList(List<GClassCode> classCodeList) {
        this.classCodeList = classCodeList;
    }

    public List<GAutoLevel> getgAutoLevelList() {
        return gAutoLevelList;
    }

    public void setgAutoLevelList(List<GAutoLevel> gAutoLevelList) {
        this.gAutoLevelList = gAutoLevelList;
    }

    public List<GSampleLevelMigrationDTO> getgSampleLevelList() {
        return gSampleLevelList;
    }

    public void setgSampleLevelList(List<GSampleLevelMigrationDTO> gSampleLevelList) {
        this.gSampleLevelList = gSampleLevelList;
    }

    public List<GAqlSampleMigrationDTO> getgAqlSampleList() {
        return gAqlSampleList;
    }

    public void setgAqlSampleList(List<GAqlSampleMigrationDTO> gAqlSampleList) {
        this.gAqlSampleList = gAqlSampleList;
    }

    public List<GSamplePlanMigrationDTO> getgSamplePlanList() {
        return gSamplePlanList;
    }

    public void setgSamplePlanList(List<GSamplePlanMigrationDTO> gSamplePlanList) {
        this.gSamplePlanList = gSamplePlanList;
    }

    public List<GOperationStatus> getgOperationStatusList() {
        return gOperationStatusList;
    }

    public void setgOperationStatusList(List<GOperationStatus> gOperationStatusList) {
        this.gOperationStatusList = gOperationStatusList;
    }

    public List<ChSource> getChSourceCodeList() {
        return chSourceCodeList;
    }

    public void setChSourceCodeList(List<ChSource> chSourceCodeList) {
        this.chSourceCodeList = chSourceCodeList;
    }

    public List<SrQICCodes> getSrQicCodeList() {
        return srQicCodeList;
    }

    public void setSrQicCodeList(List<SrQICCodes> srQicCodeList) {
        this.srQicCodeList = srQicCodeList;
    }

    public List<GTaskPlanTemplateUpper> getgTaskPlanTemplateUpperList() {
        return gTaskPlanTemplateUpperList;
    }

    public void setgTaskPlanTemplateUpperList(List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList) {
        this.gTaskPlanTemplateUpperList = gTaskPlanTemplateUpperList;
    }

    public List<GProcessCodes> getgProcessCodesList() {
        return gProcessCodesList;
    }

    public void setgProcessCodesList(List<GProcessCodes> gProcessCodesList) {
        this.gProcessCodesList = gProcessCodesList;
    }

    public List<GStandardText> getgStandardTextList() {
        return gStandardTextList;
    }

    public void setgStandardTextList(List<GStandardText> gStandardTextList) {
        this.gStandardTextList = gStandardTextList;
    }

    public List<CaTaskPlanTemplateUpper> getCaTaskPlanTemplateUpperList() {
        return caTaskPlanTemplateUpperList;
    }

    public void setCaTaskPlanTemplateUpperList(List<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperList) {
        this.caTaskPlanTemplateUpperList = caTaskPlanTemplateUpperList;
    }

    public List<GtToolFamily> getGtToolFamilyList() {
        return gtToolFamilyList;
    }

    public void setGtToolFamilyList(List<GtToolFamily> gtToolFamilyList) {
        this.gtToolFamilyList = gtToolFamilyList;
    }

    public List<GtStockRoom> getGtStockRoomList() {
        return gtStockRoomList;
    }

    public void setGtStockRoomList(List<GtStockRoom> gtStockRoomList) {
        this.gtStockRoomList = gtStockRoomList;
    }

    public List<CaProcessReport> getCaProcessReportList() {
        return caProcessReportList;
    }

    public void setCaProcessReportList(List<CaProcessReport> caProcessReportList) {
        this.caProcessReportList = caProcessReportList;
    }

    public List<MigrationAttachmentDTO> getAttachments() {
        return attachments;
    }

    public void setAttachments(List<MigrationAttachmentDTO> attachments) {
        this.attachments = attachments;
    }

    public List<ApqProcessReport> getApqProcessReportList() {
        return apqProcessReportList;
    }

    public void setApqProcessReportList(List<ApqProcessReport> apqProcessReportList) {
        this.apqProcessReportList = apqProcessReportList;
    }

    public List<CustomElementDTO> getCustomElementsList() {
        return customElementsList;
    }

    public void setCustomElementsList(List<CustomElementDTO> customElementsList) {
        this.customElementsList = customElementsList;
    }

    public List<GFactoryCode> getgFactoryCodeList() {
        return gFactoryCodeList;
    }

    public void setgFactoryCodeList(List<GFactoryCode> gFactoryCodeList) {
        this.gFactoryCodeList = gFactoryCodeList;
    }

    public List<DmTypeMigrationDTO> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<DmTypeMigrationDTO> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }

    public List<ApqTypeMigrationDTO> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<ApqTypeMigrationDTO> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }

    public List<GtTypeMigrationDTO> getGtTypeList() {
        return gtTypeList;
    }

    public void setGtTypeList(List<GtTypeMigrationDTO> gtTypeList) {
        this.gtTypeList = gtTypeList;
    }

    public List<CaTypeMigrationDTO> getCaTypeList() {
        return caTypeList;
    }

    public void setCaTypeList(List<CaTypeMigrationDTO> caTypeList) {
        this.caTypeList = caTypeList;
    }

    public List<IpTypeMigrationDTO> getIpTypeList() {
        return ipTypeList;
    }

    public void setIpTypeList(List<IpTypeMigrationDTO> ipTypeList) {
        this.ipTypeList = ipTypeList;
    }

    public List<SrValidStatus> getSupplierStatusList() {
        return supplierStatusList;
    }

    public void setSupplierStatusList(List<SrValidStatus> supplierStatusList) {
        this.supplierStatusList = supplierStatusList;
    }

    public List<AmTypeMigrationDTO> getAmTypeList() {
        return amTypeList;
    }

    public void setAmTypeList(List<AmTypeMigrationDTO> amTypeList) {
        this.amTypeList = amTypeList;
    }

    public List<ChCustomerType> getChCustomerTypeList() {
        return chCustomerTypeList;
    }

    public void setChCustomerTypeList(List<ChCustomerType> chCustomerTypeList) {
        this.chCustomerTypeList = chCustomerTypeList;
    }

    public List<ChEventLocation> getChEventLocationList() {
        return chEventLocationList;
    }

    public void setChEventLocationList(List<ChEventLocation> chEventLocationList) {
        this.chEventLocationList = chEventLocationList;
    }

    public List<ChProcessReport> getChProcessReportList() {
        return chProcessReportList;
    }

    public void setChProcessReportList(List<ChProcessReport> chProcessReportList) {
        this.chProcessReportList = chProcessReportList;
    }

    public List<ChProductGroup> getChProductGroupList() {
        return chProductGroupList;
    }

    public void setChProductGroupList(List<ChProductGroup> chProductGroupList) {
        this.chProductGroupList = chProductGroupList;
    }

    public List<ChProductSubgroup> getChProductSubgroupList() {
        return chProductSubgroupList;
    }

    public void setChProductSubgroupList(List<ChProductSubgroup> chProductSubgroupList) {
        this.chProductSubgroupList = chProductSubgroupList;
    }

    public List<GDispCodes> getgDispCodesList() {
        return gDispCodesList;
    }

    public void setgDispCodesList(List<GDispCodes> gDispCodesList) {
        this.gDispCodesList = gDispCodesList;
    }

    public List<GProgramCode> getgProgramCodeList() {
        return gProgramCodeList;
    }

    public void setgProgramCodeList(List<GProgramCode> gProgramCodeList) {
        this.gProgramCodeList = gProgramCodeList;
    }

    public List<GLocationCodes> getgLocationCodesList() {
        return gLocationCodesList;
    }

    public void setgLocationCodesList(List<GLocationCodes> gLocationCodesList) {
        this.gLocationCodesList = gLocationCodesList;
    }

    public List<GStandardDisp> getgStandardDispList() {
        return gStandardDispList;
    }

    public void setgStandardDispList(List<GStandardDisp> gStandardDispList) {
        this.gStandardDispList = gStandardDispList;
    }

    public List<NcProcessReport> getNcProcessReportList() {
        return ncProcessReportList;
    }

    public void setNcProcessReportList(List<NcProcessReport> ncProcessReportList) {
        this.ncProcessReportList = ncProcessReportList;
    }

    public List<FmeProcessReport> getFmeProcessReportList() {
        return fmeProcessReportList;
    }

    public void setFmeProcessReportList(List<FmeProcessReport> fmeProcessReportList) {
        this.fmeProcessReportList = fmeProcessReportList;
    }

    public List<NcTaskCode> getNcTaskCodeList() {
        return ncTaskCodeList;
    }

    public void setNcTaskCodeList(List<NcTaskCode> ncTaskCodeList) {
        this.ncTaskCodeList = ncTaskCodeList;
    }

    public List<GInspSkillClass> getSkillClassList() {
        return skillClassList;
    }

    public void setSkillClassList(List<GInspSkillClass> skillClassList) {
        this.skillClassList = skillClassList;
    }

    public List<SkillLevelMigrationDTO> getSkillLevelList() {
        return skillLevelList;
    }

    public void setSkillLevelList(List<SkillLevelMigrationDTO> skillLevelList) {
        this.skillLevelList = skillLevelList;
    }

    public List<TmTrainingType> getTmTrainingTypeList() {
        return tmTrainingTypeList;
    }

    public void setTmTrainingTypeList(List<TmTrainingType> tmTrainingTypeList) {
        this.tmTrainingTypeList = tmTrainingTypeList;
    }

    public List<TmTrainingMethod> getTmTrainingMethodList() {
        return tmTrainingMethodList;
    }

    public void setTmTrainingMethodList(List<TmTrainingMethod> tmTrainingMethodList) {
        this.tmTrainingMethodList = tmTrainingMethodList;
    }

    public List<TmRoomSetup> getTmRoomSetupList() {
        return tmRoomSetupList;
    }

    public void setTmRoomSetupList(List<TmRoomSetup> tmRoomSetupList) {
        this.tmRoomSetupList = tmRoomSetupList;
    }

    public List<TmCourseTemplates> getTmCourseTemplatesList() {
        return tmCourseTemplatesList;
    }

    public void setTmCourseTemplatesList(List<TmCourseTemplates> tmCourseTemplatesList) {
        this.tmCourseTemplatesList = tmCourseTemplatesList;
    }

    public List<TmSurveyFreq> getTmSurveyFreqList() {
        return tmSurveyFreqList;
    }

    public void setTmSurveyFreqList(List<TmSurveyFreq> tmSurveyFreqList) {
        this.tmSurveyFreqList = tmSurveyFreqList;
    }

    public List<ChTypeMigrationDTO> getChTypeList() {
        return chTypeList;
    }

    public void setChTypeList(List<ChTypeMigrationDTO> chTypeList) {
        this.chTypeList = chTypeList;
    }

    public List<GCountryCode> getCountryCodeList() {
        return countryCodeList;
    }

    public void setCountryCodeList(List<GCountryCode> countryCodeList) {
        this.countryCodeList = countryCodeList;
    }

    public List<GManufacturerMigrationDTO> getgManufacturerList() {
        return gManufacturerList;
    }

    public void setgManufacturerList(List<GManufacturerMigrationDTO> gManufacturerList) {
        this.gManufacturerList = gManufacturerList;
    }

    public List<NcTypeMigrationDTO> getNcTypeList() {
        return ncTypeList;
    }

    public void setNcTypeList(List<NcTypeMigrationDTO> ncTypeList) {
        this.ncTypeList = ncTypeList;
    }

    public GSetupDTO getAcParameters() {
        return acParameters;
    }

    public void setAcParameters(GSetupDTO acParameters) {
        this.acParameters = acParameters;
    }

    public TmSetup getTmParameters() {
        return tmParameters;
    }

    public void setTmParameters(TmSetup tmParameters) {
        this.tmParameters = tmParameters;
    }

    public SaveImSetupRequestDTO getTcmParameters() {
        return tcmParameters;
    }

    public void setTcmParameters(SaveImSetupRequestDTO tcmParameters) {
        this.tcmParameters = tcmParameters;
    }
    
    public List<FmeTypeMigrationDTO> getFmeTypeList() {
        return fmeTypeList;
    }

    public void setFmeTypeList(List<FmeTypeMigrationDTO> fmeTypeList) {
        this.fmeTypeList = fmeTypeList;
    }

    public RiParameterMigrationDTO getRiParameters() {
        return riParameters;
    }

    public void setRiParameters(RiParameterMigrationDTO riParameters) {
        this.riParameters = riParameters;
    }
    
    public List<SrCategoryMigrationDTO> getSrCategoryList() {
        return srCategoryList;
    }

    public void setSrCategoryList(List<SrCategoryMigrationDTO> srCategoryList) {
        this.srCategoryList = srCategoryList;
    }

    public IpSetupUpdateRequestDTO getIpParameters() {
        return ipParameters;
    }

    public void setIpParameters(IpSetupUpdateRequestDTO ipParameters) {
        this.ipParameters = ipParameters;
    }

    public SnSetupDTO getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetupDTO snSetup) {
        this.snSetup = snSetup;
    }

    public SpcSetupDTO getSpcParameters() {
        return spcParameters;
    }

    public void setSpcParameters(SpcSetupDTO spcParameters) {
        this.spcParameters = spcParameters;
    }

    public List<RskTypeMigrationDTO> getRskTypeList() {
        return rskTypeList;
    }

    public void setRskTypeList(List<RskTypeMigrationDTO> rskTypeList) {
        this.rskTypeList = rskTypeList;
    }

    public List<RskProcessReport> getRskProcessReportList() {
        return rskProcessReportList;
    }

    public void setRskProcessReportList(List<RskProcessReport> rskProcessReportList) {
        this.rskProcessReportList = rskProcessReportList;
    }

    public List<RskPotAreaOfImpact> getRskPotAreaOfImpactsList() {
        return rskPotAreaOfImpactsList;
    }

    public void setRskPotAreaOfImpactsList(List<RskPotAreaOfImpact> rskPotAreaOfImpactsList) {
        this.rskPotAreaOfImpactsList = rskPotAreaOfImpactsList;
    }

    public List<CmTypeMigrationDTO> getCmTypeList() {
        return cmTypeList;
    }

    public void setCmTypeList(List<CmTypeMigrationDTO> cmTypeList) {
        this.cmTypeList = cmTypeList;
    }

    public List<BusinessUnitDTO> getAcBusinessUnitList() {
        return acBusinessUnitList;
    }

    public void setAcBusinessUnitList(List<BusinessUnitDTO> acBusinessUnitList) {
        this.acBusinessUnitList = acBusinessUnitList;
    }

    public List<IpSetupUpdateRequestDTO> getIpParametersList() {
        return ipParametersList;
    }

    public void setIpParametersList(List<IpSetupUpdateRequestDTO> ipParametersList) {
        this.ipParametersList = ipParametersList;
    }

    public List<SnSetupDTO> getSnSetupList() {
        return snSetupList;
    }

    public void setSnSetupList(List<SnSetupDTO> snSetupList) {
        this.snSetupList = snSetupList;
    }

    public List<TmSetup> getTmSetupList() {
        return tmSetupList;
    }

    public void setTmSetupList(List<TmSetup> tmSetupList) {
        this.tmSetupList = tmSetupList;
    }

    public List<SaveImSetupRequestDTO> getTcmParameterList() {
        return tcmParameterList;
    }

    public void setTcmParameterList(List<SaveImSetupRequestDTO> tcmParameterList) {
        this.tcmParameterList = tcmParameterList;
    }

    public List<RiParameterMigrationDTO> getRiParameterList() {
        return riParameterList;
    }

    public void setRiParameterList(List<RiParameterMigrationDTO> riParameterList) {
        this.riParameterList = riParameterList;
    }

    public List<SpcSetupDTO> getSpcParameterList() {
        return spcParameterList;
    }

    public void setSpcParameterList(List<SpcSetupDTO> spcParameterList) {
        this.spcParameterList = spcParameterList;
    }

    public List<GApprGroupMigrationDTO> getgApprGroupMigrationDTOList() {
        return gApprGroupMigrationDTOList;
    }

    public void setgApprGroupMigrationDTOList(List<GApprGroupMigrationDTO> gApprGroupMigrationDTOList) {
        this.gApprGroupMigrationDTOList = gApprGroupMigrationDTOList;
    }

    public List<SecurityGroupMigrationDTO> getSecurityGroupMigrationDTOList() {
        return securityGroupMigrationDTOList;
    }

    public void setSecurityGroupMigrationDTOList(List<SecurityGroupMigrationDTO> securityGroupMigrationDTOList) {
        this.securityGroupMigrationDTOList = securityGroupMigrationDTOList;
    }

    public List<MenuItemAccessMigrationDTO> getMenuItemAccessMigrationDTOList() {
        return menuItemAccessMigrationDTOList;
    }

    public void setMenuItemAccessMigrationDTOList(List<MenuItemAccessMigrationDTO> menuItemAccessMigrationDTOList) {
        this.menuItemAccessMigrationDTOList = menuItemAccessMigrationDTOList;
    }
}
