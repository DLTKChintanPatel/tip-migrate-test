//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {
  
    @Autowired
    private InspectionDAO inspectionDAO;
    
    public List getReceivingCorrectiveActionRecords(Map userMap, RecordStatus recordStatus) {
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
            List receivingCorrectiveActions = inspectionDAO.getReceivingCorrectiveActions(
                                                businessUnit, 
                                                custNum, 
                                                supplier,
                                                supplierSite,
                                                caWhoResp,
                                                null, 
                                                recordStatus, 
                                                null);
            return receivingCorrectiveActions;
        }
        catch (Exception e){
            throw e;
        }
    }
}