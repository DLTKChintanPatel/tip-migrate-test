package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "CorrectiveActionService")
@Scope("singleton")
public class CorrectiveActionService {

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    public List<PortalCorrectiveActionResponseDTO> getPortalCorrectiveActionRecords(PortalRequestDTO dto) throws Exception {
//        String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
//        RecordStatus recordStatus = null;
//        businessUnit = dto.getBusinessUnit();
//        custNum = dto.getCustomer();
//        supplier = dto.getSupplier();
//        supplierSite = dto.getSiteCode();
//        caWhoResp = dto.getLoginId();
//        recordStatus = dto.getRecordStatus();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypes = allowDenyMap.get("CATypesView");
        
        
        List<Correct> receivingCorrectiveActions = correctiveActionDAO.getPortalCorrectiveActions(dto, caTypes);
        List<PortalCorrectiveActionResponseDTO> receivingCorrectiveActionResponseDTOList = new ArrayList(receivingCorrectiveActions.size());
        for (Correct correct : receivingCorrectiveActions) {
            if (!exportLicenseSvc.exportRestricted(correct.getCaPn(), "", true)) {
                PortalCorrectiveActionResponseDTO receivingCorrectiveActionResponseDTO = new PortalCorrectiveActionResponseDTO();
                BeanUtils.copyProperties(receivingCorrectiveActionResponseDTO, correct);
                receivingCorrectiveActionResponseDTOList.add(receivingCorrectiveActionResponseDTO);
            }    
        }
        return receivingCorrectiveActionResponseDTOList;
    }
}
