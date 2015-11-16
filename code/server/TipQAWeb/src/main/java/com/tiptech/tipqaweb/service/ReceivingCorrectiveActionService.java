package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionRequestDTO;
import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingCorrectiveActionService {

    @Autowired
    private InspectionDAO inspectionDAO;

    public List<ReceivingCorrectiveActionResponseDTO> getReceivingCorrectiveActionRecords(ReceivingCorrectiveActionRequestDTO dto) throws Exception {
        String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
        RecordStatus recordStatus = null;
        businessUnit = dto.getBusinessUnit();
        custNum = dto.getRestrictCustomer();
        supplier = dto.getRestrictSupplier();
        supplierSite = dto.getRestrictSupplierSite();
        caWhoResp = dto.getLoginId();
        recordStatus = dto.getRecordStatus();

        List<Correct> receivingCorrectiveActions = inspectionDAO.getReceivingCorrectiveActions(
                businessUnit,
                custNum,
                supplier,
                supplierSite,
                caWhoResp,
                null,
                recordStatus,
                null);
        List<ReceivingCorrectiveActionResponseDTO> receivingCorrectiveActionResponseDTOList = new ArrayList(receivingCorrectiveActions.size());
        for (Correct correct : receivingCorrectiveActions) {
            ReceivingCorrectiveActionResponseDTO receivingCorrectiveActionResponseDTO = new ReceivingCorrectiveActionResponseDTO();
            BeanUtils.copyProperties(receivingCorrectiveActionResponseDTO, correct);
            receivingCorrectiveActionResponseDTOList.add(receivingCorrectiveActionResponseDTO);
        }
        return receivingCorrectiveActionResponseDTOList;
    }
}
