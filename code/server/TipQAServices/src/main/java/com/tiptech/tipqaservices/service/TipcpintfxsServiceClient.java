// LINT_TAG 537EDD47FE8B2B498B7298D551068D423F0FFA5504A93FA0E19C69DFE440E870
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Vendapproval;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.VendapprovalResponse;
import com.tiptech.tipqaservices.dto.TipcpintfxsServiceClientBaseResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.oxm.jaxb.Jaxb2Marshaller;
import org.springframework.stereotype.Service;

@Service(value = "TipcpintfxsServiceClient")
@Scope("singleton")
public class TipcpintfxsServiceClient extends BaseSOAPClient {

    private static final Logger log = LoggerFactory.getLogger(TipcpintfxsServiceClient.class);

    private static final String suffixWebserviceUrl = "/webservices/Tipcpintfxsws";
    
    @Autowired
    Jaxb2Marshaller marshaller;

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
}
