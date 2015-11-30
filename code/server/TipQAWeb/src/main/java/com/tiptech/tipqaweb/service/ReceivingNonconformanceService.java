//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingNonconformanceService {
  
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    public List<NonconformanceResponseDTO> getNonconformances(Map userMap, RecordStatus recordStatus) throws Exception{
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
            List<NonconformanceResponseDTO> receivingNonconformances = nonconformanceDAO.getNonconformances(
                                            businessUnit,
                                            custNum,
                                            supplier,
                                            siteCode,
                                            loginID,
                                            null,
                                            recordStatus,
                                            null);
            List<NonconformanceResponseDTO> dtoList = new ArrayList(receivingNonconformances.size());
            for (NonconformanceResponseDTO nonconform: receivingNonconformances){
                NonconformanceResponseDTO nonconformanceDTO = new NonconformanceResponseDTO();
                BeanUtils.copyProperties(nonconformanceDTO, nonconform);
                dtoList.add(nonconformanceDTO);
            }
            return dtoList;
        }
        catch (Exception e){
            throw e;
        }
    }
}