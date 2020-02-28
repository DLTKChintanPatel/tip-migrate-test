package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.Vendapproval;
import com.tiptech.tipqaservices.deltek.tipcpintfxsservice.VendapprovalResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class TipcpintfxsServiceClient extends BaseSOAPClient {

    private static final Logger log = LoggerFactory.getLogger(TipcpintfxsServiceClient.class);

    private static final String suffixWebserviceUrl = "/webservices/Tipcpintfxsws";

    public VendapprovalResponse updateVendor(String vendorId, String status, AgentInfoDTO agentInfo) {
        VendapprovalResponse response = new VendapprovalResponse();
        Vendapproval request = new Vendapproval();
        QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
        request.setCompanyId(deltekOptions.companyID);
        request.setSystemName(deltekOptions.deltekSystem);
        request.setDocument(processXMLStringForDocumentOfVendorUpdate(vendorId, status));
        response = (VendapprovalResponse) makeSOAPRequest(deltekOptions.webServiceURL + suffixWebserviceUrl,
                request,
                deltekOptions.wSTokenUsername,
                deltekOptions.wSTokenPassword);
        return response;
    }

    private String processXMLStringForDocumentOfVendorUpdate(String vendId, String vendStatus) {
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
