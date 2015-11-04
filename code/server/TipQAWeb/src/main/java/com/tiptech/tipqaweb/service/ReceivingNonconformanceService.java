package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingNonconformanceDAO;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingNonconformanceService {
  
    @Autowired
    private ReceivingNonconformanceDAO receivingNonconformanceDAO;
    
    public List getReceivingCorrectiveActionRecords(String businessUnit) {
        try {
            List receivingNonconformances = receivingNonconformanceDAO.getReceivingNonconformances(businessUnit,null,null,null,null,null,null);
            return receivingNonconformances;
        }
        catch (Exception e){
            throw e;
        }
    }
}