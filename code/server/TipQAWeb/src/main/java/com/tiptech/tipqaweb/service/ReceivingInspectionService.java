package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ReceivingInspectionDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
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
public class ReceivingInspectionService {
  
    @Autowired
    private ReceivingInspectionDAO receivingInspectionDAO;
    
    public List<ReceivingInspectionDTO> getReceivingInspectionRecords(Map userMap, RecordStatus recordStatus) throws Exception {
        AcIdsBum acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
        String restrictedSupplier = acIdsBum.getRestrictSupplier();
        GBusinessUnit gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
        AcIdSupplierRel acIdSupplierRel = (AcIdSupplierRel) userMap.get("acIdSupplierRel");
        
        List<RiRecord> receivingInspections = receivingInspectionDAO.getReceivingInspections(restrictedSupplier, acIdSupplierRel.getBusinessUnit(), gBusinessUnit.getActivateSupplierBySiteCode(), acIdSupplierRel.getSiteCode(), recordStatus);
        
        List<ReceivingInspectionDTO> dtoList = new ArrayList(receivingInspections.size());
        for (RiRecord riRecord: receivingInspections) {
            ReceivingInspectionDTO receivingInspectionDTO = new ReceivingInspectionDTO();
            BeanUtils.copyProperties(receivingInspectionDTO, riRecord);
            dtoList.add(receivingInspectionDTO);
        }
        return dtoList;
    }
}
