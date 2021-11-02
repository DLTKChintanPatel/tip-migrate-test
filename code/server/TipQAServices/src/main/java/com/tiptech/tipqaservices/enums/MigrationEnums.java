// LINT_TAG BAB34E71D6D25014BDD092ED20C7EEA0C1D98C88503E1C6AA94D44DB288E87BE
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
        TcmParameters("tcmParameters"),
        FmeType("fmetypelist"),
        RiParameters("riParameters"),
        SrCategory("srcategorylist"),
        IpParameters("ipParameters"),
        SnParameters("snparameters"),
        SpcParameters("spcParameters"),
        RskType("rskTypelist"),
        RskProcessReport("rskprocessreport"),
        RskPotAreaOfImpact("rskPotAreaOfImpact");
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
