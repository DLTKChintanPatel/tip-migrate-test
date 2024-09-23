// LINT_TAG 7937B483B3093FFD6EB26E8DFA1BCE6EDA6EE4B6A19B5FE77F1B3279773D7D32
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ExportLicenseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.PurchasingDetailDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailReceipt;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailUpdatePo;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FullPurchasingDetailAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.GRouteCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanDTO;
import com.tiptech.tipqadatamodel.dto.InspectionPlanRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailAuditTrailResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseDeleteResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailClauseListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailMassUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailResponseDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.PurchasingDetailUpdateResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.InspectionPlanResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service(value = "PurchasingDetailService")
@Scope("singleton")
public class PurchasingDetailService {

    final static Logger logger = LogManager.getLogger(ItemMasterService.class);

    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Autowired
    private PurchasingDetailDAO purchasingDetailDao;

    @Autowired
    private RiSetupDAO riSetupDao;
    
    @Autowired
    private GRouteCodeDAO routeCodeDao;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<PurchasingDetailListResponseDTO> getPurchasingDetailList(PurchasingDetailListRequestDTO request) throws Exception {
        List<PurchasingDetailListResponseDTO> purchasingDetailList;
        List<String> businessUList = new ArrayList<>();
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        boolean activeBySiteCode = businessUnitRecord != null && "T".equals(businessUnitRecord.getActivateSupplierBySiteCode());
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        if ("T".equals(this.userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            businessUList = businessUnitService.getBuListWithEditViewAccessMenuItems(businessUnits, request.getLoginId(),
                                                                                    "RI", "RIfrmRiPoLineItem2");
        } else {
            businessUList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }

        Boolean allowProprietary = exportLicenseDAO.getAllowPropAttachments(request.getLoginId(), businessUnits);

        purchasingDetailList = purchasingDetailDao.getPuchasingDetailList(request, allowProprietary, businessUList, maxplus, activeBySiteCode);

        //Filtering with export license
        List<PurchasingDetailListResponseDTO> resultList = new ArrayList<>();
        for(PurchasingDetailListResponseDTO poDetail : purchasingDetailList) {
            if(!exportLicenseSvc.exportRestricted(poDetail.getPartNumber(), "", Boolean.TRUE)){
                resultList.add(poDetail);
            }
        }

        if (max > 0 && resultList.size() > max) {
            resultList.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            resultList.get(0).setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            resultList.subList(max, resultList.size()).clear();
        }

        return resultList;
    }

    public PurchasingDetailResponseDTO getPurchasingDetail(PurchasingDetailRequestDTO request) throws Exception {
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());

        response.setClauses(purchasingDetailDao.getPuchasingDetailClause(request.getPoNumber(), 
                request.getPoLine(), businessUnits, request.getReleaseNumber()));

        return response;
    }

    public PurchasingDetailResponseDTO getPurchasingDetailShipment(PurchasingDetailRequestDTO request) throws Exception {
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response.setShipments(purchasingDetailDao.getPuchasingDetailShipment(request.getPoNumber(), request.getPoLine(),
               request.getReleaseNumber(), businessUnits));
        return response;
    }

    public PurchasingDetailResponseDTO getPuchasingDetailReceiptsMbuCbuEnabled(PurchasingDetailRequestDTO request) throws Exception {
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        response.setReceipts(purchasingDetailDao.getPuchasingDetailReceiptsMbuCbuEnabled(request.getPoNumber(), request.getPoLine(), businessUnits));
        return response;
    }

    public List<PurchasingDetailClauseListResponseDTO> getPurchasingDetailClauseCodeList(PurchasingDetailClauseListRequestDTO request) throws Exception {
        List<PurchasingDetailClauseListResponseDTO> response;
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        response = purchasingDetailDao.getClauseCodes(businessUnits);

        return response;
    }

    public PurchasingDetailClauseCreateResponseDTO createPurchasingDetailClause(PurchasingDetailClauseCreateRequestDTO request) {
        return purchasingDetailDao.createClause(request.getBusinessUnit(), request.getPoNumber(), 
                request.getPoLine(), request.getClauseCode(), request.getMasterBusinessUnit(), request.getShipmentNum());
    }

    public PurchasingDetailClauseDeleteResponseDTO deletePurchasingDetailClause(PurchasingDetailClauseDeleteRequestDTO request) {
        PurchasingDetailClauseDeleteResponseDTO response = new PurchasingDetailClauseDeleteResponseDTO();
        response.setCompleted(false);

        response.setCompleted(purchasingDetailDao.deleteClause(request.getRiPoLineItemClausePk()));

        return response;
    }

    private PurchasingDetailUpdateResponseDTO PurchasingDetailUpdate(PurchasingDetailUpdatePo poRecord, RiSetup riSetup,
            String newRouteCode, String newPlanningStatus, String newInspRequired, String rStatusNeedsUpdate, 
            String activateOutboundPoRouting, String loginId, long mtsn, long attachmentGrp, String isAttachmentRevised) throws Exception {
        PurchasingDetailUpdateResponseDTO response = new PurchasingDetailUpdateResponseDTO();
        String validatePoInspRequired = riSetup.getPoInspRequiredValidate();

        boolean updateRouteCode = !StringHelper.isNullorEmpty(newRouteCode)
                && !newRouteCode.equals(poRecord.getRouteCode());

        boolean updateInspRequired = !StringHelper.isNullorEmpty(newInspRequired)
                && !newInspRequired.equals(poRecord.getInspRequired());

        boolean updateRStatus = (!StringHelper.isNullorEmpty(rStatusNeedsUpdate) 
                && rStatusNeedsUpdate.compareTo("true") == 0);

        boolean updatePlanningStatus = !(newPlanningStatus == null) && !StringHelper.areEqual(newPlanningStatus, poRecord.getPlanningStatus());
        
        String failedRecordMessage = "";

        if (updateInspRequired) {
            if (!"N".equals(validatePoInspRequired)) {
                boolean existingRiRecords = purchasingDetailDao.checkForExistingReceivers(poRecord.getPoNumber(), poRecord.getPoLine(),
                        poRecord.getReleaseNumber(), poRecord.getBusinessUnit());
                updateInspRequired = !existingRiRecords;
            }
            if (!updateInspRequired) {
                failedRecordMessage = failedRecordMessage + "PO Number = " + poRecord.getPoNumber() + " PO Line Number = "
                        + poRecord.getPoLine().toString() + " Release Number = " + poRecord.getReleaseNumber().toString()
                        + " Business Unit = " + poRecord.getBusinessUnit() + "\r\n";

            }
        }

        response.setMessage(failedRecordMessage);
        //only updateRelation records if there is something to updateRelation
        if ( updateRouteCode || updateInspRequired || updateRStatus || updatePlanningStatus || mtsn > -1 || "T".equals(isAttachmentRevised)) {
            RiPoLineItem poResponse = purchasingDetailDao.updatePoLineRecord(poRecord, loginId, newRouteCode,
                    newInspRequired,  poRecord.getrStatus(), newPlanningStatus, updateInspRequired, updateRouteCode, updateRStatus, updatePlanningStatus, mtsn, attachmentGrp);
            if ("T".equals(riSetup.getActivatePurchOutbound())) {
                purchasingDetailDao.processPurchasingOutbound(poRecord, newInspRequired);
            }
            if ("T".equals(activateOutboundPoRouting)) {
                purchasingDetailDao.processRoutingOutbound(poRecord.getPoNumber(), poRecord.getPoLine(), poRecord.getBusinessUnit());
            }
            response.setRiPoLineItem(poResponse);
        }

        return (response);
    }

    public PurchasingDetailUpdateResponseDTO processPurchasingDetailUpdate(PurchasingDetailUpdateRequestDTO request) throws Exception {
        PurchasingDetailUpdateResponseDTO response;
    
        logger.debug("loginId: " + request.getLoginId());
        //This call gets the RI Setup record with the highest revision
        RiSetup riSetup = riSetupDao.getSiConfig(request.getBusinessUnit());

        // handle text field
        long mtsn = request.getPurchaseNotesMtsn();
        long newMtsn = -1;
        if ( request.isPurchaseNotesChanged() ) {
            newMtsn = memoService.saveMemo("RI", request.getBusinessUnit(), request.getPurchaseNotes(), mtsn);
            //response.setPurchaseNotesMtsn((newMtsn));
        }
        //previous functionality had purchasingDetailUpdate returning a String message. and having the response just return newMtsn
        //now the method is returning the actual response
        response = PurchasingDetailUpdate(request.getPurchasingDetailRecord(),riSetup, 
                request.getNewRouteCode(),request.getNewPlanningStatus(), request.getNewInspRequired(), request.getrStatusNeedsUpdate(), 
                request.getActivateOutboundPoRouting(), request.getLoginId(), newMtsn, request.getAttachmentGrp(), request.getIsAttachmentRevised());

        return(response);
    }

    public PurchasingDetailMassUpdateResponseDTO reprocessPoLineItemRecords(PurchasingDetailMassUpdateRequestDTO request) throws Exception {
        PurchasingDetailMassUpdateResponseDTO response = new PurchasingDetailMassUpdateResponseDTO();
        List<PurchasingDetailUpdatePo> poLineRecords = request.getPurchasingDetailRecords();
        List<PurchasingDetailListResponseDTO> poLineItemList = new ArrayList<>();
        for (PurchasingDetailUpdatePo poLine: poLineRecords) {
            PurchasingDetailListResponseDTO dto = new PurchasingDetailListResponseDTO();
            RiPoLineItem poDb = purchasingDetailDao.reprocessPoLineItem(poLine, request.getLoginId());
            dto.setPoNumber(poDb.getPoNumber());
            dto.setPoLine(poDb.getPoLine());
            dto.setReleaseNumber(poDb.getReleaseNum());
            dto.setRevision(poDb.getRevision());
            dto.setBusinessUnit(poDb.getBusinessUnit());
            dto.setWhoModified(poDb.getWhoModified());
            dto.setDateModified(poDb.getDateModified());
            dto.setTransactionStatus(poDb.getTranstat());
            poLineItemList.add(dto);
        }
        response.setPurchasingDetailList(poLineItemList);
        return response;
    }
    
    public PurchasingDetailMassUpdateResponseDTO processPurchasingDetailMassUpdate(PurchasingDetailMassUpdateRequestDTO request) throws Exception {
        PurchasingDetailMassUpdateResponseDTO response = new PurchasingDetailMassUpdateResponseDTO();

        //This call gets the RI Setup record with the highest revision
        RiSetup riSetup = riSetupDao.getSiConfig(request.getBusinessUnit());

        List<PurchasingDetailUpdatePo> purchasingDetailRecords = request.getPurchasingDetailRecords();
        GBusinessUnit businessUnitRecord = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        boolean activeBySiteCode = businessUnitRecord != null && "T".equals(businessUnitRecord.getActivateSupplierBySiteCode());
        StringBuilder failedRecordMessage = new StringBuilder();
        String tempMessage;

        // negative value indicates to not change the MTSN value
        long mtsn = -1;
        //currently not updating planningStatus
        for (PurchasingDetailUpdatePo poRecord : purchasingDetailRecords) {
            tempMessage = PurchasingDetailUpdate(poRecord, riSetup, 
                request.getNewRouteCode(), poRecord.getPlanningStatus(), request.getNewInspRequired(), null,
                request.getActivateOutboundPoRouting(), request.getLoginId(), mtsn, -1, "F").getMessage();
            failedRecordMessage.append(tempMessage);
        }
        
        tempMessage = failedRecordMessage.toString();
        
        if (!StringHelper.isNullorEmpty(tempMessage)){
            tempMessage = "The Inspection Required Flag could not be changed for some Purchase Orders because of existing Receiving records.\r\n" +
                    "Receiving records exist for these Purhcase Orders:\r\n" +
                    tempMessage;
        }

        response.setPreventedRecordsMessage(tempMessage);
        
        List<PurchasingDetailListResponseDTO> purchasingDetailList;
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        
        Boolean allowProprietary = exportLicenseDAO.getAllowPropAttachments(request.getLoginId(), businessUnits);
        
        purchasingDetailList = purchasingDetailDao.getPuchasingDetailList(request.getQueryBuilderRequest(), allowProprietary, businessUnits, 0, activeBySiteCode);
        
        //Filtering with export license
        List<PurchasingDetailListResponseDTO> resultList = new ArrayList<>();
        for(PurchasingDetailListResponseDTO poDetail : purchasingDetailList){
            if(!exportLicenseSvc.exportRestricted(poDetail.getPartNumber(), "", Boolean.TRUE)) {
                resultList.add(poDetail);
            }
        }
        
        response.setPurchasingDetailList(resultList);
        
        return response;
    }
    
    public List<GRouteCodeResponseDTO> getRouteCodeList(BaseRequestDTO request){
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GRouteCodeResponseDTO> response = (List<GRouteCodeResponseDTO>)(Object)routeCodeDao.getRouteCodeList(businessUnitList);
        

        return response;
    }

    private BaseDTO updatePO(PurchasingDetailRequestDTO request, String action) throws Exception {
        BaseDTO response = new BaseDTO();
        RiPoLineItem poRecord = purchasingDetailDao.getRiPoLineItemRecord(request.getBusinessUnit(), 
                request.getPoLine(), request.getPoNumber(), request.getReleaseNumber(), 0);
        poRecord.setRStatus(action);
        boolean isSuccess = purchasingDetailDao.updatePoRecord(poRecord);
        response.setMessageType(isSuccess? EnumTypes.MESSAGE_TYPE.INFO : EnumTypes.MESSAGE_TYPE.ERROR);
        return response;
    }

    public BaseDTO deletePO(PurchasingDetailRequestDTO request) throws Exception {
        return updatePO(request, "I");
    }
    
    public BaseDTO reactivatePO(PurchasingDetailRequestDTO request) throws Exception {
        return updatePO(request, "A");
    }

    public PurchasingDetailAuditTrailResponseDTO getPoAuditTrail(PurchasingDetailRequestDTO request) {
        PurchasingDetailAuditTrailResponseDTO response = new PurchasingDetailAuditTrailResponseDTO();
        response.setAuditTrail(purchasingDetailDao.getPoAuditTrail(request));
        return response;
    }
    
    public FullPurchasingDetailAuditTrailResponseDTO getFullPoAuditTrail(PurchasingDetailRequestDTO request) {
        FullPurchasingDetailAuditTrailResponseDTO response = new FullPurchasingDetailAuditTrailResponseDTO();
        response.setAuditTrail(purchasingDetailDao.getFullPoAuditTrail(request));
        return response;
    }

    public InspectionPlanResponseDTO getInspectionPlans(InspectionPlanRequestDTO request) {
        
        InspectionPlanResponseDTO response = new InspectionPlanResponseDTO();
        List<InspectionPlanDTO> inspectionPlans = new ArrayList();
        List<String> businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        
        RiSetup riSetup = riSetupDao.getSiConfig(request.getBusinessUnit());
        
        inspectionPlans.addAll(purchasingDetailDao.getInspectionPlanForSpecificCriteria(businessUnits, 
                riSetup.getIgnorePartRev(), riSetup.getReqCritApproval(), request, userInfo.getRestrictCustomer(), null));
        
        if (!StringHelper.isNullorEmpty(request.getCommodity())) { 
            inspectionPlans.addAll(purchasingDetailDao.getInspectionPlanForCommodityToCommonCriteria(businessUnits, 
                    riSetup.getReqCritApproval(), request, null));
        }

        if (!StringHelper.isNullorEmpty(request.getPartGroup())) { 
            inspectionPlans.addAll(purchasingDetailDao.getInspectionPlanForPartGroupToCommonCriteria(businessUnits, 
                    riSetup.getReqCritApproval(), request, null));
        }
        
        List<String> clauseCodes = purchasingDetailDao.getClauseCodesWithHeader(businessUnits, request.getPoNumber(), request.getPoLine(), null);
        
        clauseCodes.stream().filter((clauseCode) -> (!StringHelper.isNullorEmpty(clauseCode))).forEachOrdered((clauseCode) -> {
            inspectionPlans.addAll(purchasingDetailDao.getInspectionPlanForClauseToCommonCriteria(businessUnits,
                    riSetup.getReqCritApproval(), request, clauseCode, null));
        });

        response.setInspectionPlans(inspectionPlans);

        return response;
    }
    
    public PurchasingDetailResponseDTO getPurchasingDetailForByReceiver(PurchasingDetailRequestDTO request) throws Exception {
        PurchasingDetailResponseDTO response = new PurchasingDetailResponseDTO();
        List<PurchasingDetailReceipt> receipts = purchasingDetailDao.getPuchasingDetailReceipts(request.getPoNumber(),
                    request.getPoLine(), request.getBusinessUnit());
        List<PurchasingDetailReceipt> filteredReceipts = receipts.stream().filter(rec -> request.getReceiverNumber().equals(rec.getReceiverNumber())).collect(Collectors.toList());
        response.setReceipts(filteredReceipts);
        return response;
    }
}
