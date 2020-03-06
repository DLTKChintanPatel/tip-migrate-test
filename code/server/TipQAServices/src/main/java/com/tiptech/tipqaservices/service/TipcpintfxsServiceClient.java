// LINT_TAG AE7596C2A2641333B54347F857FB28E2AA183C31B5CD8B1A9A0935E05DFCDFC4
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Tipqapcmcomp;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.TipqapcmcompResponse;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Vendapproval;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.VendapprovalResponse;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Tipqaasl;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.TipqaaslResponse;
import com.tiptech.tipqaservices.dto.TipcpintfxsServiceClientBaseResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;

@SuppressWarnings("DuplicatedCode")
@Service(value = "TipcpintfxsServiceClient")
@Scope("singleton")
public class TipcpintfxsServiceClient extends BaseSOAPClient {

    private static final Logger log = LoggerFactory.getLogger(TipcpintfxsServiceClient.class);

    private static final String suffixWebserviceUrl = "/webservices/Tipcpintfxsws";
    
    @Autowired
    Jaxb2Marshaller marshaller;

    @Autowired
    private DateUtils dateUtils;

    public TipcpintfxsServiceClientBaseResponseDTO updateVendorApproval(String vendorId, String status, String companyId, AgentInfoDTO agentInfo) {
        TipcpintfxsServiceClientBaseResponseDTO response =  new TipcpintfxsServiceClientBaseResponseDTO();
        Vendapproval request = new Vendapproval();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        status = formatTipVendStatusForDeltek(status);
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfVendorApprovalUpdate(vendorId, status));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        VendapprovalResponse vendaResponse = (VendapprovalResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword);
        if(vendaResponse != null) {
            response = new TipcpintfxsServiceClientBaseResponseDTO(vendaResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        return response;
    }

    public TipcpintfxsServiceClientBaseResponseDTO updateTipQaAsl(String itemId, String itemRvsnId, String prefVendCdValue, String vendorId, String transType, String companyId, AgentInfoDTO agentInfo) {
        TipcpintfxsServiceClientBaseResponseDTO response =  new TipcpintfxsServiceClientBaseResponseDTO();
        Tipqaasl request = new Tipqaasl();

        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        transType = formatTipAslTransTypeForDeltek(transType);
        request.setCompanyId(companyId);
        request.setSystemName(deltekOptions.deltekSystem);

        request.setDocument(processXMLStringForDocumentOfTipQaAslUpdate(itemId, itemRvsnId, prefVendCdValue, vendorId, transType));
        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        TipqaaslResponse tipqaaslResponse = (TipqaaslResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword);
        if(tipqaaslResponse != null) {
            response = new TipcpintfxsServiceClientBaseResponseDTO(tipqaaslResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        return response;
    }

    public TipcpintfxsServiceClientBaseResponseDTO testSoapConnection(String companyId, String systemName, String vendorId, AgentInfoDTO agentInfo) {
        TipcpintfxsServiceClientBaseResponseDTO response =  new TipcpintfxsServiceClientBaseResponseDTO();
        Vendapproval request = new Vendapproval();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(companyId);
        request.setSystemName(systemName);

        request.setDocument(processXMLStringForDocumentOfTestSoapConnection(vendorId));
        VendapprovalResponse vendaResponse = (VendapprovalResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword);
        if(vendaResponse != null) {
            response = new TipcpintfxsServiceClientBaseResponseDTO(vendaResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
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
        }else {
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
        xml = xml.replaceAll("%ITEM_RVSN_ID_VALUE%", itemRvsnId);
        xml = xml.replaceAll("%PREF_VEND_CD_VALUE%", prefVendCdValue);
        xml = xml.replaceAll("%VEND_ID_VALUE%", vendId);
        xml = xml.replaceAll("%TRANS_TYPE_VALUE%", transType);
        return xml;
    }

    private String processXMLStringForDocumentOfTestSoapConnection(String vendId) {
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                + "   <vendapproval xmlns=\"http://www.deltek.com/enterprise/integration/vendapproval\">"
                + "       <CPMVEND_VEND keys=\"VEND_ID\" tranType=\"SELECT\">"
                + "           <VEND_ID>%VEND_ID_VALUE%</VEND_ID>"
                + "       </CPMVEND_VEND>"
                + "   </vendapproval>";
        xml = xml.replaceAll("%VEND_ID_VALUE%", vendId);
        return xml;
    }

    public TipcpintfxsServiceClientBaseResponseDTO updateManufacturing(GHostTrans manufacturingRecord, AgentInfoDTO agentInfo) throws SQLException {
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        TipcpintfxsServiceClientBaseResponseDTO response =  new TipcpintfxsServiceClientBaseResponseDTO();

        Tipqapcmcomp request = new Tipqapcmcomp();
        request.setSystemName(deltekOptions.deltekSystem);
        request.setCompanyId(manufacturingRecord.getHostOrganization());
        request.setDocument(processXMLStringForDocumentOfManufacturingInsert(manufacturingRecord));

        log.debug("Making soap request: " + deltekOptions.webServiceURL + suffixWebserviceUrl);
        TipqapcmcompResponse ManufacResponse = (TipqapcmcompResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                marshaller,
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword);
        if(ManufacResponse != null) {
            response = new TipcpintfxsServiceClientBaseResponseDTO(ManufacResponse.getComDeltekEnterpriseSystemServerapiRemoteapiIntegrationMethodResponse());
        }
        return response;
    }

    private String processXMLStringForDocumentOfManufacturingInsert(GHostTrans manufacturingRecord) throws SQLException {
        String xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
                    + "<tipqapcmcomp xmlns=\"http://www.deltek.com/enterprise/integration/tipqapcmcomp\">"
                    + "   <PCMSFR_MOROUTLNCOMPL_HDR tranType=\"INSERT\">"
                    + "      <MO_ID>%MO_ID_VAL%</MO_ID>"
                    + "      <OP_ID>%OP_ID_VAL%</OP_ID>"
                    + "      <MO_OPER_ALT_NO>0</MO_OPER_ALT_NO>"
                    + "      <MO_OPER_SEQ_NO>%MO_OPER_SEQ_NO_VAL%</MO_OPER_SEQ_NO>"
                    + "      <MO_OPER_STEP_NO>%MO_OPER_STEP_NO%</MO_OPER_STEP_NO>"
                    + "      <TRANS_DT>%TRANS_DT_VAL%</TRANS_DT>"
                    + "      <COMPLETION_DT>%COMPLETION_DT_VAL%</COMPLETION_DT>"
                    + "      <COMPL_QTY>%COMPL_QTY_VAL%</COMPL_QTY>"
                    + "      <PCMSFR_MAINHDR tranType=\"UPDATE\">"
                    + "         <EMPL_ID>%EMPL_ID_VALUE%</EMPL_ID>"
                    + "      </PCMSFR_MAINHDR>"
                    + "   </PCMSFR_MOROUTLNCOMPL_HDR>"
                    + "</tipqapcmcomp>";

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
        Date currentDate = dateUtils.getCurrentDBDate();

        String transDate = sdf.format(currentDate);
        xml = xml.replaceAll("%TRANS_DT_VAL%", transDate);
        if (operationStatus != null && operationStatus.equals("C")) {
            Date compDate = manufacturingRecord.getDateCompleted();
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
}
