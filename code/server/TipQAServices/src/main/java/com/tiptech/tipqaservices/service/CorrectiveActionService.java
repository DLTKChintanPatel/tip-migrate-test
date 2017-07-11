package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CAListRequestDTO;
import com.tiptech.tipqaservices.dto.CAListResponseDTO;
import java.util.ArrayList;
import java.util.HashMap;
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

    public CAListResponseDTO getCAList(CAListRequestDTO request) {
        CAListResponseDTO response = new CAListResponseDTO();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();// need to update the method.
        List<String> caTypesToView = allowDenyMap.get("");// Need to update
        List<String> caTypesToEdit = allowDenyMap.get("");// Need to update
        List<CAListResultDTO> tempList = correctiveActionDAO.getCAList(request.getSupplier(), request.getBusinessUnit(), caTypesToView);
        List<CAListResultDTO> resultList = new ArrayList<>();
   
          
//        HashMap<String, String> CATypesAvailableToViewOnly = new HashMap<>();
//        
//        //CATypes which are available to view and/or edit
//        for(String key: caTypesToView){
//            CATypesAvailableToViewOnly.put(key, key);    //Key and value both are same
//        }
//        
//        //Keep CATypes which are available to view only(not available for edit)
//        for(String key: caTypesToEdit){
//            CATypesAvailableToViewOnly.remove(key);    //Key and value both are same
//        }
//        for(CAListResultDTO caRecord : resultList){
//            if (CATypesAvailableToViewOnly.containsKey(caRecord.getCaType())) {
//                caRecord.setIsCAViewOnly(Boolean.TRUE); 
//            }else{
//                caRecord.setIsCAViewOnly(Boolean.FALSE);
//            }
//        }
        response.setCAResponseDTO(tempList); 
        
        return response;
    }
}
