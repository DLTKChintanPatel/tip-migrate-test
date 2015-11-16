package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionRequestDTO;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {

    @Autowired
    private InspectionDAO inspectionDAO;

    public List getReceivingCorrectiveActionRecords(ReceivingCorrectiveActionRequestDTO dto) {
        try {
            String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
            RecordStatus recordStatus = null;
            businessUnit = dto.getBusinessUnit();
            custNum = dto.getRestrictCustomer();
            supplier = dto.getRestrictSupplier();
            supplierSite = dto.getRestrictSupplierSite();
            caWhoResp = dto.getLoginId();
            recordStatus = dto.getRecordStatus();
            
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
        } catch (Exception e) {
            throw e;
        }
    }
}
