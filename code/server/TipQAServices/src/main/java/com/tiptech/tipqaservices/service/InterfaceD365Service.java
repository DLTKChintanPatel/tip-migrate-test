package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.D365AgentServiceName;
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
        String url = getUrlForD365Agent(agentName, agentInfo);
        return url.replace("%lastRanDate%", timeStampFormatter.format(lastRanDate));
    }

    public String getUrlForD365Agent(EnumTypes.D365_AGENT_TABLE agentName, AgentInfoDTO agentInfo) {
        D365AgentServiceName d365AgentServiceName = new D365AgentServiceName();
        String agentUrl = "";
        switch (agentName) {
            case PERSONNEL:
                agentUrl = d365AgentServiceName.personnel + "?sap-client=%SAP_CLIENT_ID%&$filter= Type eq '%personnelType%'  %personnelNumberFilter% and  Aedtm eq datetime'%lastRanDate%'&";
                break;
            case ITEM_MASTER:
                agentUrl = d365AgentServiceName.itemMaster + "?sap-client=%SAP_CLIENT_ID%&$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%' and Spras eq '%language%'&$expand=NavItemPartNo&";
                break;
            case COMMODITY:
                agentUrl = d365AgentServiceName.commodity + "?sap-client=%SAP_CLIENT_ID%&$filter= %materialFilter% Spras eq '%language%'&";
                break;
            case CUSTOMER:
                agentUrl = d365AgentServiceName.customer + "?sap-client=%SAP_CLIENT_ID%&$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' &";
                break;
            case VENDOR:
                agentUrl = d365AgentServiceName.vendor + "?sap-client=%SAP_CLIENT_ID%&$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' %purchasingOrganization% &";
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
                agentUrl =  "data/" + d365AgentServiceName.ProductionOrders + "?cross-company=true&$filter=TTModifiedDateTime_ProdTable gt %lastRanDate%Z";
                break;
            case RELEASEDPRODUCTSV2:
                agentUrl =  "data/" + d365AgentServiceName.ReleasedProducts + "?cross-company=true&$filter=TTModifiedDateTime_InventTable gt %lastRanDate%Z";
                break;
            case TRACKINGNUMBERGROUPENTITY:
                agentUrl =  "data/" + d365AgentServiceName.TTTrackingNumberGroupEntity + "?cross-company=true&$filter=ModifiDateTime gt %lastRanDate%Z";
                break;
            case TRACKINGDIMENSIONGROUPS:
                // the Modified_Date field is a virtual field, and MD does not allow filtering on virtual fields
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
                agentUrl = d365AgentServiceName.operationOut + "?sap-client=%SAP_CLIENT_ID%";
                break;
            case MATERIAL_TRANSACTIONS:
                agentUrl = d365AgentServiceName.materialTransaction + "?sap-client=%SAP_CLIENT_ID%";
            default:
                break;
        }

//        if(agentUrl.endsWith("&")) {
//            agentUrl = agentUrl + "$format=json";
//        }
        return agentUrl;
    }

}