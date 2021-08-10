// LINT_TAG 8E33046EE496FD69C004EB96337F01E32655E9946598530B18D6D8778CD56F68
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
        GAutoLevelMigrationDTO("gautolevelmigrationdto"),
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
        IpType("iptypelist");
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
