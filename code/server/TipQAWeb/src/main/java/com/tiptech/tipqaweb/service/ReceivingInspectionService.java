package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingInspectionDAO;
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
public class ReceivingInspectionService {
  
    @Autowired
    private ReceivingInspectionDAO receivingInspectionDAO;
    
    public List getReceivingInspectionRecords(Map userMap, RecordStatus recordStatus) {
        AcIdsBum acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
        String restrictedSupplier = acIdsBum.getRestrictSupplier();
        GBusinessUnit gBusinessUnit = (GBusinessUnit)userMap.get("GBusinessUnit");
        List receivingInspections = receivingInspectionDAO.getReceivingInspections(restrictedSupplier, gBusinessUnit.getBusinessUnit(), gBusinessUnit.getActivateSupplierBySiteCode(), gBusinessUnit.getDefaultSiteCode(), recordStatus);
        return receivingInspections;
    }
}
