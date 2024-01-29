package com.tiptech.tipqaservices.service;

//import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
//import com.tiptech.tipqadatamodel.domain.AcIdsBum;
//import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
//import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
//import java.util.Map;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaservices.dto.ReceivingInspectionRequestDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


@Service(value = "ReceivingInspectionService")
@Scope("singleton")
public class ReceivingInspectionService {

    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;

    public List<ReceivingInspectionDTO> getReceivingInspectionRecords(ReceivingInspectionRequestDTO dto) throws Exception {
        if(isNull(dto) || isNull(dto.getActivateSupplierBySiteCode())){
            throw new IllegalArgumentException(objToString(dto, ReceivingInspectionRequestDTO.class));
        }
        String businessUnit = null, supplier = null, supplierSite = null;
//       String custNum, caWhoResp = null, 
//        RecordStatus recordStatus = null;
//        custNum = dto.getRestrictCustomer();
//        caWhoResp = dto.getLoginId();
        businessUnit = dto.getBusinessUnit();
        supplier = dto.getRestrictSupplier();
        supplierSite = dto.getRestrictSupplierSite();
        RecordStatus recordStatus = dto.getRecordStatus();
        Boolean activateSupplierBySiteCode = dto.getActivateSupplierBySiteCode().equals("T");

        List<RiRecord> receivingInspection = inspectionDAO.getReceivingInspections(
                supplier,
                businessUnit,
                activateSupplierBySiteCode,
                supplierSite,
                recordStatus);
        List<ReceivingInspectionDTO> receivingInspectionDTOList = new ArrayList(receivingInspection.size());
        for (RiRecord rirecord : receivingInspection) {
            if (!exportLicenseSvc.exportRestricted(rirecord.getPartNumber(), "", true)) {
                ReceivingInspectionDTO receivingInspectionDTO = new ReceivingInspectionDTO();
                BeanUtils.copyProperties(receivingInspectionDTO, rirecord);
                receivingInspectionDTOList.add(receivingInspectionDTO);
            }
        }
        return receivingInspectionDTOList;
    }
}

//@Service
//@Scope("singleton")
//public class ReceivingInspectionService {
//  
//    @Autowired
//    private InspectionDAO receivingInspectionDAO;
//    
//    public List<ReceivingInspectionDTO> getReceivingInspectionRecords(Map userMap, RecordStatus recordStatus) throws Exception {
//        AcIdsBum acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
//        String restrictedSupplier = acIdsBum.getRestrictSupplier();
//        GBusinessUnit gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
//        AcIdSupplierRel acIdSupplierRel = (AcIdSupplierRel) userMap.get("acIdSupplierRel");
//        
//        List<RiRecord> receivingInspections = receivingInspectionDAO.getReceivingInspections(restrictedSupplier, acIdSupplierRel.getBusinessUnit(), gBusinessUnit.getActivateSupplierBySiteCode(), acIdSupplierRel.getSiteCode(), recordStatus);
//        
//        List<ReceivingInspectionDTO> dtoList = new ArrayList(receivingInspections.size());
//        for (RiRecord riRecord: receivingInspections) {
//            ReceivingInspectionDTO receivingInspectionDTO = new ReceivingInspectionDTO();
//            BeanUtils.copyProperties(receivingInspectionDTO, riRecord);
//            dtoList.add(receivingInspectionDTO);
//        }
//        return dtoList;
//    }
//}
