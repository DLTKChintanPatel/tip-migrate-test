// LINT_TAG 1EFE8247C4F1AFFCCB8EC36F9590F0B563A0AADF3A8652BECA7B51A405A46219
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value="D365AgentServiceName")
@Scope("singleton")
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
    public String vendor = "VendorsV2";

    @JsonProperty("vendorSites")
    public String vendorSites = "VendorsV2";

    @JsonProperty("POLine")
    public String POLine = "etpoitemmasterSet";

    @JsonProperty("receiver")
    public String receiver = "etreceiverheaderSet";

    @JsonProperty("inventory")
    public String inventory = "etbatchinventorySet";

    @JsonProperty("BillOfMaterialsVersions")
    public String BillOfMaterialsVersions = "BillOfMaterialsVersionsV3";

    @JsonProperty("ProductionBillOfMaterialsLines")
    public String ProductionBillOfMaterialsLines = "ProductionBillOfMaterialsLines";

    @JsonProperty("BillOfMaterialsLines")
    public String BillOfMaterialsLines = "BillOfMaterialsLinesV3";

    @JsonProperty("ProductionOrders")
    public String ProductionOrders = "ProductionOrderHeaders";

    @JsonProperty("ReleasedProducts")
    public String ReleasedProducts = "ReleasedProductsV2";

    @JsonProperty("TTTrackingNumberGroupEntity")
    public String TTTrackingNumberGroupEntity = "TrackingNumberGroups";

    @JsonProperty("TTTrackingDimensionGroups")
    public String TTTrackingDimensionGroups = "TTTrackingDimensionGroups";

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
    public String receiverOutUpdate = "/TTUpdateQualityOrderServiceGroup/TTUpdateQualityOrderService/update";
    @JsonProperty("operationOutCreate")
    public String operationOutCreate = "/TTProductionOrderQualityOrderServiceGroup/TTProductionOrderQualityOrderService/create";
    
    @JsonProperty("operationOutUpdate")
    public String operationOutUpdate = "/TTPoductionUpdateQualityOrderServiceGroup/TTProductionUpdateQualityOrderService/update";
    
    @JsonProperty("operationOutRouteCloseStep")
    public String operationOutRouteCloseStep = "/TTProductionOrderOprNumServiceGroup/TTProductionOrderOprNumService/create";
    
    @JsonProperty("operationOutWoClose")
    public String operationOutWoClose = "/TTProductionOrderServiceGroup/TTProductionOrderService/create";

    @JsonProperty("operationIn")
    public String operationIn = "Operations";

    @JsonProperty("qualityAssociationEntity")
    public String qualityAssociationEntity = "QualityAssociations";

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

    @JsonProperty("routeVersion")
    public String routeVersion = "TT_RouteVersionV2Entity";

    @JsonProperty("routeOperation")
    public String routeOperation = "RouteOperationsV2";

    @JsonProperty("ttRouteOperationPropertiesResourceRequirementEntity")
    public String ttRouteOperationPropertiesResourceRequirementEntity = "TTQMSRouteOperationPropertiesResourceRequirements";

    @JsonProperty("ttResourceEntity")
    public String ttResourceEntity = "TTResources";

    @JsonProperty("receiverStock")
    public String receiverStock = "TTVendPackingSlipLine";

    @JsonProperty("tTProductionOrderPickingListEntity")
    public String tTProductionOrderPickingListEntity = "TTProductionOrderPickingLists";

    @JsonProperty("tTPickingListInventoryTransactions")
    public String tTPickingListInventoryTransactions  = "TTPickingListInventoryTransactions";

    @JsonProperty("tTReportAsFinishedInventoryTrans")
    public String tTReportAsFinishedInventoryTrans  = "TTReportAsFinishedInventoryTrans";

    @JsonProperty("purchaseOrderLinesV2")
    public String purchaseOrderLinesV2  = "PurchaseOrderLinesV2";

    @JsonProperty("purchaseOrderHeadersV2")
    public String purchaseOrderHeadersV2  = "PurchaseOrderHeadersV2";

    @JsonProperty("tTPurchaseReturnOrderHeaders")
    public String tTPurchaseReturnOrderHeaders = "TTPurchaseReturnOrderHeaders";

    @JsonProperty("tTPurchaseReturnOrderLines")
    public String tTPurchaseReturnOrderLines  = "TTPurchaseReturnOrderLines";

    @JsonProperty("productReceiptTransactions")
    public String productReceiptTransactions  = "ProductReceiptTransactions";

    @JsonProperty("qualityAssociations")
    public String qualityAssociations  = "QualityAssociations";

    @JsonProperty("tTVendPackingSlipLine")
    public String tTVendPackingSlipLine  = "TTVendPackingSlipLine";

    @JsonProperty("tTVendPackingSlipJours")
    public String tTVendPackingSlipJours  = "TTVendPackingSlipJours";

    @JsonProperty("tTQualityAssociationEntity")
    public String tTQualityAssociationEntity = "QualityAssociations";
    
    @JsonProperty("tTPurchaseOrderLineNotes")
    public String tTPurchaseOrderLineNotes = "TT_Lines_Notes";
}
