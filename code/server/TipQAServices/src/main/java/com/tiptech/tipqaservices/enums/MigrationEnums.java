// LINT_TAG 434FC0861C7E3E23208712ABFB50ABD6E59C026E0E6400C92247F757E31A0880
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
        GCountryCode("gcountrycode"),
        NcType("nctypelist"),
        AcParameters("acParameters"),
        TmParameters("tmParameters"),
        TcmParameters("tcmParameters");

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

    public enum BU_STRING {
        DFLT_AC("???"),
        ALT_AC("AcParamBu");

        private final String buString;
        BU_STRING (String buString) {
            this.buString = buString;
        }

        public String getValue() {
            return this.buString;
        }
    }
}
