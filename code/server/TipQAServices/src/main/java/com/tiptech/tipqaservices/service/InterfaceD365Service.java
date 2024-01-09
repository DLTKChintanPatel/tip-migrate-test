package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.D365AgentServiceName;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
import java.util.Date;
@Service(value="InterfaceD365Service")
@Scope("singleton")
public class InterfaceD365Service extends InterfaceERPService {
    // TODO: Rest Request Related Functionality will be coded here.
    public SimpleDateFormat timeStampFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");
    public SimpleDateFormat timeStampFormatterForHost = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
    public SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd");
    private final String OUT_BOUND_STRING_PREFIX = "api/services";

    public D365RestService getD365RestService(AgentInfoDTO agentInfo) throws Exception {
        D365RestService restService = new D365RestService();

        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);

        String url = interfaceProfile.getDbConnUrl();

        restService.addAuthentication(interfaceProfile.getErpPropertiesString(), url);
        restService.setHttpServer(url); //D365 connection URL is set as DbConnUrl in database
        return restService;
    }

    public String getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE agentName, Date lastRanDate, AgentInfoDTO agentInfo) {
        return getUrlForD365Agent(agentName, lastRanDate, agentInfo, false);
    }

    public String getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE agentName, Date lastRanDate, AgentInfoDTO agentInfo, boolean useOrgIdFilter){
        return getUrlForD365Agent(agentName, lastRanDate, agentInfo, useOrgIdFilter, "dataAreaId");
    }

    public String getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE agentName, Date lastRanDate, AgentInfoDTO agentInfo, boolean useOrgIdFilter, String companyIdFieldName) {
        String url = getUrlForD365Agent(agentName, agentInfo);
        url = url.replace("%lastRanDate%", timeStampFormatter.format(lastRanDate));
        if(useOrgIdFilter) {
            url = addOrganizationIDFilter(agentInfo.getInterfaceOptions().d365ToQAOptions, url, companyIdFieldName);
        }
        return url;
    }

    private String addOrganizationIDFilter(D365ToQAOptions d365ToQAOptions, String url, String companyIdFieldName) {
        boolean isFirst = true;
        String[] organizationIDs = d365ToQAOptions.companyID.split(";");
        for (String organizationID: organizationIDs) {
            if (isFirst) {
                if(!url.contains("filter")){
                    url = url + "&$filter=(";
                } else {
                    url = url + " and (";
                }
                isFirst = false;
            } else {
                url = url + " or ";
            }
            url = url + companyIdFieldName + " eq '" + organizationID + "'";
        }
        url = url + ")";
        return url;
    }

    public String getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE agentName, AgentInfoDTO agentInfo) {
        D365AgentServiceName d365AgentServiceName = new D365AgentServiceName();
        String agentUrl = "";
        switch (agentName) {
            case PERSONNEL:
                agentUrl = d365AgentServiceName.personnel + "?sap-client=%SAP_CLIENT_ID%&$filter= Type eq '%personnelType%'  %personnelNumberFilter% and  Aedtm eq datetime'%lastRanDate%'&";
                break;
            case ROUTE_VERSION:
                agentUrl = "data/" + d365AgentServiceName.routeVersion + "?cross-company=true&$filter=IsApproved eq Microsoft.Dynamics.DataEntities.NoYes'Yes' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case ROUTE_OPERATION:
                agentUrl = "data/" + d365AgentServiceName.routeOperation + "?cross-company=true&$filter=TTModifiedDateTime_Route gt %lastRanDate%Z";
                break;
            case TT_ROUTE_OPERATION_PROPERTIES_RESOURCE_REQUIREMENT_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.ttRouteOperationPropertiesResourceRequirementEntity + "?cross-company=true&$filter=ModifiDate gt %lastRanDate%Z";
                break;
            case TT_RESOURCE_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.ttResourceEntity + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case WORKER:
                agentUrl = "data/" + d365AgentServiceName.worker + "?cross-company=true&$filter=TTModifiedDateTime_HcmWorker gt %lastRanDate%Z";
                break;
            case USER_TO_PERSON:
                agentUrl = "data/" + d365AgentServiceName.userToPerson + "?cross-company=true";
                break;
            case USER_INFORMATION:
                agentUrl = "data/" + d365AgentServiceName.userInformation + "?cross-company=true";
                break;
            case EMPLOYMENT:
                agentUrl = "data/" + d365AgentServiceName.employment + "?cross-company=true";
                break;
            case ITEM_MASTER:
                agentUrl = d365AgentServiceName.itemMaster + "?sap-client=%SAP_CLIENT_ID%&$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%' and Spras eq '%language%'&$expand=NavItemPartNo&";
                break;
            case ITEM_MASTER_RELEASED_PRODUCTS_V2:
                agentUrl = "data/" + d365AgentServiceName.itemMasterReleasedProductsV2 + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TTModifiedDateTime_InventTable gt %lastRanDate%Z";
                break;
            case ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3:
                agentUrl = "data/" + d365AgentServiceName.itemMasterProductDefaultOrderSettingsV3 + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case ITEM_MASTER_TRACKING_DIMENSION_GROUPS:
                agentUrl  = "data/" + d365AgentServiceName.itemMasterTrackingDimensionGroups + "?cross-company=true";
                break;
            case ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.itemMasterTrackingNumberGroupEntity + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case ITEM_MASTER_PRODUCT_CATEGORY_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.itemMasterProductCategoryEntity + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.itemMasterProductSafetyDataSheetEntity + "?cross-company=true";
                break;
            case ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.itemMasterQualityAssociationEntity + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case COMMODITY:
                agentUrl = d365AgentServiceName.commodity + "?sap-client=%SAP_CLIENT_ID%&$filter= %materialFilter% Spras eq '%language%'&";
                break;
            case CUSTOMER:
                agentUrl = d365AgentServiceName.customer + "?sap-client=%SAP_CLIENT_ID%&$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' &";
                break;
            case VENDOR:
                agentUrl = "data/" + d365AgentServiceName.vendor + "?cross-company=true$filter=TTModifiedDateTime_VendTable gt %lastRanDate%Z";
                break;
            case PO_LINE:
                agentUrl = d365AgentServiceName.POLine + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %companyCode% %purchaseTypeParam% and Eindt eq datetime'%lastRanDate%'&";
                break;
            case PROJECT:
                agentUrl = "data/" + d365AgentServiceName.project + "?cross-company=true&$filter=TT_ModifiedDateTime gt %lastRanDate%Z";
                break;
            case PROJECT_MANAGEMENT:
                agentUrl = "data/" + d365AgentServiceName.projectManagement + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case ROUTING:
                agentUrl = d365AgentServiceName.routing + "?sap-client=%SAP_CLIENT_ID%&$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&$expand=RouteHeaderToItem&";
                break;
            case WORK_CENTER:
                agentUrl = "data/" + d365AgentServiceName.workCenter + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case BOMUPPERSVERSIONV3:
                agentUrl =  "data/" + d365AgentServiceName.BillOfMaterialsVersions + "?cross-company=true&$filter=IsApproved eq Microsoft.Dynamics.DataEntities.NoYes'Yes' and TTModifiedDateTime_BOMVersion gt %lastRanDate%Z";
                break;
            case BOMLOWERLINESV3:
                agentUrl =  "data/" + d365AgentServiceName.BillOfMaterialsLines + "?cross-company=true&$filter=TTModifiedDateTime_BOM gt %lastRanDate%Z";
                break;
            case PRODUCTIONORDERS:
                agentUrl =  "data/" + d365AgentServiceName.ProductionOrders + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TTModifiedDateTime_ProdTable gt %lastRanDate%Z";
                break;
            case RELEASEDPRODUCTSV2:
                agentUrl =  "data/" + d365AgentServiceName.ReleasedProducts + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TTModifiedDateTime_InventTable gt %lastRanDate%Z";
                break;
            case TRACKINGNUMBERGROUPENTITY:
                agentUrl =  "data/" + d365AgentServiceName.TTTrackingNumberGroupEntity + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case TRACKINGDIMENSIONGROUPS:
                // this API has no field dataAreaId
                // TODO: the Modified_Date field is a virtual field, and MD does not allow filtering on virtual fields
                agentUrl =  "data/" + d365AgentServiceName.TTTrackingDimensionGroups + "?cross-company=true"; // &$filter=Modified_Date gt %lastRanDate%Z
                break;
            case INVENTORY:
                agentUrl = d365AgentServiceName.inventory + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' &$expand=NavInventory&";
                break;
            case RECEIVER:
                agentUrl = d365AgentServiceName.receiver + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %movementType% and Bldat eq datetime'%lastRanDate%'&$expand=NavReceiverTrace&";
                break;
            case WORK_ORDER:
                agentUrl = d365AgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOAssociation&";
                break;
            case REPAIR_ORDER:
                agentUrl = d365AgentServiceName.repairOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %repairOrderType% and Aedat eq datetime'%lastRanDate%' &";
                break;
            case RECEIVER_OUT_CREATE:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.receiverOutCreate;
                break;
            case RECEIVER_OUT_UPDATE:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.receiverOutUpdate;
                break;
            case WORK_ORDER_BOM:
                agentUrl = d365AgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavBOMWOAssociation&";
                break;
            case WORK_ORDER_PICKLIST:
                agentUrl = d365AgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOPlistAssociation&";
                break;
            case WORK_ORDER_ROUTING:
                agentUrl = d365AgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NAVWOOperations&";
                break;
            case OPERATION:
                agentUrl = "data/" + d365AgentServiceName.operationIn + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TTModifiedDateTime_RouteOprTable gt %lastRanDate%Z";
                break;
            case QUALITYASSOCIATIONENTITY:
                agentUrl = "data/" + d365AgentServiceName.qualityAssociationEntity + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case MATERIAL_TRANSACTIONS:
                agentUrl = d365AgentServiceName.materialTransaction + "?sap-client=%SAP_CLIENT_ID%";
                break;
            case PRODUCTION_ORDERS:
                agentUrl = "data/" + d365AgentServiceName.productionOrderHeaders + "?cross-company=true&$filter=TTModifiedDateTime_ProdTable gt %lastRanDate%Z";
                break;
            case PRODUCTION_BILL_OF_MAT_LINES:
                agentUrl = "data/" + d365AgentServiceName.productionOrderBillOfMaterialLines + "?cross-company=true&$filter=TTModifiedDateTime_ProdBOM gt %lastRanDate%Z";
                break;
            case PRODUCTION_ROUTE_OPERATIONS:
                agentUrl = "data/" + d365AgentServiceName.productionOrderRouteOperations + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TTModifiedDateTime_ProdRoute gt %lastRanDate%Z";
                break;
            case TT_PRODUCTION_ORDER_ATTACHMENT:
                agentUrl = "data/" + d365AgentServiceName.prodOrderAttachments + "?cross-company=true&$filter=dataAreaId eq '%companyId%'";
                break;
            case TT_PRODUCTION_COST_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.productionCost + "?cross-company=true&$filter=dataAreaId eq '%companyId%'";
                break;
            case RELEASE_PRODUCTS:
                agentUrl = "data/" + d365AgentServiceName.releasedProducts + "?cross-company=true&$filter=TTModifiedDateTime_InventTable gt %lastRanDate%Z";
                break;
            case RECEIVER_STOCK:
                agentUrl = "data/" + d365AgentServiceName.receiverStock + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case TT_PICKING_LIST_INVENTORY_TRANSACTIONS:
                agentUrl = "data/" + d365AgentServiceName.tTPickingListInventoryTransactions + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case TT_PRODUCTION_ORDER_PICKING_LIST_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.tTProductionOrderPickingListEntity + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TT_ModifiedDateTime gt %lastRanDate%Z";
                break;
            case TT_REPORT_AS_FINISHED_INVENTORY_TRANS:
                agentUrl = "data/" + d365AgentServiceName.tTReportAsFinishedInventoryTrans + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and TT_ModifiedDateTime gt %lastRanDate%Z";
                break;
            case REC_PUR_LINE_V2:
                agentUrl = "data/" + d365AgentServiceName.purchaseOrderLinesV2 + "?cross-company=true&$filter=TTModifiedDateTime_PurchLine gt %lastRanDate%Z";
                break;
            case REC_PUR_HEADER_V2:
                agentUrl = "data/" + d365AgentServiceName.purchaseOrderHeadersV2 + "?cross-company=true&$filter=TTModifiedDateTime_PurchTable gt %lastRanDate%Z";
                break;
            case REC_TRANSACTION_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.productReceiptTransactions + "?cross-company=true&$filter=TT_ModifiedDateTime gt %lastRanDate%Z";
                break;
            case REC_QUALITY_ASSO_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.qualityAssociations + "?cross-company=true&$filter=dataAreaId eq '%companyId%' and ModifiDateTime gt %lastRanDate%Z";
                break;
            case REC_VEND_RECEIPT_LINES:
                agentUrl = "data/" + d365AgentServiceName.tTVendPackingSlipLine + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case REC_VEND_RECEIPT:
                agentUrl = "data/" + d365AgentServiceName.tTVendPackingSlipJours + "?cross-company=true&$filter=ModifiedDateTime_VendPackingSlipJour gt %lastRanDate%Z";
                break;
            case PURCHASE_ORDER_HEADER_V2:
                agentUrl = "data/" + d365AgentServiceName.purchaseOrderHeadersV2 + "?cross-company=true&$filter=TTModifiedDateTime_PurchTable gt %lastRanDate%Z";
                break;
            case PURCHASE_ORDER_LINE_V2:
                agentUrl = "data/" + d365AgentServiceName.purchaseOrderLinesV2 + "?cross-company=true&$filter=TTModifiedDateTime_PurchLine gt %lastRanDate%Z";
                break;
            case TT_QUALITY_ASSOCIATION_ENTITY:
                agentUrl = "data/" + d365AgentServiceName.tTQualityAssociationEntity + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case TT_PURCHASE_RETURN_ORDER_HEADERS:
                agentUrl = "data/" + d365AgentServiceName.tTPurchaseReturnOrderHeaders + "?cross-company=true&$filter=TTModifiedDateTime_PurchTable gt %lastRanDate%Z";
                break;
            case TT_PURCHASE_RETURN_ORDER_LINES:
                agentUrl = "data/" + d365AgentServiceName.tTPurchaseReturnOrderLines + "?cross-company=true&$filter=TTModifiedDateTime_PurchLine gt %lastRanDate%Z";
                break;
            case TT_PURCHASE_ORDER_LINE_NOTES:
                agentUrl = "data/" + d365AgentServiceName.tTPurchaseOrderLineNotes + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case OPERATION_OUT_CREATE:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.operationOutCreate;
                break;
            case OPERATION_OUT_UPDATE:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.operationOutUpdate;
                break;
            case OPERATION_OUT_ROUTE_CLOSE_STEP:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.operationOutRouteCloseStep;
                break;
            case OPERATION_OUT_WO_CLOSE:
                agentUrl = OUT_BOUND_STRING_PREFIX + d365AgentServiceName.operationOutWoClose;
                break;
            default:
                break;
        }

//        if(agentUrl.endsWith("&")) {
//            agentUrl = agentUrl + "$format=json";
//        }
        return agentUrl;
    }

}
