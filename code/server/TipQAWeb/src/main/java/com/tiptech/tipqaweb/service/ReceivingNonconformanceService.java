//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingNonconformanceDAO;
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
public class ReceivingNonconformanceService {
  
    @Autowired
    private ReceivingNonconformanceDAO receivingNonconformanceDAO;
    
    public List getReceivingCorrectiveActionRecords(Map userMap, RecordStatus recordStatus) {
        try {
            String businessUnit = null, custNum = null, supplier = null, siteCode = null, loginID = null;
            GBusinessUnit gBusinessUnit = null;
            AcIdsBum acIdsBum = null;
            boolean managedBySite = false;
            if (userMap.containsKey("gBusinessUnit")){
                 gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
                 businessUnit = gBusinessUnit.getBusinessUnit();
                 if (gBusinessUnit.getActivateSupplierBySiteCode().compareTo("T")==0)
                     managedBySite = true;
            }
            if (userMap.containsKey("acIdsBum")){
                acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
                custNum = acIdsBum.getRestrictCustomer();
                supplier = acIdsBum.getRestrictSupplier();
                if (managedBySite){
                    siteCode = acIdsBum.getRestrictSupplierSite();
                } else {
                    siteCode = null;
                }
                loginID = acIdsBum.getLoginid();
            }
            List receivingNonconformances = receivingNonconformanceDAO.getReceivingNonconformances(
                                            businessUnit,
                                            custNum,
                                            supplier,
                                            siteCode,
                                            loginID,
                                            null,
                                            recordStatus.toString(),
                                            null);
            return receivingNonconformances;
        }
        catch (Exception e){
            throw e;
        }
    }
}