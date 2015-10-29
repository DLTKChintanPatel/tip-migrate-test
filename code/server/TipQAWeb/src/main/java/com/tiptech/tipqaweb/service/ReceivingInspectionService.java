package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingInspectionDAO;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingInspectionService {
  
    @Autowired
    private ReceivingInspectionDAO receivingInspectionDAO;
    
    public List getReceivingInspectionRecords(String supplier, String businessUnit, String inspOrigin) {
        List receivingInspections = receivingInspectionDAO.getReceivingInspections(supplier, businessUnit, inspOrigin);
        return receivingInspections;
    }
}
