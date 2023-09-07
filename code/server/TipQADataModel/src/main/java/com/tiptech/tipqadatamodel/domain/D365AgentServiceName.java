// LINT_TAG 1EFE8247C4F1AFFCCB8EC36F9590F0B563A0AADF3A8652BECA7B51A405A46219
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class D365AgentServiceName {
    @JsonProperty("commodity")
    public String commodity = "etcomcodeSet";

    @JsonProperty("itemMaster")
    public String itemMaster = "etitemmasterSet";

    @JsonProperty("itemMasterReleasedProductsV2")
    public String itemMasterReleasedProductsV2 = "ReleasedProductsV2";

    @JsonProperty("itemMasterProductDefaultOrderSettingsV3")
    public String itemMasterProductDefaultOrderSettingsV3 = "ProductSpecificOrderSettingsV3";

    @JsonProperty("itemMasterTrackingDimensionGroups")
    public String itemMasterTrackingDimensionGroups = "TTTrackingDimensionGroups";

    @JsonProperty("itemMasterTrackingNumberGroupEntity")
    public String itemMasterTrackingNumberGroupEntity = "TrackingNumberGroups";

    @JsonProperty("itemMasterProductCategoryEntity")
    public String itemMasterProductCategoryEntity = "TTProductCategories";

    @JsonProperty("itemMasterProductSafetyDataSheetEntity")
    public String itemMasterProductSafetyDataSheetEntity = "ProductSafetyDataSheets";

    @JsonProperty("itemMasterQualityAssociationEntity")
    public String itemMasterQualityAssociationEntity = "QualityAssociations";

    @JsonProperty("customer")
    public String customer = "etcustomermasterSet";

    @JsonProperty("vendor")
    public String vendor = "etvendormasterSet";

    @JsonProperty("POLine")
    public String POLine = "etpoitemmasterSet";

    @JsonProperty("receiver")
    public String receiver = "etreceiverheaderSet";

    @JsonProperty("inventory")
    public String inventory = "etbatchinventorySet";

    @JsonProperty("bom")
    public String bom = "etbomheaderSet";

    @JsonProperty("project")
    public String project = "TTProjectsEntity";

    @JsonProperty("projectManagement")
    public String projectManagement = "TT_ProjectManagementTasks";

    @JsonProperty("repairOrder")
    public String repairOrder = "etrepairorderSet";

    @JsonProperty("workCenter")
    public String workCenter = "TTResources";

    @JsonProperty("routing")
    public String routing = "etrouteheaderSet";

    @JsonProperty("workOrder")
    public String workOrder = "etwoheaderSet";

    @JsonProperty("personnel")
    public String personnel = "eHRSet";
    @JsonProperty("worker")
    public String worker = "Workers";
    @JsonProperty("userToPerson")
    public String userToPerson = "PersonUsers";
    @JsonProperty("userInformation")
    public String userInformation = "SystemUsers";
    @JsonProperty("employment")
    public String employment = "EmploymentsV2";

    @JsonProperty("receiverOutCreate")
    public String receiverOutCreate = "/TTCreateQualityOrderServiceGroup/TTCreateQualityOrderService/create";

    @JsonProperty("receiverOutUpdate")
    public String receiverOutUpdate = "/TTCreateQualityOrderServiceGroup/TTCreateQualityOrderService/create";
    @JsonProperty("operationOut")
    public String operationOut = "etoperationconfirmationSet";

    @JsonProperty("operationIn")
    public String operationIn = "Operations";

    @JsonProperty("materialTransaction")
    public String materialTransaction = "etmaterialtransactSet";

    @JsonProperty("productionOrderHeaders")
    public String productionOrderHeaders = "ProductionOrderHeaders";

    @JsonProperty("productionOrderBillOfMaterialLines")
    public String productionOrderBillOfMaterialLines = "ProductionOrderBillOfMaterialLines";

    @JsonProperty("productionOrderRouteOperations")
    public String productionOrderRouteOperations = "ProductionOrderRouteOperations";

    @JsonProperty("prodOrderAttachments")
    public String prodOrderAttachments = "TT_ProdOrderAttachments";

    @JsonProperty("productionCost")
    public String productionCost = "ProductionCosts";

    @JsonProperty("releasedProductsV2")
    public String releasedProducts = "ReleasedProductsV2";
}
