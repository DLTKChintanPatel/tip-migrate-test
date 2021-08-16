// LINT_TAG D2CFEBD0D89EC7FD3DBC30549E1F32EB25D63DF6B91FBB7340E8EFFDAB78E0C9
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
        NcTaskPlanTemplateLower("nctaskplantemplatelower"),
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
        ChProductSubgroup("chproductsubgroup");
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
