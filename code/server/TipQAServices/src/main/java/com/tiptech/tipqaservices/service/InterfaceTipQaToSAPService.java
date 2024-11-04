// LINT_TAG 8C3DF763EE3DB361B6CBFFFA6747032F8902C96D23ABA8A932EC67E82850E1A1
package com.tiptech.tipqaservices.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.SAPOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.velocity.util.ArrayListWrapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.math.NumberUtils;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;


@Service(value = "InterfaceTipQaToSAPService")
@Scope("singleton")
public class InterfaceTipQaToSAPService extends InterfaceSAPService {
    final static Logger logger = LogManager.getLogger(InterfaceTipQaToSAPService.class);

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    @Autowired
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    private  ObjectMapper objectMapper = new ObjectMapper();

    private JsonNode prepareGHostTransJSONForReceiverOut(GHostTrans gHostTrans, String interfaceTimeZoneId, String mrpVersion) {
        if(mrpVersion.equals(EnumTypes.MRP_VERSION.ECC60EHP7.getValue())){
            return prepareGHostTransJSONForReceiverOutForEcc6(gHostTrans, interfaceTimeZoneId);
        } else {
            return prepareGHostTransJSONForReceiverOutForHana(gHostTrans, interfaceTimeZoneId);
        }
    }

    private JsonNode prepareGHostTransJSONForReceiverOutForHana(GHostTrans gHostTrans, String interfaceTimeZoneId){
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", convertToString(gHostTrans.getHostOrderNumber()));
        Date dateCompleted = gHostTrans.getDateCompleted() == null ? dateUtils.getCurrentUTCDate() : gHostTrans.getDateCompleted();
        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(dateCompleted, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        gHostTransJSONObject.put("DATE_COMPLETED", timeStampFormatter.format(dateCompletedInInterfaceTimeZone));
        gHostTransJSONObject.put("LOCATION", convertToString(gHostTrans.getLocation()));
        gHostTransJSONObject.put("INSP_ID", convertToString(gHostTrans.getInspId()));
        gHostTransJSONObject.put("INSP_BY", convertToString(gHostTrans.getInspBy()));
        gHostTransJSONObject.put("HOST_PO_KEY", convertToString(gHostTrans.getHostPoKey()));
        gHostTransJSONObject.put("LINE_NUMBER", convertToString(gHostTrans.getLineNumber()));
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("LOCATION_ACCEPT", convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("LOCATION_MRB", convertToString(gHostTrans.getLocationMrb()));
        gHostTransJSONObject.put("LOCATION_REJECT", convertToString(gHostTrans.getLocationReject()));
        gHostTransJSONObject.put("REASON_CD_REJECT", convertToString(gHostTrans.getReasonCdReject()));
        gHostTransJSONObject.put("REASON_CD_SCRAP", convertToString(gHostTrans.getReasonCdScrap()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
        gHostTransJSONObject.put("ORIG_LOT_QTY", convertToString(gHostTrans.getOrigLotQty() == null ? BigDecimal.ZERO : gHostTrans.getOrigLotQty()));
        gHostTransJSONObject.put("PART_NUMBER", convertToString(gHostTrans.getPartNumber()));
        gHostTransJSONObject.put("INVENTORY_UOM", convertToString(gHostTrans.getInventoryUom()));
        gHostTransJSONObject.put("LOCATION_SCRAP", convertToString(gHostTrans.getLocationScrap()));
        gHostTransJSONObject.put("LOCATION_DIT", convertToString(gHostTrans.getLocationDit()));
        gHostTransJSONObject.put("LOCATION_ACCEPT_BIN", convertToString(gHostTrans.getLocationAcceptBin()));
        gHostTransJSONObject.put("LOCATION_REJECT_BIN", convertToString(gHostTrans.getLocationRejectBin()));
        gHostTransJSONObject.put("LOCATION_MRB_BIN", convertToString(gHostTrans.getLocationMrbBin()));
        gHostTransJSONObject.put("LOCATION_SCRAP_BIN", convertToString(gHostTrans.getLocationScrapBin()));
        gHostTransJSONObject.put("LOCATION_DIT_BIN", convertToString(gHostTrans.getLocationDitBin()));
        gHostTransJSONObject.put("HOST_ORGANIZATION", convertToString(gHostTrans.getHostOrganization()));

        //initially setting quantity to 0. quantity will be updated later.
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(BigDecimal.ZERO));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(BigDecimal.ZERO));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(BigDecimal.ZERO));
        gHostTransJSONObject.put("QTY_MRB", convertToString(BigDecimal.ZERO));
        gHostTransJSONObject.put("QTY_DESTROYED", convertToString(BigDecimal.ZERO));

        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransJSONForReceiverOutForEcc6(GHostTrans gHostTrans, String interfaceTimeZoneId){
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();

        //setStringPropertyToJsonNode(gHostTransJSONObject, "BusinessUnit", gHostTrans.getBusinessUnit(), null, 4); // removing this as SAP has no use of this, and causing unwanted error.
        gHostTransJSONObject.put("DateCompleted", getFormattedTimeInMilliseconds(gHostTrans.getDateCompleted(), interfaceTimeZoneId)); // mandatory field
        setStringPropertyToJsonNode(gHostTransJSONObject, "HostOrderNumber", gHostTrans.getHostOrderNumber(), null, 12);
        setStringPropertyToJsonNode(gHostTransJSONObject, "HostOrganization", gHostTrans.getHostOrganization(), "", 4); // mandatory field
        setNumericPropertyToJsonNode(gHostTransJSONObject, "HostPoKey", gHostTrans.getHostPoKey(), 0L); // mandatory field
        setStringPropertyToJsonNode(gHostTransJSONObject, "InspBy", gHostTrans.getInspBy(), null, 12);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "InspId", gHostTrans.getInspId(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "InventoryUom", gHostTrans.getInventoryUom(), null, 3);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "LineNumber", gHostTrans.getLineNumber(), 0L); // mandatory field
        setStringPropertyToJsonNode(gHostTransJSONObject, "Location", gHostTrans.getLocation(), "", 4); // mandatory field
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationAccept", gHostTrans.getLocationAccept(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationAcceptBin", gHostTrans.getLocationAcceptBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationDit", gHostTrans.getLocationDit(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationDitBin", gHostTrans.getLocationDitBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationMrb", gHostTrans.getLocationMrb(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationMrbBin", gHostTrans.getLocationMrbBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationReject", gHostTrans.getLocationReject(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationRejectBin", gHostTrans.getLocationRejectBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationScrap", gHostTrans.getLocationScrap(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationScrapBin", gHostTrans.getLocationScrapBin(), null, 10);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "OrigLotQty", gHostTrans.getOrigLotQty(), BigDecimal.ZERO);
        setStringPropertyToJsonNode(gHostTransJSONObject, "PartNumber", gHostTrans.getPartNumber(), "", 18); // mandatory field
        setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(gHostTransJSONObject, "PersonnelId", gHostTrans.getPersonnelId(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "QaOrderNumber", gHostTrans.getQaOrderNumber(), null, 25);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyAccepted", null, BigDecimal.ZERO); // mandatory field. initially setting quantity to 0. will be updated later.
        setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(gHostTransJSONObject, "ReasonCdReject", gHostTrans.getReasonCdReject(), null);
        setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(gHostTransJSONObject, "ReasonCdScrap", gHostTrans.getReasonCdScrap(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "Warehouse", gHostTrans.getWarehouse(), null, 4);

        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransDispJSONForReceiverOut (ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp, String interfaceTimeZoneId, String mrpVersion) {
        ObjectNode gHostTransDispJsonObject;
        if(mrpVersion.equals(EnumTypes.MRP_VERSION.ECC60EHP7.getValue())){
            gHostTransDispJsonObject = prepareGHostTransDispJSONForReceiverOutForEcc6(gHostTransDisp, interfaceTimeZoneId);
        } else {
            gHostTransDispJsonObject = prepareGHostTransDispJSONForReceiverOutForHana(gHostTransDisp, interfaceTimeZoneId);
        }
        return JsonHelper.mergeJSON(gHostTransJSONObject, gHostTransDispJsonObject);
    }

    private ObjectNode prepareGHostTransDispJSONForReceiverOutForHana(GHostTransDisp gHostTransDisp, String interfaceTimeZoneId){
        ObjectNode gHostTransDispJsonObject = objectMapper.createObjectNode();
        String disposition = "D".equals(gHostTransDisp.getDisposition()) ? "N" : gHostTransDisp.getDisposition();
        gHostTransDispJsonObject.put("SERIAL_NUM", convertToString(gHostTransDisp.getSerialNum()));
        gHostTransDispJsonObject.put("LOT_CODE", convertToString(gHostTransDisp.getLotCode()));
        gHostTransDispJsonObject.put("DISPOSITION", convertToString(disposition));
        Date currentDate = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        gHostTransDispJsonObject.put("SHELF_LIFE_EXPIRE", dateFormatter.format(gHostTransDisp.getShelfLifeExpire() == null ? currentDate : gHostTransDisp.getShelfLifeExpire()));
        return gHostTransDispJsonObject;
    }

    private ObjectNode prepareGHostTransDispJSONForReceiverOutForEcc6(GHostTransDisp gHostTransDisp, String interfaceTimeZoneId){
        ObjectNode gHostTransDispJsonObject = objectMapper.createObjectNode();
        String disposition = "D".equals(gHostTransDisp.getDisposition()) ? "N" : gHostTransDisp.getDisposition();
        setStringPropertyToJsonNode(gHostTransDispJsonObject, "Disposition", disposition, null, 1);
        setStringPropertyToJsonNode(gHostTransDispJsonObject, "LotCode", gHostTransDisp.getLotCode(), null, 10);
        setStringPropertyToJsonNode(gHostTransDispJsonObject, "SerialNum", gHostTransDisp.getSerialNum(), null, 8);
        Date currentDate = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        gHostTransDispJsonObject.put("ShelfLifeExpire", dateFormatter.format(gHostTransDisp.getShelfLifeExpire() == null ? currentDate : gHostTransDisp.getShelfLifeExpire()));
        return gHostTransDispJsonObject;
    }

    @Override
    Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";
        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ReceiverOut Agent");
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;

            InterfaceRestService restService = getSAPRestService(agentInfo);
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.RCEIVER_OUT, sapOptions.sapAgentServiceNames, agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("RI"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "Host Transaction - Trans Id: " + gHostTrans.getTransId() + ", QA Order Number: " + gHostTrans.getQaOrderNumber();
                JsonNode gHostTransJSONObject = prepareGHostTransJSONForReceiverOut(gHostTrans, interfaceTimeZoneId, agentInfo.getMrpVersion());
                String errorMsg = "";
                String status = null;
                List<GHostTransDisp> gHostTransDispList = gHostTransDispDAO.getGHostTransDispByGHostTrans(gHostTrans);
                if(gHostTransDispList.isEmpty()) {  //non traceable receiver
                    gHostTransDispList = generateDispositionFromGHostTrans(gHostTrans);
                }
                for(GHostTransDisp gHostTransDisp : gHostTransDispList) {
                    JsonNode receiverOutJson = prepareGHostTransDispJSONForReceiverOut((ObjectNode) gHostTransJSONObject, gHostTransDisp, interfaceTimeZoneId, agentInfo.getMrpVersion());
                    updateReceiverOutQuantityInJSON((ObjectNode) receiverOutJson, gHostTrans, gHostTransDisp.getDisposition(), agentInfo.getMrpVersion(), gHostTransDisp);
                    logger.debug("Receiver Out Record :");
                    logger.debug(gHostTransJSONObject.toString());
                    agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Receiver Out Record \n" + receiverOutJson.toString() , logDTO.getLogs());

                    Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, receiverOutJson, logDTO, null);
                    status = responseStatus.getLeft();
                    errorMsg = responseStatus.getRight();
                    if ("N".equals(status)) {
                        break;
                    }
                    gHostTransDisp.setTranstat(status);
                    if(gHostTransDisp.getGHostTransDispPk() > 0) {
                        gHostTransDAO.saveOrUpdate(gHostTransDisp);
                    }
                }
                if ("N".equals(status)) {
                    break;
                }
                gHostTrans.setTranstat(isNullorEmpty(errorMsg) ?  "C" : "E" );
                if (!isNullorEmpty(errorMsg)) {
                    interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                }
                gHostTrans.setErrorMsg(errorMsg);
                gHostTransDAO.saveOrUpdate(gHostTrans);

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentReceiverOut", logDTO);
        } finally {
            completeAgentLogForAgent("Receiver Out", logDTO);
        }

        return response;
    }

    private void updateReceiverOutQuantityInJSON(ObjectNode receiverOutJson, GHostTrans gHostTrans, String disposition,
                                                 String mrpVersion, GHostTransDisp gHostTransDisp) {
        if(mrpVersion.equals(EnumTypes.MRP_VERSION.ECC60EHP7.getValue())){
            updateReceiverOutQuantityInJSONForEcc6(receiverOutJson, gHostTrans, disposition, gHostTransDisp);
        } else{
            updateReceiverOutQuantityInJSONForHana(receiverOutJson, gHostTrans, disposition);
        }
    }

    private void updateReceiverOutQuantityInJSONForHana(ObjectNode receiverOutJson, GHostTrans gHostTrans, String disposition){
        switch (disposition) {
            case "A":
                receiverOutJson.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted()));
                break;
            case "R":
                receiverOutJson.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected()));
                break;
            case "S":
                receiverOutJson.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap()));
                break;
            case "N":
                receiverOutJson.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb()));
                break;
            case "D":
                receiverOutJson.put("QTY_DESTROYED", convertToString(gHostTrans.getQtyDestroyed()));
                break;
            default:
                break;
        }
    }

    private void updateReceiverOutQuantityInJSONForEcc6(ObjectNode receiverOutJson, GHostTrans gHostTrans, String disposition, GHostTransDisp gHostTransDisp) {
        switch (disposition) {
            case "A":
                setNumericPropertyToJsonNode(receiverOutJson, "QtyAccepted", getQtyFromTransOrDisp( gHostTransDisp.getQuantity(), gHostTrans.getQtyAccepted()), BigDecimal.ZERO);
                break;
            case "R":
                setNumericPropertyToJsonNode(receiverOutJson, "QtyRejected", getQtyFromTransOrDisp( gHostTransDisp.getQuantity(), gHostTrans.getQtyRejected()), BigDecimal.ZERO);
                break;
            case "S":
                setNumericPropertyToJsonNode(receiverOutJson, "QtyScrap", getQtyFromTransOrDisp( gHostTransDisp.getQuantity(),gHostTrans.getQtyScrap()), BigDecimal.ZERO);
                break;
            case "N":
                setNumericPropertyToJsonNode(receiverOutJson, "QtyMrb", getQtyFromTransOrDisp( gHostTransDisp.getQuantity(),gHostTrans.getQtyMrb()), BigDecimal.ZERO);
                break;
            case "D":
                setNumericPropertyToJsonNode(receiverOutJson, "QtyDestroyed", getQtyFromTransOrDisp( gHostTransDisp.getQuantity(),gHostTrans.getQtyDestroyed()), BigDecimal.ZERO);
                break;
            default:
                break;
        }
    }

    BigDecimal getQtyFromTransOrDisp(BigDecimal dispQty, BigDecimal transQty) {
        return dispQty == null ? transQty : dispQty;
    }

    private List<GHostTransDisp> generateDispositionFromGHostTrans (GHostTrans gHostTrans) {
        List<GHostTransDisp> gHostTransList = new ArrayList<>();
        if (gHostTrans.getQtyAccepted() != null && gHostTrans.getQtyAccepted().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("A");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyRejected() != null && gHostTrans.getQtyRejected().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("R");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyScrap() != null && gHostTrans.getQtyScrap().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("S");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyMrb() != null && gHostTrans.getQtyMrb().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("N");
            gHostTransList.add(gHostTransDisp);
        }
        if (gHostTrans.getQtyDestroyed() != null && gHostTrans.getQtyDestroyed().compareTo(BigDecimal.ZERO) != 0) {
            GHostTransDisp gHostTransDisp = new GHostTransDisp();
            gHostTransDisp.setDisposition("D");
            gHostTransList.add(gHostTransDisp);
        }
        return gHostTransList;
    }

    private String convertToString(Object object) {
        return object == null ? "" : object.toString();
    }

    private JsonNode prepareJSONForOperationOut(GHostTrans gHostTrans, String interfaceTimeZoneId) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QA_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HOST_ORDER_NUMBER", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb()));
        Date dateCompleted = gHostTrans.getDateCompleted() == null ? dateUtils.getCurrentUTCDate() : gHostTrans.getDateCompleted();
        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(dateCompleted, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        gHostTransJSONObject.put("DATE_COMPLETED", timeStampFormatter.format(dateCompletedInInterfaceTimeZone));
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getHostOrganization()));
        gHostTransJSONObject.put("STEP_ORDER", convertToString(gHostTrans.getStepOrder()));
        gHostTransJSONObject.put("STEP_ORDER_SUB", convertToString(gHostTrans.getStepOrderSub()));
        return gHostTransJSONObject;
    }

    private JsonNode prepareJSONForOperationOutECC6(GHostTrans gHostTrans, String interfaceTimeZoneId) {
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QaOrderNumber", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("HostOrderNumber", convertToString(gHostTrans.getQaOrderNumber()));
        gHostTransJSONObject.put("QtyAccepted", convertToString(gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QtyRejected", convertToString(gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QtyScrap", convertToString(gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QtyMrb", convertToString(gHostTrans.getQtyMrb()));
        Date dateCompleted = gHostTrans.getDateCompleted() == null ? dateUtils.getCurrentUTCDate() : gHostTrans.getDateCompleted();
        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(dateCompleted, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        gHostTransJSONObject.put("DateCompleted", timeStampFormatter.format(dateCompletedInInterfaceTimeZone));
        setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(gHostTransJSONObject, "PersonnelId", gHostTrans.getPersonnelId(), null);
        gHostTransJSONObject.put("Warehouse", convertToString(gHostTrans.getHostOrganization()));
        gHostTransJSONObject.put("StepOrder", convertToString(gHostTrans.getStepOrder()));
        return gHostTransJSONObject;
    }

//    private JsonNode prepareJSONForVendorApproval(
//            GHostVendorStatus gHostVendorStatus, List<String> companyCodes, List<String> purchasingOrganizations
//    ) {
//        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
//        gHostTransJSONObject.put("QaOrderNumber", convertToString(gHostTrans.getQaOrderNumber()));
//        gHostTransJSONObject.put("HostOrderNumber", convertToString(gHostTrans.getQaOrderNumber()));
//        gHostTransJSONObject.put("QtyAccepted", convertToString(gHostTrans.getQtyAccepted()));
//        gHostTransJSONObject.put("QtyRejected", convertToString(gHostTrans.getQtyRejected()));
//        gHostTransJSONObject.put("QtyScrap", convertToString(gHostTrans.getQtyScrap()));
//        gHostTransJSONObject.put("QtyMrb", convertToString(gHostTrans.getQtyMrb()));
//        Date dateCompleted = gHostTrans.getDateCompleted() == null ? dateUtils.getCurrentUTCDate() : gHostTrans.getDateCompleted();
//        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(dateCompleted, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
//        gHostTransJSONObject.put("DateCompleted", timeStampFormatter.format(dateCompletedInInterfaceTimeZone));
//        setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(gHostTransJSONObject, "PersonnelId", gHostTrans.getPersonnelId(), null);
//        gHostTransJSONObject.put("Warehouse", convertToString(gHostTrans.getHostOrganization()));
//        gHostTransJSONObject.put("StepOrder", convertToString(gHostTrans.getStepOrder()));
//        return gHostTransJSONObject;
//    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started OperationOut Agent");

            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.OPERATION, sapOptions.sapAgentServiceNames, agentInfo);
            String interfaceTimeZoneInfo = getInterfaceTimeZoneId(agentInfo);
            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("SFE", "IP", "SN"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                JsonNode gHostTransJSONObject;
                if(EnumTypes.MRP_VERSION.ECC60EHP7.getValue().equals(agentInfo.getMrpVersion())) {
                    gHostTransJSONObject = prepareJSONForOperationOutECC6(gHostTrans, interfaceTimeZoneInfo);
                } else {
                    gHostTransJSONObject = prepareJSONForOperationOut(gHostTrans, interfaceTimeZoneInfo);
                }
                logger.debug("Operation Out Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Operation Out Record \n" + gHostTransJSONObject.toString(), logDTO.getLogs());
                Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, gHostTransJSONObject, logDTO, null);
                if ("N".equals(responseStatus.getLeft())) {
                    break;
                }
                gHostTrans.setTranstat(responseStatus.getLeft());
                gHostTrans.setErrorMsg(responseStatus.getRight());
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentOperation", logDTO);
        } finally {
            completeAgentLogForAgent("Operation Out", logDTO);
        }
        return true;
    }

    public Boolean processAgentVendorApproval(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        boolean isConnectionSuccess = true;
        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Approval Agent");

            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.VENDOR_APPROVAL, sapOptions.sapAgentServiceNames, agentInfo);

            AgentInfoDTO vendorAgentInfo = interfaceDAO.getAgentInfo(agentInfo.getBusinessUnit(), "SAP", "Vendor",
                    "SAPTOQA");
            SAPOptions vendorSapOptions = vendorAgentInfo.getInterfaceOptions().sapOptions;
            String [] companyCodeList = vendorSapOptions.vendorAllowableCompanyCodes.split(";");
            String [] purchasingOrganizationList = vendorSapOptions.vendorPurchasingOrganization.split(";");
            List<GHostVendorStatus> vendorApprovalList = supplierStatusCodesDAO
                    .getVendorApprovalRecords(agentInfo.getBusinessUnit(), null);
            for(GHostVendorStatus gHostVendorStatus : vendorApprovalList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                Map<String, String> responseMap = new HashMap<>();
                List<Pair<Boolean, String>> isAgentLogPrinted = new ArrayList<>();
                List<JsonNode> gHostVendorStatusJSONObjectList = generateCompanyPurchasingOrgCombination(gHostVendorStatus, companyCodeList, purchasingOrganizationList);
                for(JsonNode gHostVendorStatusJSONObject: gHostVendorStatusJSONObjectList) {
                    isConnectionSuccess = processSingleVendorApprovalRecord(restService, url, gHostVendorStatusJSONObject,
                            logDTO, responseMap, isAgentLogPrinted);
                    if (!isConnectionSuccess) {
                        break;
                    }
                }
                if(responseMap.containsKey("C")) {
                    gHostVendorStatus.setTranstat("C");
                    printVendorApprovalAgentLog(logDTO, isAgentLogPrinted, gHostVendorStatusJSONObjectList, false);
                } else if(responseMap.containsKey("E")) {
                    gHostVendorStatus.setTranstat("E");
                    gHostVendorStatus.setErrorMsg(responseMap.get("E"));
                    printVendorApprovalAgentLog(logDTO, isAgentLogPrinted, gHostVendorStatusJSONObjectList, true);
                }
                if (!isConnectionSuccess) {
                    break;
                }
                supplierStatusCodesDAO.updateGHostVendorStatus(gHostVendorStatus);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentVendorApproval", logDTO);
        } finally {
            completeAgentLogForAgent("Vendor Approval", logDTO);
        }
        return true;
    }

    private void printVendorApprovalAgentLog(InterfaceAgentLogDTO logDTO, List<Pair<Boolean, String>> isAgentLogPrinted,
                                             List<JsonNode> gHostVendorStatusJSONObjectList, boolean isError) throws Exception {
        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel;
        String message;
        if(isError) {
            logLevel= EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR;
            message = "Agent Error :";
        } else {
            logLevel = EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING;
            message = "Agent Warning :";
        }
        for (int i = 0; i < isAgentLogPrinted.size(); i++) {
            Pair<Boolean, String> entry = isAgentLogPrinted.get(i);
            if(!entry.getLeft()) {
                JsonNode jsonNode = gHostVendorStatusJSONObjectList.get(i);
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing vendor approval record: " + jsonNode.toString());
                if(entry.getRight() != null) {
                    agentLog.addNextAgentLog(logDTO, logLevel, message + entry.getRight());
                }
            }
        }
    }

    private JsonNode prepareJSONForVendorApproval(GHostVendorStatus vendorStatus, String companyCode, String purchasingOrg) {
        ObjectNode gHostVendorStatusJSONObject = objectMapper.createObjectNode();
        gHostVendorStatusJSONObject.put("V_Number", vendorStatus.getVNumber());
        gHostVendorStatusJSONObject.put("V_Status", vendorStatus.getVStatus());
        if(companyCode != null) {
            gHostVendorStatusJSONObject.put("Bukrs", companyCode);
        }
        if(purchasingOrg != null) {
            gHostVendorStatusJSONObject.put("Ekorg", purchasingOrg);
        }
        return gHostVendorStatusJSONObject;
    }

    private List<JsonNode> generateCompanyPurchasingOrgCombination(GHostVendorStatus vendorStatus, String [] companyCodeList, String [] purchasingOrganizationList) {
        List<JsonNode> gHostVendorStatusJSONObjectList = new ArrayList<>();
        if (companyCodeList.length > 0 && purchasingOrganizationList.length > 0) {
            for(String companyCode: companyCodeList) {
                for(String purchasingOrg: purchasingOrganizationList){
                    JsonNode gHostVendorStatusJSONObject = prepareJSONForVendorApproval(vendorStatus, companyCode, purchasingOrg);
                    gHostVendorStatusJSONObjectList.add(gHostVendorStatusJSONObject);
                }
            }
        } else if (companyCodeList.length > 0) {
            for(String companyCode: companyCodeList) {
                JsonNode gHostVendorStatusJSONObject = prepareJSONForVendorApproval(vendorStatus, companyCode, null);
                gHostVendorStatusJSONObjectList.add(gHostVendorStatusJSONObject);
            }
        } else if (purchasingOrganizationList.length > 0) {
            for(String purchasingOrg: purchasingOrganizationList) {
                JsonNode gHostVendorStatusJSONObject = prepareJSONForVendorApproval(vendorStatus, null, purchasingOrg);
                gHostVendorStatusJSONObjectList.add(gHostVendorStatusJSONObject);
            }
        } else{
            JsonNode gHostVendorStatusJSONObject = prepareJSONForVendorApproval(vendorStatus, null, null);
            gHostVendorStatusJSONObjectList.add(gHostVendorStatusJSONObject);
        }
        return gHostVendorStatusJSONObjectList;
    }


    private boolean processSingleVendorApprovalRecord(InterfaceRestService restService, String url, JsonNode jsonNode,
                                                      InterfaceAgentLogDTO logDTO, Map<String, String> responseMap, List<Pair<Boolean, String>> isAgentLogPrinted) throws Exception {
        Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, jsonNode, logDTO, isAgentLogPrinted);
        if ("N".equals(responseStatus.getLeft())) {
            return false;
        }
        responseMap.put(responseStatus.getLeft(), responseStatus.getRight());
        return true;
    }

    private JsonNode prepareGHostTransJSONForMaterialTransaction(GHostTrans gHostTrans, String interfaceTimeZoneId, String mrpVersion) {
        if(mrpVersion.equals(EnumTypes.MRP_VERSION.ECC60EHP7.getValue())){
            return prepareGHostTransJSONForMaterialTransactionForEcc6(gHostTrans, interfaceTimeZoneId);
        } else{
            return prepareGHostTransJSONForMaterialTransactionForHana(gHostTrans, interfaceTimeZoneId);
        }
    }

    private JsonNode prepareGHostTransJSONForMaterialTransactionForHana(GHostTrans gHostTrans, String interfaceTimeZoneId){
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        gHostTransJSONObject.put("QTY_ACCEPTED", convertToString(gHostTrans.getQtyAccepted() == null ? BigDecimal.ZERO : gHostTrans.getQtyAccepted()));
        gHostTransJSONObject.put("QTY_REJECTED", convertToString(gHostTrans.getQtyRejected() == null ? BigDecimal.ZERO : gHostTrans.getQtyRejected()));
        gHostTransJSONObject.put("QTY_SCRAP", convertToString(gHostTrans.getQtyScrap() == null ? BigDecimal.ZERO : gHostTrans.getQtyScrap()));
        gHostTransJSONObject.put("QTY_MRB", convertToString(gHostTrans.getQtyMrb() == null ? BigDecimal.ZERO : gHostTrans.getQtyMrb()));
        gHostTransJSONObject.put("DATE_COMPLETED", getFormattedDate(gHostTrans.getDateCompleted(), interfaceTimeZoneId));
        gHostTransJSONObject.put("LOCATION", convertToString(gHostTrans.getLocation()));
        gHostTransJSONObject.put("INSP_ID", convertToString(gHostTrans.getInspId()));
        gHostTransJSONObject.put("INSP_BY", convertToString(gHostTrans.getInspBy()));
        gHostTransJSONObject.put("PERSONNEL_ID", convertToString(gHostTrans.getPersonnelId()));
        gHostTransJSONObject.put("LOCATION_ACCEPT", convertToString(gHostTrans.getLocationAccept()));
        gHostTransJSONObject.put("LOCATION_MRB", convertToString(gHostTrans.getLocationMrb()));
        gHostTransJSONObject.put("LOCATION_REJECT", convertToString(gHostTrans.getLocationReject()));
        gHostTransJSONObject.put("REASON_CD_REJECT", convertToString(gHostTrans.getReasonCdReject()));
        gHostTransJSONObject.put("REASON_CD_SCRAP", convertToString(gHostTrans.getReasonCdScrap()));
        gHostTransJSONObject.put("WAREHOUSE", convertToString(gHostTrans.getWarehouse()));
        gHostTransJSONObject.put("QTY_DESTROYED", convertToString(gHostTrans.getQtyDestroyed() == null ? BigDecimal.ZERO : gHostTrans.getQtyDestroyed()));
        gHostTransJSONObject.put("ORIG_LOT_QTY", convertToString(gHostTrans.getOrigLotQty() == null ? BigDecimal.ZERO : gHostTrans.getOrigLotQty()));
        gHostTransJSONObject.put("PART_NUMBER", convertToString(gHostTrans.getPartNumber()));
        gHostTransJSONObject.put("INVENTORY_UOM", convertToString(gHostTrans.getInventoryUom()));
        gHostTransJSONObject.put("LOCATION_SCRAP", convertToString(gHostTrans.getLocationScrap()));
        gHostTransJSONObject.put("LOCATION_DIT", convertToString(gHostTrans.getLocationDit()));
        gHostTransJSONObject.put("LOCATION_ACCEPT_BIN", convertToString(gHostTrans.getLocationAcceptBin()));
        gHostTransJSONObject.put("LOCATION_REJECT_BIN", convertToString(gHostTrans.getLocationRejectBin()));
        gHostTransJSONObject.put("LOCATION_MRB_BIN", convertToString(gHostTrans.getLocationMrbBin()));
        gHostTransJSONObject.put("LOCATION_SCRAP_BIN", convertToString(gHostTrans.getLocationScrapBin()));
        gHostTransJSONObject.put("LOCATION_DIT_BIN", convertToString(gHostTrans.getLocationDitBin()));
        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransJSONForMaterialTransactionForEcc6(GHostTrans gHostTrans, String interfaceTimeZoneId){
        ObjectNode gHostTransJSONObject = objectMapper.createObjectNode();
        // mandatory fields
        // TODO: what should be the default values?
        setStringPropertyToJsonNode(gHostTransJSONObject, "HostOrderNumber", gHostTrans.getHostOrderNumber(), "", 12);
        gHostTransJSONObject.put("DateCompleted", getFormattedDate(gHostTrans.getDateCompleted(), interfaceTimeZoneId));
        setStringPropertyToJsonNode(gHostTransJSONObject, "PartNumber", gHostTrans.getPartNumber(), "", 18);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyAccepted", gHostTrans.getQtyAccepted(), BigDecimal.ZERO);
        // optional fields
        setStringPropertyToJsonNode(gHostTransJSONObject, "InspBy", gHostTrans.getInspBy(), null, 12);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "InspId", gHostTrans.getInspId(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "InventoryUom", gHostTrans.getInventoryUom(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "Location", gHostTrans.getLocation(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationAccept", gHostTrans.getLocationAccept(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationAcceptBin", gHostTrans.getLocationAcceptBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationDit", gHostTrans.getLocationDit(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationDitBin", gHostTrans.getLocationDitBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationMrb", gHostTrans.getLocationMrb(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationMrbBin", gHostTrans.getLocationMrbBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationReject", gHostTrans.getLocationReject(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationRejectBin", gHostTrans.getLocationRejectBin(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationScrap", gHostTrans.getLocationScrap(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LocationScrapBin", gHostTrans.getLocationScrapBin(), null, 10);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "OrigLotQty", gHostTrans.getOrigLotQty(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "PersonnelId", gHostTrans.getPersonnelId(), null, 12);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyDestroyed", gHostTrans.getQtyDestroyed(), null);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyMrb", gHostTrans.getQtyMrb(), null);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyRejected", gHostTrans.getQtyRejected(), null);
        setNumericPropertyToJsonNode(gHostTransJSONObject, "QtyScrap", gHostTrans.getQtyScrap(), null);
        setStringPropertyToJsonNode(gHostTransJSONObject, "ReasonCdReject", gHostTrans.getReasonCdReject(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "ReasonCdScrap", gHostTrans.getReasonCdScrap(), null, 4);
        setStringPropertyToJsonNode(gHostTransJSONObject, "Warehouse", gHostTrans.getWarehouse(), null, 4);
        return gHostTransJSONObject;
    }

    private void setStringPropertyToJsonNode(ObjectNode node, String propertyName, String propertyValue, String defaultValue, int allowedLength) {
        if(!isNullorEmpty(propertyValue)) {
            node.put(propertyName, StringUtils.substring(propertyValue, 0, allowedLength));
        } else if(!isNullorEmpty(defaultValue)) {
            node.put(propertyName, StringUtils.substring(defaultValue, 0, allowedLength));
        }
    }

    private void setNumericPropertyToJsonNode(ObjectNode node, String propertyName, BigDecimal propertyValue, BigDecimal defaultValue){
        if(!isNull(propertyValue)){
            node.put(propertyName, convertToString(propertyValue));
        } else if(!isNull(defaultValue)){
            node.put(propertyName, convertToString(defaultValue));
        }
    }

    private void setNumericPropertyToJsonNode(ObjectNode node, String propertyName, Long propertyValue, Long defaultValue){
        if(!isNull(propertyValue)){
            node.put(propertyName, convertToString(propertyValue));
        } else if(!isNull(defaultValue)){
            node.put(propertyName, convertToString(defaultValue));
        }
    }

    private void setNumericPropertyToJsonNodeIfStringIsActuallyNumeric(ObjectNode node, String propertyName, String propertyValue, Long defaultValue){
        if(!isNullorEmpty(propertyValue) && NumberUtils.isCreatable(propertyValue)) {
            node.put(propertyName, propertyValue);
        } else if(!isNull(defaultValue)){
            node.put(propertyName, convertToString(defaultValue));
        }
    }

    private String getFormattedDate(Date date, String interfaceTimeZoneId) {
        if(date == null){
            date = dateUtils.getCurrentUTCDate();
        }
        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(date, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        return timeStampFormatter.format(dateCompletedInInterfaceTimeZone);
    }

    private String getFormattedTimeInMilliseconds(Date date, String interfaceTimeZoneId) {
        if(date == null){
            date = dateUtils.getCurrentUTCDate();
        }
        Date dateCompletedInInterfaceTimeZone = dateUtils.convertTimeZone(date, EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        return "/Date(" + dateCompletedInInterfaceTimeZone.getTime() + ")/";
    }

    private JsonNode prepareGHostTransDispJSONForMaterialTransction(ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp, String mrpVersion) {
        if(mrpVersion.equals(EnumTypes.MRP_VERSION.ECC60EHP7.getValue())){
            return prepareGHostTransDispJSONForMaterialTransctionForEcc6(gHostTransJSONObject, gHostTransDisp);
        } else{
            return prepareGHostTransDispJSONForMaterialTransctionForHana(gHostTransJSONObject, gHostTransDisp);
        }
    }

    private JsonNode prepareGHostTransDispJSONForMaterialTransctionForHana(ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp) {
        gHostTransJSONObject.put("SERIAL_NUM", convertToString(gHostTransDisp.getSerialNum()));
        gHostTransJSONObject.put("LOT_CODE", convertToString(gHostTransDisp.getLotCode()));
        gHostTransJSONObject.put("DISPOSITION", convertToString(gHostTransDisp.getDisposition()));
        return gHostTransJSONObject;
    }

    private JsonNode prepareGHostTransDispJSONForMaterialTransctionForEcc6(ObjectNode gHostTransJSONObject, GHostTransDisp gHostTransDisp) {
        setStringPropertyToJsonNode(gHostTransJSONObject, "SerialNum", gHostTransDisp.getSerialNum(), null, 8);
        setStringPropertyToJsonNode(gHostTransJSONObject, "LotCode", gHostTransDisp.getLotCode(), null, 10);
        setStringPropertyToJsonNode(gHostTransJSONObject, "Disposition", gHostTransDisp.getDisposition(), null, 1);
        return gHostTransJSONObject;
    }

    @Override
    Boolean processAgentMaterialTransactions(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = interfaceAgentLogDTO;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "";

        try {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Material Transaction Agent");

            InterfaceRestService restService = getSAPRestService(agentInfo);
            SAPOptions sapOptions = agentInfo.getInterfaceOptions().sapOptions;
            String url = getUrlForSAPAgent(EnumTypes.BACKGROUND_AGENT.MATERIAL_TRANSACTIONS, sapOptions.sapAgentServiceNames, agentInfo);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecords(Arrays.asList("TCM"), "R", agentInfo.getBusinessUnit());
            for(GHostTrans gHostTrans : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                uniqueIdentifier = "G Host Trans Pk :"+ gHostTrans.getGHostTransPk() + " Transaction Type Id :"+ gHostTrans.getHostOrderNumber() +
                        "  for Work Order " + gHostTrans.getQaOrderNumber() + ", Component Part Number " + gHostTrans.getPartNumber() + " Quantity:  "
                        + gHostTrans.getQtyAccepted();

                JsonNode gHostTransJSONObject = prepareGHostTransJSONForMaterialTransaction(gHostTrans, interfaceTimeZoneId, agentInfo.getMrpVersion());
                GHostTransDisp gHostTransDisp = gHostTransDispDAO.getGHostTransDisp(gHostTrans.getGHostTransPk(), agentInfo);
                if(gHostTransDisp == null){
                    String errorMsg = "TCM Material Allocation Record Failed: No G Host Trans Disp record is associated with G HOST TRANS record.";
                    agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMsg + uniqueIdentifier);
                    interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    continue;
                }

                JsonNode materialTransactionJSON = prepareGHostTransDispJSONForMaterialTransction((ObjectNode) gHostTransJSONObject, gHostTransDisp, agentInfo.getMrpVersion());
                logger.debug("Material Transaction Record :");
                logger.debug(gHostTransJSONObject.toString());
                agentLog.addNextAgentLogSplittingLogTrace(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Material TransactionRecord \n" + materialTransactionJSON.toString() , logDTO.getLogs());

                Pair<String, String> responseStatus = sendPostRequestForOutboundAgents(restService, url, materialTransactionJSON, logDTO, null);
                String status = responseStatus.getLeft();
                String errorMessage = responseStatus.getRight();
                if ("N".equals(status)) {
                    break;
                }
                gHostTrans.setTranstat(isNullorEmpty(errorMessage) ? "C" : "E");
                gHostTrans.setErrorMsg(errorMessage);
                if (!isNullorEmpty(errorMessage)) {
                    interfaceAgentNotificationService.handleAgentNotifications(errorMessage, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                }
                gHostTransDAO.saveOrUpdate(gHostTrans);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.processAgentMaterialTransactions", logDTO);
        } finally {
            completeAgentLogForAgent("Material Transaction", logDTO);
        }
        return response;
    }

    private Pair<String, String> sendPostRequestForOutboundAgents(InterfaceRestService restService, String url, JsonNode jsonNode,
                                                                  InterfaceAgentLogDTO logDTO, List<Pair<Boolean, String>> isAgentLogPrinted) throws Exception{
        addRequestHeadersForOutboundAgent(restService, url);
        String STATUS_KEY = "Status";
        String MESSAGE_KEY = "Msg";
        String responseStatus;
        String errorMessage = null;
        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel = EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR;
        try {
            ResponseEntity<String> restResponse = restService.post(url, jsonNode.toString());
            JsonNode response = objectMapper.readTree(restResponse.getBody()).get("d");
            if (!response.has(STATUS_KEY)) {
                STATUS_KEY = STATUS_KEY.toUpperCase();
                MESSAGE_KEY = MESSAGE_KEY.toUpperCase();
            }
            responseStatus = response.get(MESSAGE_KEY).asText();
            if (!"S".equals(responseStatus)) {
                errorMessage = response.get(STATUS_KEY).asText();
            } else {
                responseStatus = "C";
            }
            if(isAgentLogPrinted != null) {
                isAgentLogPrinted.add(new Pair<>(false, errorMessage));
            }
        } catch (HttpStatusCodeException ex) {
            //Only for Vendor Approval Outbound Agent
            if(isAgentLogPrinted != null) {
                agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing vendor approval record: " + jsonNode.toString(), logDTO.getLogs());
                isAgentLogPrinted.add(new Pair<>(true, null));
            }
            HttpStatus statusCode = (HttpStatus) ex.getStatusCode();
            if (isConnectionErrorStatusCode(statusCode)) {
                responseStatus = "N";
                errorMessage = EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg();
                logLevel = EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION;
            } else {
                responseStatus = "E";
                errorMessage = objectMapper.readTree(ex.getResponseBodyAsString()).get("error").get("message").get("value").asText();
            }
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : " + errorMessage, logDTO);
        } catch (Exception ex) {
            //Only for Vendor Approval Outbound Agent
            if(isAgentLogPrinted != null) {
                agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing vendor approval record: " + jsonNode.toString(), logDTO.getLogs());
                isAgentLogPrinted.add(new Pair<>(true, null));
            }
            errorMessage = ex.getMessage();
            responseStatus = "E";
            if (!isNullorEmpty(errorMessage) && errorMessage.contains("failed: Connection timed out")) {
                responseStatus = "N";
                errorMessage = EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg();
                logLevel = EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION;
            }
            logExceptionForAgent(ex, "InterfaceTipQaToSAPService.sendPostRequestForOutboundAgents : " + errorMessage, logDTO);
        }
        if(!isNullorEmpty(errorMessage) && isAgentLogPrinted == null) {
            agentLog.addNextAgentLog(logDTO, logLevel, "Agent Error : " + errorMessage);
        }
        return new Pair<>(responseStatus, errorMessage);
    }

    /*
       Here we are only checking for HTTP Status codes between 502-511 for the ticket 2064708 where we are skipping record processing for later due to network connectivity issue.
    */
    private boolean isConnectionErrorStatusCode(HttpStatus statusCode) {
        return ( statusCode.is5xxServerError() && statusCode != HttpStatus.INTERNAL_SERVER_ERROR && statusCode != HttpStatus.NOT_IMPLEMENTED );
    }

    private void addRequestHeadersForOutboundAgent(InterfaceRestService restService, String url) throws Exception {
        HttpHeaders httpHeaders = null;
        String CSRF_TOKEN_KEY = "x-csrf-token";
        String COOKIE_KEY = "Cookie";
        restService.removeHeader(COOKIE_KEY);
        restService.removeHeader(CSRF_TOKEN_KEY);
        restService.addHeader(CSRF_TOKEN_KEY, "fetch");
        try {
            ResponseEntity<String> responseEntity = restService.get(url);
            httpHeaders = responseEntity.getHeaders();
            processResponseHeaders(restService, httpHeaders);
        } catch (HttpStatusCodeException ex) {
            if (ex.getStatusCode() == HttpStatus.NOT_IMPLEMENTED) {
                httpHeaders = ex.getResponseHeaders();
                if (httpHeaders != null) {
                    processResponseHeaders(restService, httpHeaders);
                    return;
                }
            }
            logger.error("Error: InterfaceTipQaToSAPService.addRequestHeadersForOutboundAgent", ex);
            throw new Exception(EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg());
        } catch (Exception ex) {
            logger.error("Error: InterfaceTipQaToSAPService.addRequestHeadersForOutboundAgent", ex);
            throw new Exception(EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg());
        }
    }

    private void processResponseHeaders(InterfaceRestService restService, HttpHeaders httpHeaders) {
        String CSRF_TOKEN_KEY = "x-csrf-token";
        String COOKIE_KEY = "Cookie";
        String csrfToken = httpHeaders.getFirst(CSRF_TOKEN_KEY);
        restService.removeHeader(CSRF_TOKEN_KEY);
        restService.addHeader(CSRF_TOKEN_KEY, csrfToken);
        List<String> cookies = httpHeaders.get("set-cookie");
        if(cookies != null) {
            for (String cookie : cookies) {
                restService.addHeader(COOKIE_KEY, cookie);
            }
        }
    }
}
