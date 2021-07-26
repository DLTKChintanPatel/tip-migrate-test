// LINT_TAG 8C8B4D2FC98134F15F3F5F5FE5ADABF0BF5D2AF7E82691DF19698E0393DC7387
package com.tiptech.tipqaservices.enums;

public final class MigrationEnums {
    public enum BU_MIGRATION_OBJECTS {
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
        DmCatToAprovals("dmcattoaprovals"),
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
        CaTaskPlanTemplateLower("cataskplantemplatelower"),
        GtToolFamily("gttoolfamily"),
        GtStockRoom("gtstockroom"),
        CaProcessReport("caprocessreport"),
        AttachmentRequestDTO("attachmentrequestdto"),
        ApqProcessReport("apqprocessreport");
        private final String fileName;
        BU_MIGRATION_OBJECTS (String fileName) {
            this.fileName = fileName;
        }

        public String getFileName() {
            return this.fileName;
        }
    }
}
