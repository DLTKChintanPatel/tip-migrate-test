// LINT_TAG B70A128E0B13534EC672294A1BA3E910A7954F9B44774EF257B2D4E070F33B6B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ReceivingDAO;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PoClauseDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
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
    private ReceivingDAO receivingDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private MemoService memoService;

    public List<ReceivingInspectionDTO> getReceivingInspectionRecords(ReceivingInspectionRequestDTO dto) throws Exception {
        if(isNull(dto) || isNull(dto.getActivateSupplierBySiteCode())){
            throw new IllegalArgumentException(objToString(dto, ReceivingInspectionRequestDTO.class));
        }
        String businessUnit = null;
        String supplier = null;
        String supplierSite = null;
        businessUnit = dto.getBusinessUnit();
        supplier = dto.getRestrictSupplier();
        supplierSite = dto.getRestrictSupplierSite();
        RecordStatus recordStatus = dto.getRecordStatus();
        Boolean activateSupplierBySiteCode = dto.getActivateSupplierBySiteCode().equals("T");

        List<RiRecord> receivingInspection = receivingDAO.getReceivingInspections(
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

    private String getLocalMemoText(String businessUnit, Long notesMtsn) {
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setBusinessUnit(businessUnit);
        memoReq.setModuleType("RI");
        memoReq.setrStatus("A");
        memoReq.setMtsn(notesMtsn);
        MemoResponseDTO memoText = memoService.getMemoText(memoReq, businessUnit);
        return memoText.getText();
    }
    
    public PoClauseDetailResponseDTO getPoClauseDetailList(PoClauseDetailRequestDTO req) {
        PoClauseDetailResponseDTO response = new PoClauseDetailResponseDTO();
        RiPoLineItem poRecord = receivingDAO.getPoRecord(req.getBusinessUnit(), req.getPoNumber(), req.getReleaseNum(), req.getPoLine());

        response.setPoLineMtsn(poRecord.getPurchNotesMtsn());
        response.setPoLineMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchNotesMtsn()));
        response.setPoLineAttachGrp(poRecord.getAttachmentGrp());
        
        response.setPoHeaderMtsn(poRecord.getPurchHeaderNotesMtsn());
        response.setPoHeaderMemoText(getLocalMemoText(req.getBusinessUnit(), poRecord.getPurchHeaderNotesMtsn()));
            
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<PoClauseDetailDTO> poClauseDetailList = receivingDAO.getPoClauseDetailList(businessUnits, req);
        PoClauseDetailDTO poClauseDetail;
        for (int i = 0; i < poClauseDetailList.size(); i++) {
            poClauseDetail = poClauseDetailList.get(i);
            poClauseDetail.setClauseMemoText(getLocalMemoText(poClauseDetail.getBusinessUnit(), poClauseDetail.getClauseMtsn()));
        }
        response.setPoClauseDetailList(poClauseDetailList);
        receivingDAO.updatePoDetailViewed(req.getBusinessUnit(), req.getRisn());
        return response;
    }
    
}