package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingCorrectiveActionDAO;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {
  
    @Autowired
    private ReceivingCorrectiveActionDAO receivingCorrectiveActionDAO;
    
    public List getReceivingCorrectiveActionRecords(String businessUnit) {
        try {
            List receivingCorrectiveActions = receivingCorrectiveActionDAO.getReceivingCorrectiveActions(businessUnit, "222", null, null, null, null, null, null);
            return receivingCorrectiveActions;
        }
        catch (Exception e){
            throw e;
        }
    }
}