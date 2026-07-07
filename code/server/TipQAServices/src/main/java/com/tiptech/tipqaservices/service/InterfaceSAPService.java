// LINT_TAG A5B6CF64CDB92165BABEC1551B020234CF7A1DEE3FA61437EFFD6493D2E1FE39
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.domain.SAPAgentServiceName;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
import java.util.HashMap;
import java.util.Map;

@Service(value="InterfaceSAPService")
@Scope("singleton")
public class InterfaceSAPService extends InterfaceERPService {
    final static Logger logger = LogManager.getLogger(InterfaceSAPService.class);

    @Autowired
    private FeatureFlagService featureFlagService;

    public SimpleDateFormat timeStampFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS");
    public SimpleDateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd");
    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();
    private Map<String, String> sapClientIDMap = new HashMap<>();

    public InterfaceRestService getSAPRestService(AgentInfoDTO agentInfo) throws Exception{
        if(!restServiceMap.containsKey(agentInfo.getBusinessUnit())) {
            InterfaceRestService restService = new InterfaceRestService();
            restServiceMap.put(agentInfo.getBusinessUnit(), restService);
        }
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        InterfaceRestService restService = restServiceMap.get(agentInfo.getBusinessUnit());
        JsonNode properties = JsonHelper.stringToJSON(interfaceProfile.getErpPropertiesString());

        String _SAPClientID = null;
        if(sapClientIDMap.containsKey(agentInfo.getBusinessUnit())) {
            _SAPClientID = sapClientIDMap.get(agentInfo.getBusinessUnit());
        }
        if(properties != null && properties.has("sapClientId")) {
            String sapClientIdValue = properties.get("sapClientId").asText();
            if(!sapClientIdValue.equals(_SAPClientID)) {
                _SAPClientID = sapClientIdValue;
                sapClientIDMap.put(agentInfo.getBusinessUnit(), _SAPClientID);
            }
        }
        String url = interfaceProfile.getDbConnUrl();
        if(properties != null) {
            url = url + "/sap/opu/odata/"  + properties.get("sapNamespace").asText() + "/";
        }
        restService.addBasicAuthentication(interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword()); // schemaName = username
        restService.setHttpServer(url); //SAP connection URL is set as DbConnUrl in database
        return restService;
    }

    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName, SAPAgentServiceName sapAgentServiceName, AgentInfoDTO agentInfo) {
        String agentUrl = "";
        switch (agentName) {
            case PERSONNEL:
                String agentServiceName;
                if(EnumTypes.MRP_VERSION.ECC60EHP7.getValue().equals(agentInfo.getMrpVersion())) {
                    agentServiceName = sapAgentServiceName.personnelECC6;
                } else {
                    agentServiceName = sapAgentServiceName.personnel;
                }
                agentUrl = agentServiceName + "?sap-client=%SAP_CLIENT_ID%&$filter= Type eq '%personnelType%'  %personnelNumberFilter% and  Aedtm eq datetime'%lastRanDate%'&";
                break;
            case ITEM_MASTER:
                agentUrl = sapAgentServiceName.itemMaster + "?sap-client=%SAP_CLIENT_ID%&$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%' and Spras eq '%language%'&$expand=NavItemPartNo&";
                break;
            case COMMODITY:
                agentUrl = sapAgentServiceName.commodity + "?sap-client=%SAP_CLIENT_ID%&$filter= %materialFilter% Spras eq '%language%'&";
                break;
            case CUSTOMER:
                agentUrl = sapAgentServiceName.customer + "?sap-client=%SAP_CLIENT_ID%&$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' &";
                break;
            case VENDOR:
                agentUrl = sapAgentServiceName.vendor + "?sap-client=%SAP_CLIENT_ID%&$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' %purchasingOrganization% &";
                break;
            case PO_LINE:
                agentUrl = sapAgentServiceName.POLine + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %companyCode% %purchaseTypeParam% and Eindt eq datetime'%lastRanDate%'&";
                break;
            case PROJECT:
                agentUrl = sapAgentServiceName.project + "?sap-client=%SAP_CLIENT_ID%&$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case ROUTING:
                agentUrl = sapAgentServiceName.routing + "?sap-client=%SAP_CLIENT_ID%&$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&$expand=RouteHeaderToItem&";
                break;
            case WORK_CENTER:
                agentUrl = sapAgentServiceName.workCenter + "?sap-client=%SAP_CLIENT_ID%&$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case BOM:
                agentUrl = sapAgentServiceName.bom + "?sap-client=%SAP_CLIENT_ID%&$filter=Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%' %bomCategoryTypes% &$expand=BOMHearderToItem&";
                break;
            case INVENTORY:
                agentUrl = sapAgentServiceName.inventory + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' &$expand=NavInventory&";
                break;
            case RECEIVER:
                agentUrl = sapAgentServiceName.receiver + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %movementType% and Bldat eq datetime'%lastRanDate%'&$expand=NavReceiverTrace&";
                break;
            case WORK_ORDER:
                agentUrl = sapAgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOAssociation&";
                break;
            case REPAIR_ORDER:
                agentUrl = sapAgentServiceName.repairOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %repairOrderType% and Aedat eq datetime'%lastRanDate%' &";
                break;
            case RCEIVER_OUT:
                agentUrl = sapAgentServiceName.receiverOut + "?sap-client=%SAP_CLIENT_ID%";
                break;
            case WORK_ORDER_BOM:
                agentUrl = sapAgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavBOMWOAssociation&";
                break;
            case WORK_ORDER_PICKLIST:
                agentUrl = sapAgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOPlistAssociation&";
                break;
            case WORK_ORDER_ROUTING:
                agentUrl = sapAgentServiceName.workOrder + "?sap-client=%SAP_CLIENT_ID%&$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NAVWOOperations&";
                break;
            case OPERATION:
                agentUrl = sapAgentServiceName.operationOut + "?sap-client=%SAP_CLIENT_ID%";
                break;
            case MATERIAL_TRANSACTIONS:
                agentUrl = sapAgentServiceName.materialTransaction + "?sap-client=%SAP_CLIENT_ID%";
                break;
            case VENDOR_APPROVAL:
                agentUrl = sapAgentServiceName.vendorApproval;
                break;
            default:
                break;
        }
        if(sapClientIDMap.containsKey(agentInfo.getBusinessUnit())) {
            // Bug 2701716: sapClientIDMap now stores the client ID as the exact configured
            // string (e.g. "040"), preserving leading zeros. When the flag is off, reproduce
            // the pre-fix behavior of round-tripping through a long, which drops them.
            String sapClientIdForUrl = sapClientIDMap.get(agentInfo.getBusinessUnit());
            if (!featureFlagService.isEnabled(FeatureFlagKeys.SAP_CLIENT_ID_LEADING_ZERO_FIX)) {
                try {
                    sapClientIdForUrl = String.valueOf(Long.parseLong(sapClientIdForUrl));
                } catch (NumberFormatException e) {
                    // non-numeric client id — nothing to trim, fall through with original value
                }
            }
            agentUrl = agentUrl.replace("%SAP_CLIENT_ID%", sapClientIdForUrl);
        } else {
            agentUrl = agentUrl.replace("sap-client=%SAP_CLIENT_ID%&", "");
        }

        if(agentUrl.endsWith("&")) {
            agentUrl = agentUrl + "$format=json";
        }
        return agentUrl;
    }
}
