// LINT_TAG 48A3CA46291750D536B62F1DAA505CC51FDC1DC7C7AF7B15E2BDF40A7EB3BD23
package com.tiptech.tipqaservices.enums;

public final class MigrationEnums {
    public enum BU_MIGRATION_OBJECTS {
        AttachmentDir("attachments"),
        GNotificationTemplate("gnotificationtemplate"),
        GTaskCode("gtaskcode"),
        GCauseCodes("gcausecodes"),
        GComplaintCode("gcomplaintcode"),
        GCategory("gcategory"),
        GCaCode("gcacode"),
        NcTaskPlanTemplateUpper("nctaskplantemplateupper"),
        GDefectLocation("gdefectlocation"),
        GApprGroups("gapprgroups"),
        GApprGroupsToLoginRel("gapprgroupstologinrel"),
        DmCategory("dmcategory"),
        DmProcessReport("dmprocessreport"),
        GDefectCodes("gdefectcodes"),
        GClassCode("gclasscode"),
        GAutoLevel("gautolevel"),
        GSampleLevelMigrationDTO("gsamplelevelmigrationdto"),
        GAqlSampleMigrationDTO("gaqlsamplemigrationdto"),
        GSamplePlanMigrationDTO("gsampleplanmigrationdto"),
        GOperationStatus("goperationstatus"),
        ChSource("chsource"),
        SrQICCodes("srqiccodes"),
        GTaskPlanTemplateUpper("gtaskplantemplateupper"),
        GProcessCodes("gprocesscodes"),
        GStandardText("gstandardtext"),
        CaTaskPlanTemplateUpper("cataskplantemplateupper"),
        GtToolFamily("gttoolfamily"),
        GtStockRoom("gtstockroom"),
        CaProcessReport("caprocessreport"),
        AttachmentRequestDTO("attachmentrequestdto"),
        ApqProcessReport("apqprocessreport"),
        GFactoryCode("gfactorycode"),
        DmType("dmTypeList"),
        CustomElementDTO("customelementsdto"),
        ApqType("apqtypelist"),
        GtType("gttypelist"),
        CaType("catypelist"),
        IpType("iptypelist"),
        SrValidStatus("supplierstatuscodes"),
        AmType("amtypelist"),
        ChCustomerType("chcustomertype"),
        ChEventLocation("cheventlocation"),
        ChProcessReport("chprocessreport"),
        ChProductGroup("chproductgroup"),
        ChProductSubgroup("chproductsubgroup"),
        GDispCodes("gdispcodes"),
        GProgramCode("gprogramcode"),
        GLocationCodes("glocationcodes"),
        GStandardDisp("gstandarddisp"),
        NcProcessReport("ncprocessreport"),
        FmeProcessReport("fmeprocessreport"),
        NcTaskCode("nctaskcode"),
        GInspSkillClass("ginspskillclass"),
        SkillLevelMigrationDTO("skilllevelmigrationdto"),
        TmTrainingType("tmtrainingtype"),
        TmTrainingMethod("tmtrainingmethod"),
        TmRoomSetup("tmroomsetup"),
        TmCourseTemplates("tmcoursetemplates"),
        TmSurveyFreq("tmsurveyfreq"),
        ChType("chtypelist"),
        GManufacturer("gmanufacturer"),
        GCountryCode("gcountrycode");
        private final String fileName;
        BU_MIGRATION_OBJECTS (String fileName) {
            this.fileName = fileName;
        }

        public String getFileName() {
            return this.fileName;
        }
    }

    public enum MigrationStatus {
        PASS,
        IN_PROGRESS,
        FAIL,
        UNVISITED
    }
}
