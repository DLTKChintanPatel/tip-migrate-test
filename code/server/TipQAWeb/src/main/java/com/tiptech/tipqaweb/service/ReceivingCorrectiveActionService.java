package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingCorrectiveActionDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {
  
    @Autowired
    private ReceivingCorrectiveActionDAO receivingCorrectiveActionDAO;
    
    public List getReceivingCorrectiveActionRecords(Map userMap) {
        try {
            GBusinessUnit businessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
            
            List receivingCorrectiveActions = receivingCorrectiveActionDAO.getReceivingCorrectiveActions(
                                                businessUnit.getBusinessUnit(), 
                                                businessUnit., 
                                                null, null, null, null, null, null);
            return receivingCorrectiveActions;
        }
        catch (Exception e){
            throw e;
        }
    }
}