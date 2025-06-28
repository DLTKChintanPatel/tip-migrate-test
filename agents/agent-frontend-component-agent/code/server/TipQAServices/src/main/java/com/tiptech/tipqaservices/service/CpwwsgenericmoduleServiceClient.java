// LINT_TAG AD8BA42A4CF945F5C7959C5DD648C6FE8621294FBF9AF412B46C61848CD16C1A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.Cpwwsgenericexport;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.CpwwsgenericexportResponse;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.Cpwwsgenericimport;
import com.tiptech.tipqaservices.deltek.cpwwsgenericmoduleservice.CpwwsgenericimportResponse;
import com.tiptech.tipqaservices.dto.CpwwsgenericmoduleServiceClientBaseResponseDTO;
import com.tiptech.tipqaservices.dto.RcminspInsphdrQcinspections;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@SuppressWarnings("DuplicatedCode")
@Service(value = "CpwwsgenericmoduleServiceClient")
@Scope("singleton")
public class CpwwsgenericmoduleServiceClient extends BaseSOAPClient {

    private static final Logger log = LogManager.getLogger(CpwwsgenericmoduleServiceClient.class);

    private static final String suffixWebserviceUrl = "/webservices/cpwwsgenericmodulews";

    private static final String concatenationKeyForTokenUserNameAndSysName = "__";

    @Autowired
    Jaxb2Marshaller marshaller;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private AgentLog agentLog;

    public static String generateUserNameWithSysNameAndTokenUserName(String tokenUserName, String systemName) {
        if(StringHelper.isNullorEmpty(systemName)) {
            return tokenUserName;
        }
        return tokenUserName + concatenationKeyForTokenUserNameAndSysName + systemName;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO updateVendorApproval(String vendorId, String status, String companyId, AgentInfoDTO agentInfo) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        status = formatTipVendStatusForDeltek(status);
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfVendorApprovalUpdate(vendorId, status));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO updateTipQaAsl(String itemId, String itemRvsnId, String prefVendCdValue, String vendorId, String transType, String companyId, AgentInfoDTO agentInfo) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();

        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        transType = formatTipAslTransTypeForDeltek(transType);
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfTipQaAslUpdate(itemId, itemRvsnId, prefVendCdValue, vendorId, transType));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO testSoapMethod(String companyId, String systemName, String wsTokenUserName,
                                                                         String wsTokenPassword, String wsTokenType, String vendorId, String soapMethodXml, AgentInfoDTO agentInfo) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericexport request = new Cpwwsgenericexport();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(companyId);
        request.setSystemName(systemName);

        request.setQueryCondition(soapMethodXml);
        CpwwsgenericexportResponse soapResponse = (CpwwsgenericexportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(wsTokenUserName, systemName),
                wsTokenUserName,
                wsTokenPassword,
                wsTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO();
            response.setMessage(soapResponse.getString());
        }
        response.setSoapMethodRequest(request.getQueryCondition());
        return response;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO updateReceiverOut(RcminspInsphdrQcinspections inspections, String companyId, AgentInfoDTO agentInfo) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfRcvinspdispupdate(inspections));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO createMaterialTransaction(GHostTrans materialTransactionRecord, GHostTransDisp gHostTransDisp, InterfaceAgentLogDTO interfaceAgentLogDTO, Date currentDate) {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        CpwwsgenericmoduleServiceClientBaseResponseDTO response = new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();
        request.setSystemName(deltekOptions.deltekSystem);
        request.setCompanyId(materialTransactionRecord.getHostOrganization());
        request.setDocument(processXMLStringForDocumentOfMaterialTransactionInsert(materialTransactionRecord, gHostTransDisp, currentDate));
        agentLog.addNextAgentLogSplittingLogTrace(agentInfo, interfaceAgentLogDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Material Transaction Out Record \n" +
                request.getDocument() , interfaceAgentLogDTO.getLogs());
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }


    private String formatTipVendStatusForDeltek(String status) {
        if("A".equals(status)) {
            status = "O";
        } else if( "U".equals(status)) {
            status = "W";
        } else if("D".equals(status)) {
            status = "H";
        }
        return status;
    }

    private String formatTipAslTransTypeForDeltek(String transType) {
        if("A".equals(transType)) {
            transType = "INSERT";
        } else if("D".equals(transType)) {
            transType = "DELETE";
        } else {
            transType = "UPDATE";
        }

        return transType;
    }

    private String processXMLStringForDocumentOfVendorApprovalUpdate(String vendId, String vendStatus) {
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                + "   <vendapproval xmlns=\"http://www.deltek.com/enterprise/integration/vendapproval\">"
                + "       <CPMVEND_VEND keys=\"VEND_ID\" tranType=\"UPDATE\">"
                + "           <VEND_ID>%VEND_ID_VALUE%</VEND_ID>"
                + "           <S_VEND_PO_CNTL_CD>%VEND_STATUS_VALUE%</S_VEND_PO_CNTL_CD>"
                + "       </CPMVEND_VEND>"
                + "   </vendapproval>";
        xml = xml.replaceAll("%VEND_ID_VALUE%", vendId);
        xml = xml.replaceAll("%VEND_STATUS_VALUE%", vendStatus);
        return xml;
    }


    private String processXMLStringForDocumentOfTipQaAslUpdate(String itemId, String itemRvsnId, String prefVendCdValue, String vendId, String transType) {
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                + "   <tipqaasl xmlns=\"http://www.deltek.com/enterprise/integration/tipqaasl\">"
                + "       <MMMVEND_ITEMVEND_DTL tranType=\"%TRANS_TYPE_VALUE%\">"
                + "           <ITEM_ID>%ITEM_ID_VALUE%</ITEM_ID>"
                + "           <ITEM_RVSN_ID>%ITEM_RVSN_ID_VALUE%</ITEM_RVSN_ID>"
                + "           <PREF_VEND_CD>%PREF_VEND_CD_VALUE%</PREF_VEND_CD>"
                + "           <VEND_ID>%VEND_ID_VALUE%</VEND_ID>"
                + "       </MMMVEND_ITEMVEND_DTL>"
                + "   </tipqaasl>";
        xml = xml.replaceAll("%ITEM_ID_VALUE%", itemId);
        xml = xml.replaceAll("%ITEM_RVSN_ID_VALUE%", itemRvsnId == null ? "" : itemRvsnId);
        xml = xml.replaceAll("%PREF_VEND_CD_VALUE%", prefVendCdValue == null ? "" : prefVendCdValue);
        xml = xml.replaceAll("%VEND_ID_VALUE%", vendId);
        xml = xml.replaceAll("%TRANS_TYPE_VALUE%", transType);
        return xml;
    }

    public static String processXMLStringForDocumentOfTestSoapConnection(String vendId) {
        String xml = "<filter id='testconnection' xmlns='http://www.deltek.com/enterprise/integration/query/testconnection'>\n"
                + "   <CPMVEND_VEND>\n"
                + "       <CPMVEND_VEND_Condition>\n"
                + "           <VEND_ID relation='=' value='%VEND_ID_VALUE%' />\n"
                + "       </CPMVEND_VEND_Condition>\n"
                + "   </CPMVEND_VEND>\n"
                + "</filter>";
        xml = xml.replaceAll("%VEND_ID_VALUE%", vendId);
        return xml;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO updateManufacturing(GHostTrans manufacturingRecord, AgentInfoDTO agentInfo, String interfaceTimeZoneId) throws SQLException {
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();

        Cpwwsgenericimport request = new Cpwwsgenericimport();
        request.setSystemName(deltekOptions.deltekSystem);
        request.setCompanyId(manufacturingRecord.getHostOrganization());
        request.setDocument(processXMLStringForDocumentOfManufacturingInsert(manufacturingRecord, interfaceTimeZoneId));

        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    private String processXMLStringForDocumentOfManufacturingInsert(GHostTrans manufacturingRecord, String interfaceTimeZoneId) throws SQLException {
        String xml = "<tipqapcmcomp2 xmlns=\"http://www.deltek.com/enterprise/integration/tipqapcmcomp2\""
                    + " xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">"
                    + "   <PCMSFR_MOROUTLNCOMPL_HDR tranType=\"INSERT\">"
                    + "      <MO_ID>%MO_ID_VAL%</MO_ID>"
                    + "      <OP_ID>%OP_ID_VAL%</OP_ID>"
                    + "      <MO_OPER_ALT_NO>0</MO_OPER_ALT_NO>"
                    + "      <MO_OPER_SEQ_NO>%MO_OPER_SEQ_NO_VAL%</MO_OPER_SEQ_NO>"
                    + "      <MO_OPER_STEP_NO>%MO_OPER_STEP_NO%</MO_OPER_STEP_NO>"
                    + "      <TRANS_DT>%TRANS_DT_VAL%</TRANS_DT>"
                    + "      <COMPLETION_DT>%COMPLETION_DT_VAL%</COMPLETION_DT>"
                    + "      <COMPL_QTY>%COMPL_QTY_VAL%</COMPL_QTY>"
                    + "    <MATL_HNDLR_EMPL_ID>%EMPL_ID_VALUE%</MATL_HNDLR_EMPL_ID>"
                    + "   </PCMSFR_MOROUTLNCOMPL_HDR>"
                    + "</tipqapcmcomp2>";

        String qaOrderNumber = manufacturingRecord.getQaOrderNumber();
        String operationCode = manufacturingRecord.getOperationCode();
        String operationStatus = manufacturingRecord.getOperationStatus();
        Long stepOrder = manufacturingRecord.getStepOrder();
        Long stepOrderSub = manufacturingRecord.getStepOrderSub();
        BigDecimal hostQtyAccepted = manufacturingRecord.getQtyAccepted();
        String personnelId = manufacturingRecord.getPersonnelId();


        xml = xml.replaceAll("%MO_ID_VAL%", qaOrderNumber);
        xml = xml.replaceAll("%OP_ID_VAL%", operationCode == null ? "" : operationCode);
        xml = xml.replaceAll("%MO_OPER_SEQ_NO_VAL%", stepOrder == null ? "0" : String.valueOf(stepOrder));
        xml = xml.replaceAll("%MO_OPER_STEP_NO%", stepOrderSub == null ? "0" : String.valueOf(stepOrderSub));

        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.S");
        Date currentDate = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);

        String transDate = sdf.format(currentDate);
        xml = xml.replaceAll("%TRANS_DT_VAL%", transDate);
        if (operationStatus != null && operationStatus.equals("C")) {
            Date compDate =dateUtils.convertTimeZone(manufacturingRecord.getDateCompleted(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            if (compDate == null) {
                compDate = currentDate;
            }
            String completionDate = sdf.format(compDate);
            xml = xml.replaceAll("%COMPLETION_DT_VAL%", completionDate);
        } else {
            xml = xml.replaceAll("%COMPLETION_DT_VAL%", sdf.format(currentDate));
        }

        xml = xml.replaceAll("%COMPL_QTY_VAL%", hostQtyAccepted == null ? "0" : String.valueOf(hostQtyAccepted));
        xml = xml.replaceAll("%EMPL_ID_VALUE%", personnelId == null ? "" : personnelId);
        return xml;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO insertOperationInspection(GHostTrans operationInsp, AgentInfoDTO agentInfo,
                                                                                    String interfaceTimeZoneId) throws SQLException {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response =  new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(operationInsp.getHostOrganization());
        request.setSystemName(deltekOptions.deltekSystem);
        request.setDocument(processXMLStringForDocumentOfOperationInspectionInsert(operationInsp, interfaceTimeZoneId));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if (soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    private String processXMLStringForDocumentOfOperationInspectionInsert(GHostTrans operationInsp, String interfaceTimeZoneId) throws SQLException {
        String xml = "<tipqapcminsp2 xmlns=\"http://www.deltek.com/enterprise/integration/tipqapcminsp2\">"
                + "<PCMSFR_MOROUTLNINSP_HDR tranType=\"INSERT\">"
                + "    <MO_ID>%QA_ORDER_NUMBER%</MO_ID>"
                + "    <OP_ID>%OPERATION_CODE%</OP_ID>"
                + "    <MO_OPER_ALT_NO>0</MO_OPER_ALT_NO>"
                + "    <MO_OPER_SEQ_NO>%STEP_ORDER%</MO_OPER_SEQ_NO>"
                + "    <MO_OPER_STEP_NO>%STEP_ORDER_SUB%</MO_OPER_STEP_NO>"
                + "    <INSP_DT>%INSPDT%</INSP_DT>"
                + "    <INSP_QTY>%ORIG_LOT_QTY%</INSP_QTY>"
                + "    <ACCPT_QTY>%QTY_ACCEPTED%</ACCPT_QTY>"
                + "    <REJ_QTY>%QTY_SCRAP%</REJ_QTY>"
                + "    <REJ_RSN_CD>%REASON_CD_SCRAP%</REJ_RSN_CD>"
                + "    <S_MO_REJ_DISPN_CD>S</S_MO_REJ_DISPN_CD>"
                + "    <INSP_EMPL_ID>%PERSONNEL_ID%</INSP_EMPL_ID>"
                + "</PCMSFR_MOROUTLNINSP_HDR>"
                + "</tipqapcminsp2>";

        String qaOrderNumber = operationInsp.getQaOrderNumber();
        String operationCode = operationInsp.getOperationCode();
        Long stepOrder = operationInsp.getStepOrder();
        Long subStepOrder = operationInsp.getStepOrderSub();
        BigDecimal origLotQty = operationInsp.getOrigLotQty();
        BigDecimal qtyAccepted = operationInsp.getQtyAccepted();
        BigDecimal qtyScrap = operationInsp.getQtyScrap();
        String reasonCdScrap = operationInsp.getReasonCdScrap();
        String personnelId = operationInsp.getPersonnelId();

        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.S");
        Date currentDate = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
        String inspDate = sdf.format(currentDate);

        xml = xml.replaceAll("%QA_ORDER_NUMBER%", qaOrderNumber);
        xml = xml.replaceAll("%OPERATION_CODE%", operationCode);
        xml = xml.replaceAll("%INSPDT%", inspDate);
        xml = xml.replaceAll("%STEP_ORDER%", stepOrder == null ? "0" : String.valueOf(stepOrder));
        xml = xml.replaceAll("%STEP_ORDER_SUB%", subStepOrder == null ? "0" : String.valueOf(subStepOrder));
        xml = xml.replaceAll("%ORIG_LOT_QTY%", origLotQty == null ? "0" : String.valueOf(origLotQty));
        xml = xml.replaceAll("%QTY_ACCEPTED%", qtyAccepted.compareTo(BigDecimal.valueOf(0)) > 0 ? String.valueOf(qtyAccepted) : "0");
        xml = xml.replaceAll("%PERSONNEL_ID%", personnelId == null ? "" : personnelId);

        if (qtyScrap.compareTo(BigDecimal.valueOf(0)) > 0) {
            xml = xml.replaceAll("%QTY_SCRAP%", String.valueOf(qtyScrap));
            xml = xml.replaceAll("%REASON_CD_SCRAP%", reasonCdScrap == null ? "" : reasonCdScrap);
        } else {
            xml = xml.replaceAll("%QTY_SCRAP%", "0");
            xml = xml.replaceAll("%REASON_CD_SCRAP%", "");
        }
        return xml;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO insertSnAssignOut(List<String> serialIds, String workOrder, String companyId, AgentInfoDTO agentInfo) {
        CpwwsgenericmoduleServiceClientBaseResponseDTO response = new CpwwsgenericmoduleServiceClientBaseResponseDTO();
        Cpwwsgenericimport request = new Cpwwsgenericimport();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfSnAssignOutInsert(serialIds, workOrder, "UPDATE", "INSERT"));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        CpwwsgenericimportResponse soapResponse = (CpwwsgenericimportResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                generateUserNameWithSysNameAndTokenUserName(deltekOptions.wSTokenUsername, deltekOptions.deltekSystem),
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword,
                deltekOptions.wSTokenType);
        if(soapResponse != null) {
            response = new CpwwsgenericmoduleServiceClientBaseResponseDTO(soapResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        response.setSoapMethodRequest(request.getDocument());
        return response;
    }

    private String processXMLStringForDocumentOfSnAssignOutInsert(List<String> serialIds, String workOrder, String woTransType, String serialNumTransType) {
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                + "   <tipqapcmmomnt xmlns=\"http://www.deltek.com/enterprise/integration/tipqapcmmomnt\">"
                + "   <PCMMOMNT_MOHDR_HDR tranType=\"%WO_TRANS_TYPE%\">"
                + "       <MO_ID>%MO_ID_VALUE%</MO_ID>"
                + "%SERIAL_NUMBER_XML%"
                + "   </PCMMOMNT_MOHDR_HDR>"
                + "   </tipqapcmmomnt>";

        xml = xml.replaceAll("%MO_ID_VALUE%", workOrder == null ? "" : workOrder);

        String serialXML = "";
        String serialXMLTemplate = "       <PCMMOMNT_SERIALLOT_DTL tranType=\"%SN_TRANS_TYPE%\">"
                + "           <SERIAL_ID>%SERIAL_ID_VALUE%</SERIAL_ID>"
                + "       </PCMMOMNT_SERIALLOT_DTL>";

        for(String serial: serialIds){
            serialXML += serialXMLTemplate;
            serialXML = serialXML.replace("%SERIAL_ID_VALUE%", serial);
        }
        xml = xml.replaceAll("%SERIAL_NUMBER_XML%", serialXML == null ? "" : serialXML);

        xml = xml.replaceAll("%WO_TRANS_TYPE%", woTransType == null ? "" : woTransType);
        xml = xml.replaceAll("%SN_TRANS_TYPE%", serialNumTransType == null ? "" : serialNumTransType);
        return xml;
    }

    private String processXMLStringForDocumentOfRcvinspdispupdate(RcminspInsphdrQcinspections inspections) {
        String xml = "<?xml version=\"1.0\"?>\n"
                + "<rcvinspdispupdate xmlns=\"http://www.deltek.com/enterprise/integration/rcvinspdispupdate\">\n"
                + inspections.getXmlString()
                + "</rcvinspdispupdate>";
        return xml;
    }

    private String processXMLStringForDocumentOfMaterialTransactionInsert(GHostTrans materialTransactionRecord, GHostTransDisp gHostTransDisp, Date currentDate) {
        SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.S");
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>" +
                "<pcmmoissinvttrn  xmlns=\"http://www.deltek.com/enterprise/integration/pcmmoissinvttrn\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" +
                "        <PCMMOISS_INVTTRN_HDR tranType=\"INSERT\">" +
                "              <AUTOLOAD_SORT_CD>W</AUTOLOAD_SORT_CD> " +
                "              <MATL_HNDLR_EMPL_ID>%personneld%</MATL_HNDLR_EMPL_ID>" +
                "              <ORD_ID>%workOrder%</ORD_ID>" +
                "              <TRN_DT>%currentDate%</TRN_DT>" +
                "              <WHSE_ID_FR>%warehouse%</WHSE_ID_FR>" +
                "              <PCMMOISS_INVTTRNLN_CTW tranType=\"INSERT\">" +
                "                    <INVT_ABBRV_CD_FR>%invAbbrev%</INVT_ABBRV_CD_FR>" +
                "                    <INVT_LOC_ID_FR>%locatorId%</INVT_LOC_ID_FR>" +
                "                    <ITEM_ID>%partNumber%</ITEM_ID>" +
                "                    <ITEM_RVSN_ID>%partRev%</ITEM_RVSN_ID>" +
                "                    <TRN_QTY>%qty%</TRN_QTY>" +
                "                    <RQMT_LN_KEY>%lineNumber%</RQMT_LN_KEY>";
                if(gHostTransDisp != null &&
                        (!StringHelper.isNullorEmpty(gHostTransDisp.getLotCode()) ||
                        !StringHelper.isNullorEmpty(gHostTransDisp.getSerialNum()))) {
                    xml = xml +
                            "                   <MMMSRLT tranType='INSERT'>" +
                            "                       <LOT_ID>%lotID%</LOT_ID>" +
                            "                       <LOT_ID_TO>%toLotID%</LOT_ID_TO>" +
                            "                       <MAINT_FL>Y</MAINT_FL>" +
                            "                       <MMMSRLT_TRN_QTY>%mmmsrltTRNQty%</MMMSRLT_TRN_QTY>" +
                            "                       <SERIAL_ID>%serialID%</SERIAL_ID>" +
                            "                       <SERIAL_ID_TO>%toSerialID%</SERIAL_ID_TO>" +
                            "                   </MMMSRLT>";
                }
                xml = xml +
                "              </PCMMOISS_INVTTRNLN_CTW>" +
                "        </PCMMOISS_INVTTRN_HDR>" +
                "</pcmmoissinvttrn>";

        xml = xml.replace("%personneld%", materialTransactionRecord.getPersonnelId());
        xml = xml.replace("%workOrder%", materialTransactionRecord.getQaOrderNumber());
        xml = xml.replace("%currentDate%", simpleDateFormat.format(currentDate));
        xml = xml.replace("%warehouse%", materialTransactionRecord.getWarehouse());
        xml = xml.replace("%invAbbrev%", materialTransactionRecord.getInvAbbrev());
        xml = xml.replace("%locatorId%",materialTransactionRecord.getLocatorId() == null ? "" : String.valueOf(materialTransactionRecord.getLocatorId()));
        xml = xml.replace("%partNumber%", materialTransactionRecord.getPartNumber());
        xml = xml.replace("%partRev%", materialTransactionRecord.getPartRevision() == null ? "" : materialTransactionRecord.getPartRevision());
        xml = xml.replace("%qty%", String.valueOf(materialTransactionRecord.getQtyAccepted().negate()));
        xml = xml.replace("%lineNumber%", materialTransactionRecord.getLineNumber() == null ? "0" : String.valueOf(materialTransactionRecord.getLineNumber()));
        if(gHostTransDisp != null) {
            xml = xml.replace("%lotID%", gHostTransDisp.getLotCode() == null ? "" : gHostTransDisp.getLotCode());
            xml = xml.replace("%toLotID%", gHostTransDisp.getLotCode() == null ? "" : gHostTransDisp.getLotCode());
            xml = xml.replace("%mmmsrltTRNQty%", String.valueOf(gHostTransDisp.getQuantity().negate()));
            xml = xml.replace("%serialID%", gHostTransDisp.getSerialNum() == null ? "" : gHostTransDisp.getSerialNum());
            xml = xml.replace("%toSerialID%", gHostTransDisp.getSerialNum() == null ? "" : gHostTransDisp.getSerialNum());
        }

        return xml;
    }
}
