// LINT_TAG 20F96987AEBE5801B90E8C9D3B640535910426B4A2093D29DC11AC3EF9DCB369
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service(value="InterfaceSAPService")
@Scope("singleton")
public class InterfaceSAPService extends InterfaceERPService {
    final static Logger logger = LogManager.getLogger(InterfaceSAPService.class);

    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();

    public InterfaceRestService getSAPRestService(AgentInfoDTO agentInfo) {
        if(!restServiceMap.containsKey(agentInfo.getBusinessUnit())) {
            InterfaceRestService restService = new InterfaceRestService();
            restServiceMap.put(agentInfo.getBusinessUnit(), restService);
        }
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        InterfaceRestService restService = restServiceMap.get(agentInfo.getBusinessUnit());
        restService.addBasicAuthentication(interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword()); // schemaName = username
        restService.setHttpServer(interfaceProfile.getDbConnUrl()); //SAP connection URL is set as DbConnUrl in database
        return restService;
    }

    public String getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT agentName) {
        String urlPrefix = "TIP/TIPQADATA_SRV_01/";
        String agentUrl = "";
        switch (agentName) {
            case PERSONNEL:
                agentUrl = "ethrSet?$filter= Type eq '%personnelType%'  %personnelNumberFilter% and  Aedtm eq datetime'%lastRanDate%'&";
                break;
            case ITEM_MASTER:
                agentUrl = "etitemmasterSet?$filter= Laeda eq datetime'%lastRanDate%' and Werks eq '%plantCode%' and Spras eq '%language%'&$expand=NavItemPartNo&";
                break;
            case COMMODITY:
                agentUrl = "etcomcodeSet?$filter= %materialFilter% Spras eq '%language%'&";
                break;
            case CUSTOMER:
                agentUrl = "etcustomermasterSet?$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' &";
                break;
            case VENDOR:
                agentUrl = "etvendormasterSet?$filter= Updat eq datetime'%lastRanDate%' and Bukrs eq '%companyCode%' %purchasingOrganization% &";
                break;
            case PO_LINE:
                agentUrl = "etpoitemmasterSet?$filter= Werks eq '%plantCode%' %purchaseTypeParam% and Eindt eq datetime'%lastRanDate%'&";
                break;
            case PROJECT:
                agentUrl = "etprojectorderSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case ROUTING:
                agentUrl = "etrouteheaderSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&$expand=RouteHeaderToItem&";
                break;
            case WORK_CENTER:
                agentUrl = "etworkcenterSet?$filter= Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%'&";
                break;
            case BOM:
                agentUrl = "etbomheaderSet?$filter=Aedat eq datetime'%lastRanDate%' and Werks eq '%plantCode%' %bomCategoryTypes% &$expand=BOMHearderToItem&";
                break;
            case INVENTORY:
                agentUrl = "etbatchinventorySet?$filter= Werks eq '1000'&$expand=NavInventory&";
                break;
            case RECEIVER:
                agentUrl = "etreceiverheaderSet?$filter= Werks eq '%plantCode%' %movementType% and Bldat eq datetime'%lastRanDate%'&$expand=NavReceiverTrace&";
                break;
            case WORK_ORDER:
                agentUrl = "etwoheaderSet?$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOAssociation&";
                break;
            case REPAIR_ORDER:
                agentUrl = "etrepairorderSet?$filter= Werks eq '%plantCode%' %repairOrderType% and Aedat eq datetime'%lastRanDate%' &";
                break;
            case RCEIVER_OUT:
                agentUrl = "etreceivercreateSet";
                break;
            case WORK_ORDER_BOM:
                agentUrl = "etwoheaderSet?$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavBOMWOAssociation&";
                break;
            case WORK_ORDER_PICKLIST:
                agentUrl = "etwoheaderSet?$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NavWOPlistAssociation&";
                break;
            case WORK_ORDER_ROUTING:
                agentUrl = "etwoheaderSet?$filter= Werks eq '%plantCode%' %workOrderType% and Aedat eq datetime'%lastRanDate%' &$expand=NAVWOOperations&";
                break;
            default:
                break;
        }
        return urlPrefix + agentUrl;
    }
}
