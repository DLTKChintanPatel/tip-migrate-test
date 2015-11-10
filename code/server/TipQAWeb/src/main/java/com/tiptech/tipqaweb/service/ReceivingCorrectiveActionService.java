//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingCorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.CorrectiveActionDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqadatamodel.domain.Correct;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {
  
    @Autowired
    private ReceivingCorrectiveActionDAO receivingCorrectiveActionDAO;
    
    public List<CorrectiveActionDTO> getReceivingCorrectiveActionRecords(Map userMap, RecordStatus recordStatus) throws Exception {
        try {
            String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
            GBusinessUnit gBusinessUnit = null;
            AcIdsBum acIdsBum = null;
            if (userMap.containsKey("gBusinessUnit")){
                gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
                businessUnit = gBusinessUnit.getBusinessUnit();
            }
            if (userMap.containsKey("acIdsBum")){
                acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
                custNum = acIdsBum.getRestrictCustomer();
                supplier = acIdsBum.getRestrictSupplier();
                supplierSite = acIdsBum.getRestrictSupplierSite();
                caWhoResp = acIdsBum.getLoginid();
            }
            List<Correct> receivingCorrectiveActions = receivingCorrectiveActionDAO.getReceivingCorrectiveActions(
                                                businessUnit, 
                                                custNum, 
                                                supplier,
                                                supplierSite,
                                                caWhoResp,
                                                null, 
                                                recordStatus, 
                                                null);
            List<CorrectiveActionDTO> dtoList = new ArrayList(receivingCorrectiveActions.size());
            for (Correct correct: receivingCorrectiveActions){
                CorrectiveActionDTO correctiveActionDTO = new CorrectiveActionDTO();
                BeanUtils.copyProperties(correctiveActionDTO, correct);
                dtoList.add(correctiveActionDTO);
            }
            return dtoList;
        }
        catch (Exception e){
            throw e;
        }
    }
}