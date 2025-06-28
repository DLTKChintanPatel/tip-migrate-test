// LINT_TAG BF5548AB6A358A255E21332CF5B98FE7AE334D7728BEC6E4C74194A897BA7BA7
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dao.TCMInventoryStatusDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatusReasonCode;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.domain.TcmTransaction;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.*;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "TCMCodeMaintenanceService")
@Scope("singleton")
public class TCMCodeMaintenanceService {

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private TCMAllocationStatusDAO TCMAllocationStatusDAO;

    @Autowired
    private TCMInventoryStatusDAO TCMInventoryStatusDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDao;

    // Inventory Status

    public TCMInventoryStatusListResponseDTO getInventoryStatusList(TCMInventoryStatusListRequestDTO request) {
        TCMInventoryStatusListResponseDTO response = new TCMInventoryStatusListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TCMInventoryStatus> tcmInventoryStatusList = TCMInventoryStatusDAO.getInventoryRecords(businessUnitList, request.getrStatus());
        response.setTcmInventoryStatusList(tcmInventoryStatusList);
        return response;
    }

    public TCMInventoryStatusResponseDTO createInventoryStatus(TCMInventoryStatusDTO request) throws Exception {
        TCMInventoryStatusResponseDTO response =  new TCMInventoryStatusResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<TCMInventoryStatus> existingRecords = TCMInventoryStatusDAO.getInventoryStatusByStatusList(request.getTitle(), businessUnitList);
        if (!existingRecords.isEmpty()) {
            if ("T".equals(request.getReactiveWhenDuplicate())) {
                request.setTcmInvStatPk(existingRecords.get(0).getTcmInvStatPk());
                return activateOrDeactivateInventoryStatus(request);
            }
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            if ("A".equals(existingRecords.get(0).getActive())) {
                response.setMessage("DUPLICATE_RECORD");
            } else {
                response.setMessage("REACTIVATE_CONFIRMATION_MESSAGE");
            }
            return response;
        }

        List<TCMInventoryStatus> changedRecords = new ArrayList<>();
        TCMInventoryStatus tcmInventoryStatus = new TCMInventoryStatus();
        if (!request.getTitle().isEmpty()) {
            tcmInventoryStatus.setTitle(request.getTitle());
        }
        if (!request.getDescription().isEmpty()) {
            tcmInventoryStatus.setDescription(request.getDescription());
        }
        if (!request.getBusinessUnit().isEmpty()) {
            tcmInventoryStatus.setBusinessUnit(request.getBusinessUnit());
        }
        if (!request.getActive().isEmpty()) {
            tcmInventoryStatus.setActive(request.getActive());
        }
        if (!request.getPreventCheckIn().isEmpty()) {
            tcmInventoryStatus.setPreventCheckIn(request.getPreventCheckIn());
        }
        if (!request.getPreventCheckOut().isEmpty()) {
            tcmInventoryStatus.setPreventCheckOut(request.getPreventCheckOut());
        }
        if (!request.getPreReleaseState().isEmpty()) {
            tcmInventoryStatus.setPreReleaseState(request.getPreReleaseState());
        }
        if (!request.getDefaultForNew().isEmpty()) {
            tcmInventoryStatus.setDefaultForNew(request.getDefaultForNew());
            if (request.getDefaultForNew().equals("T")) {
                List<String> businessUnits = businessUnitService.getChildBusinessUnits(request.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMInventoryStatus> defaultNewAllocList = TCMInventoryStatusDAO.getDefaultNewInventoryStatus(businessUnits, request.getStatus());
                for (TCMInventoryStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(request.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNew("F");
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }
        tcmInventoryStatus.setStatus(request.getStatus());
        if (!request.getInActive().isEmpty()) {
            tcmInventoryStatus.setInActive(request.getInActive());
        }
        if (!isNullorEmpty(request.getAlwTransAllocLabWorkOnly())) {
            tcmInventoryStatus.setAlwTransAllocLabWorkOnly(request.getAlwTransAllocLabWorkOnly());
        } else{
            tcmInventoryStatus.setAlwTransAllocLabWorkOnly("F");
        }
        if (!request.getDfltOpnCntnrTransVal().isEmpty()) {
            tcmInventoryStatus.setDfltOpnCntnrTransVal(request.getDfltOpnCntnrTransVal());
        }
        if(!isNullorEmpty(request.getPreventUseExpiredMaterial())) {
            tcmInventoryStatus.setPreventUseExpiredMaterial(request.getPreventUseExpiredMaterial());
        } else {
            tcmInventoryStatus.setPreventUseExpiredMaterial("F");
        }
        tcmInventoryStatus.setAuthor(request.getAuthor());
        tcmInventoryStatus.setAuthoredAt(dateUtils.getDateTime());
        changedRecords.add(tcmInventoryStatus);
        TCMAllocationStatusDAO.saveOrUpdateObjects(changedRecords);
        response.setTcmInventoryStatus(tcmInventoryStatus);
        return response;
    }

    public TCMInventoryStatusResponseDTO updateInventoryStatus(TCMInventoryStatusDTO request) throws Exception {
        TCMInventoryStatusResponseDTO response =  new TCMInventoryStatusResponseDTO();
        TCMInventoryStatus tcmInventoryStatus = TCMInventoryStatusDAO.getByPk(request.getTcmInvStatPk());
        List <TCMInventoryStatus> changedRecords = new ArrayList<>();
        if (tcmInventoryStatus == null) {
            throw new Exception("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }
        if (!request.getTitle().isEmpty() && !request.getTitle().equals(tcmInventoryStatus.getTitle())) {
            tcmInventoryStatus.setTitle(request.getTitle());
        }
        if (!request.getDescription().isEmpty() && !request.getDescription().equals(tcmInventoryStatus.getDescription())) {
            tcmInventoryStatus.setDescription(request.getDescription());
        }
        if (!request.getBusinessUnit().isEmpty() && !request.getBusinessUnit().equals(tcmInventoryStatus.getBusinessUnit())) {
            tcmInventoryStatus.setBusinessUnit(request.getBusinessUnit());
        }
        if (!request.getActive().isEmpty()) {
            tcmInventoryStatus.setActive(request.getActive());
        }
        if (!request.getPreventCheckIn().isEmpty()) {
            tcmInventoryStatus.setPreventCheckIn(request.getPreventCheckIn());
        }
        if (!request.getPreventCheckOut().isEmpty()) {
            tcmInventoryStatus.setPreventCheckOut(request.getPreventCheckOut());
        }
        if (!request.getPreReleaseState().isEmpty()) {
            tcmInventoryStatus.setPreReleaseState(request.getPreReleaseState());
        }
        tcmInventoryStatus.setStatus(request.getStatus());
        if (!request.getDefaultForNew().isEmpty()) {
            tcmInventoryStatus.setDefaultForNew(request.getDefaultForNew());
            if (request.getDefaultForNew().equals("T")) {
                List<String> businessUnits = businessUnitService.getChildBusinessUnits(userInfo.getBusinessUnit());
                businessUnits.add(request.getBusinessUnit());
                List<TCMInventoryStatus> defaultNewAllocList = TCMInventoryStatusDAO.getDefaultNewInventoryStatus(businessUnits, request.getStatus());
                for (TCMInventoryStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(request.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNew("F");
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }

        if(!isNullorEmpty(request.getDefaultForTraceConfig()) && request.getDefaultForTraceConfig().equals("T")) {
            updatePreviousDefaultForTraceConfigInventoryRecords(tcmInventoryStatus, changedRecords);
        }
        tcmInventoryStatus.setDefaultForTraceConfig(request.getDefaultForTraceConfig());
        if (!request.getDfltOpnCntnrTransVal().isEmpty()) {
            tcmInventoryStatus.setDfltOpnCntnrTransVal(request.getDfltOpnCntnrTransVal());
        }
        if (!request.getInActive().isEmpty()) {
            tcmInventoryStatus.setInActive(request.getInActive());
        }
        if (!isNullorEmpty(request.getAlwTransAllocLabWorkOnly())) {
            tcmInventoryStatus.setAlwTransAllocLabWorkOnly(request.getAlwTransAllocLabWorkOnly());
        } else{
            tcmInventoryStatus.setAlwTransAllocLabWorkOnly("F");
        }
        if(!isNullorEmpty(request.getPreventUseExpiredMaterial())) {
            tcmInventoryStatus.setPreventUseExpiredMaterial(request.getPreventUseExpiredMaterial());
        } else {
            tcmInventoryStatus.setPreventUseExpiredMaterial("F");
        }
        tcmInventoryStatus.setAuthor(userInfo.getLoginId());
        tcmInventoryStatus.setAuthoredAt(dateUtils.getDateTime());
        changedRecords.add(tcmInventoryStatus);
        TCMInventoryStatusDAO.saveOrUpdateObjects(changedRecords);
        response.setTcmInventoryStatus(tcmInventoryStatus);
        return response;
    }

    private void updatePreviousDefaultForTraceConfigInventoryRecords(TCMInventoryStatus inventoryStatus, List<TCMInventoryStatus> changedRecords) {
        List<String> businessUnitList = businessUnitDao.getBusinessUnitList(inventoryStatus.getBusinessUnit());
        List<TCMInventoryStatus> tcmInventoryStatusList = TCMInventoryStatusDAO.getDefaultForTraceConfigInventoryStatus(businessUnitList);
        for(TCMInventoryStatus tcmInventoryStatus : tcmInventoryStatusList) {
            if(tcmInventoryStatus.getTitle().equals(inventoryStatus.getTitle())) {
                continue;
            }
            boolean isExistInChangedList = false;
            for(TCMInventoryStatus changedTcmInventoryStatus : changedRecords) {
                if(tcmInventoryStatus.getTcmInvStatPk() == changedTcmInventoryStatus.getTcmInvStatPk()) {
                    changedTcmInventoryStatus.setDefaultForTraceConfig("F");
                    isExistInChangedList = true;
                    break;
                }
            }
            if(!isExistInChangedList) {
                tcmInventoryStatus.setDefaultForTraceConfig("F");
                changedRecords.add(tcmInventoryStatus);
            }
        }
    }


    public TCMInventoryStatusResponseDTO activateOrDeactivateInventoryStatus(TCMInventoryStatusDTO request) throws Exception {
        TCMInventoryStatusResponseDTO response =  new TCMInventoryStatusResponseDTO();
        TCMInventoryStatus tcmInventoryStatus = TCMInventoryStatusDAO.getByPk(request.getTcmInvStatPk());
        if (tcmInventoryStatus == null) {
            throw new Exception("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }
        tcmInventoryStatus.setActive(tcmInventoryStatus.getActive().equals("A") ? "I" : "A");
        tcmInventoryStatus.setAuthor(userInfo.getLoginId());
        tcmInventoryStatus.setAuthoredAt(dateUtils.getDateTime());
        TCMInventoryStatusDAO.update(tcmInventoryStatus);
        response.setTcmInventoryStatus(tcmInventoryStatus);
        return response;
    }

    // Allocation Status

    public TCMAllocationStatusListResponseDTO getAllocationStatusList(TCMAllocationStatusListRequestDTO request) {
        TCMAllocationStatusListResponseDTO response = new TCMAllocationStatusListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<TCMAllocationStatus> tcmAllocationStatusList = TCMAllocationStatusDAO.getAllocRecords(businessUnitList, request.getrStatus());
        for(TCMAllocationStatus allocationRecord: tcmAllocationStatusList) {
            List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList = TCMAllocationStatusDAO.getReasonCodeList(
                    allocationRecord.getAllocStatus(), allocationRecord.getBusinessUnit());
            allocationRecord.setReasonCodeList(allocationStatusReasonCodeList);
        }
        response.setAllocationStatusList(tcmAllocationStatusList);
        response.setIsDefaultNewAllocInParent("F");
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
        if (!isNullorEmpty(gBusinessUnit.getParentBu())) {
            List <String> parentBusinessUnits = new ArrayList<>();
            parentBusinessUnits.add(gBusinessUnit.getParentBu());
            List<TCMAllocationStatus> defaultNewAllocList = TCMAllocationStatusDAO.getDefaultNewAllocRecords(parentBusinessUnits);
            if (defaultNewAllocList.size() > 0) {
                response.setIsDefaultNewAllocInParent("T");
            }
        }
        return response;
    }

    public TCMAllocationStatusResponseDTO createAllocationStatus(TCMAllocationStatusDTO request) throws Exception {
        TCMAllocationStatusResponseDTO response =  new TCMAllocationStatusResponseDTO();
        List<TCMAllocationStatus> changedRecords = new ArrayList<TCMAllocationStatus>();

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<TCMAllocationStatus> existingAllocationStatusList = TCMAllocationStatusDAO.getTCMAllocationStatusList(request.getTitle(), businessUnitList);
        if (!existingAllocationStatusList.isEmpty()) {
            if ("T".equals(request.getReactiveWhenDuplicate())) {
                request.setTcmAllocStatPk(existingAllocationStatusList.get(0).getTcmAllocStatPk());
                request.setDefaultForNewAlloc(existingAllocationStatusList.get(0).getDefaultForNewAllocation());
                request.setPreventMaterialUsage(existingAllocationStatusList.get(0).getPreventMaterialUsage());
                return activateOrDeactivateAllocationStatus(request);
            }

            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            if ("A".equals(existingAllocationStatusList.get(0).getActive())) {
                response.setMessage("DUPLICATE_RECORD");
            } else {
                response.setMessage("REACTIVATE_CONFIRMATION_MESSAGE");
            }
            return response;
        }

        TCMAllocationStatus tcmAllocationStatus = new TCMAllocationStatus();
        if (!request.getTitle().isEmpty()) {
            tcmAllocationStatus.setAllocStatus(request.getTitle());
        }
        if (!request.getDescription().isEmpty()) {
            tcmAllocationStatus.setDescription(request.getDescription());
        }
        if (!request.getBusinessUnit().isEmpty()) {
            tcmAllocationStatus.setBusinessUnit(request.getBusinessUnit());
        }
        if (!request.getActive().isEmpty()) {
            tcmAllocationStatus.setActive(request.getActive());
        }
        tcmAllocationStatus.setHostTransactionTypeId(request.getHostTransactionTypeId());
	tcmAllocationStatus.setTransactionType(request.getTransactionType());
        if (!request.getDefaultForNewAlloc().isEmpty()) {
            tcmAllocationStatus.setDefaultForNewAllocation(request.getDefaultForNewAlloc());
            if (request.getDefaultForNewAlloc().equals("T")) {
                List <String> businessUnits = businessUnitService.getChildBusinessUnits(request.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMAllocationStatus> defaultNewAllocList = TCMAllocationStatusDAO.getDefaultNewAllocRecords(businessUnits);
                for (TCMAllocationStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getAllocStatus().equals(request.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNewAllocation("F");
                        TCMAllocationStatusDAO.update(defaultNewAllocStatus);
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }
        TCMAllocationStatusDAO.saveOrUpdateObjects(changedRecords);
        if (!request.getPreventMaterialUsage().isEmpty()) {
            tcmAllocationStatus.setPreventMaterialUsage(request.getPreventMaterialUsage());
        }
        tcmAllocationStatus.setAuthor(request.getAuthor());
        tcmAllocationStatus.setAuthoredAt(dateUtils.getDateTime());
        if (!request.getSuppressHostDeAllocation().isEmpty()) {
            tcmAllocationStatus.setSuppressHostDeAllocation(request.getSuppressHostDeAllocation());
        }
        TCMAllocationStatusDAO.create(tcmAllocationStatus);
        changedRecords.add(tcmAllocationStatus);
        for(TCMAllocationStatus allocationRecord: changedRecords) {
            List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList = TCMAllocationStatusDAO.getReasonCodeList(
                    allocationRecord.getAllocStatus(), allocationRecord.getBusinessUnit());
            allocationRecord.setReasonCodeList(allocationStatusReasonCodeList);
        }
        response.setTcmAllocationStatusList(changedRecords);
        return response;
    }

    public TCMAllocationStatusResponseDTO updateAllocationStatus(TCMAllocationStatusDTO request) throws Exception {
        TCMAllocationStatusResponseDTO response = new TCMAllocationStatusResponseDTO();
        TCMAllocationStatus tcmAllocationStatus = TCMAllocationStatusDAO.getByPk(request.getTcmAllocStatPk());
        List<TCMAllocationStatus> changedRecords = new ArrayList<TCMAllocationStatus>();
        if (tcmAllocationStatus == null) {
            throw new Exception("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }
        if (!request.getTitle().isEmpty() && !request.getTitle().equals(tcmAllocationStatus.getAllocStatus())) {
            tcmAllocationStatus.setAllocStatus(request.getTitle());
        }
        if (!request.getDescription().isEmpty() && !request.getDescription().equals(tcmAllocationStatus.getDescription())) {
            tcmAllocationStatus.setDescription(request.getDescription());
        }
        if (!request.getBusinessUnit().isEmpty() && !request.getBusinessUnit().equals(tcmAllocationStatus.getBusinessUnit())) {
            tcmAllocationStatus.setBusinessUnit(request.getBusinessUnit());
        }
        if (!request.getActive().isEmpty()) {
            tcmAllocationStatus.setActive(request.getActive());
        }
        tcmAllocationStatus.setHostTransactionTypeId(request.getHostTransactionTypeId());
        if (!request.getTransactionType().isEmpty()) {
            tcmAllocationStatus.setTransactionType(request.getTransactionType());
        }
        if (!request.getDefaultForNewAlloc().isEmpty()) {
            tcmAllocationStatus.setDefaultForNewAllocation(request.getDefaultForNewAlloc());
            if (request.getDefaultForNewAlloc().equals("T")) {
                List <String> businessUnits = businessUnitService.getChildBusinessUnits(request.getBusinessUnit());
                businessUnits.add(request.getBusinessUnit());
                List<TCMAllocationStatus> defaultNewAllocList = TCMAllocationStatusDAO.getDefaultNewAllocRecords(businessUnits);
                for (TCMAllocationStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getAllocStatus().equals(request.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNewAllocation("F");
                        TCMAllocationStatusDAO.update(defaultNewAllocStatus);
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }

        if (!request.getPreventMaterialUsage().isEmpty()) {
            tcmAllocationStatus.setPreventMaterialUsage(request.getPreventMaterialUsage());
        }

        if (!request.getSuppressHostDeAllocation().isEmpty()) {
            tcmAllocationStatus.setSuppressHostDeAllocation(request.getSuppressHostDeAllocation());
        }

        tcmAllocationStatus.setAuthor(userInfo.getLoginId());
        tcmAllocationStatus.setAuthoredAt(dateUtils.getDateTime());
        changedRecords.add(tcmAllocationStatus);
        TCMAllocationStatusDAO.saveOrUpdateObjects(changedRecords);
        for(TCMAllocationStatus allocationRecord: changedRecords) {
            List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList = TCMAllocationStatusDAO.getReasonCodeList(
                    allocationRecord.getAllocStatus(), allocationRecord.getBusinessUnit());
            allocationRecord.setReasonCodeList(allocationStatusReasonCodeList);
        }
        response.setTcmAllocationStatusList(changedRecords);
        return response;
    }

    public TCMAllocationStatusResponseDTO activateOrDeactivateAllocationStatus(TCMAllocationStatusDTO request) throws Exception {
        TCMAllocationStatusResponseDTO response =  new TCMAllocationStatusResponseDTO();
        TCMAllocationStatus tcmAllocationStatus = TCMAllocationStatusDAO.getByPk(request.getTcmAllocStatPk());
        if (tcmAllocationStatus == null) {
            throw new Exception("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }
        tcmAllocationStatus.setActive(tcmAllocationStatus.getActive().equals("A") ? "I" : "A");
        if (!isNullorEmpty(request.getDefaultForNewAlloc())) {
            tcmAllocationStatus.setDefaultForNewAllocation(request.getDefaultForNewAlloc());
        }
        if (!isNullorEmpty(request.getPreventMaterialUsage())) {
            tcmAllocationStatus.setPreventMaterialUsage(request.getPreventMaterialUsage());
        }
        tcmAllocationStatus.setAuthor(userInfo.getLoginId());
        tcmAllocationStatus.setAuthoredAt(dateUtils.getDateTime());
        TCMAllocationStatusDAO.update(tcmAllocationStatus);
        response.setTcmAllocationStatus(tcmAllocationStatus);
        return response;
    }

    public AllocationStatusReasonCodeListDTO saveOrUpdateReasonCode(AllocationStatusReasonCodeListDTO req) throws Exception {
        AllocationStatusReasonCodeListDTO response = new AllocationStatusReasonCodeListDTO();

        if (req.isIsDeleting()) {
            for (int i = 0; i < req.getAllocationStatusReasonCodeList().size(); i++) {
                TCMAllocationStatusReasonCode reasonCodeRecord = req.getAllocationStatusReasonCodeList().get(i);
                TCMAllocationStatusDAO.deleteReasonCodeByPk(reasonCodeRecord.getTcmAllocStatReasonCodePk());
            }
        }

        if (!req.isIsDeleting()) {
            for (int i = 0; i < req.getAllocationStatusReasonCodeList().size(); i++) {
                TCMAllocationStatusReasonCode reasonCodeRecord = new TCMAllocationStatusReasonCode();
                BeanUtils.copyProperties(req.getAllocationStatusReasonCodeList().get(i), reasonCodeRecord);
                TCMAllocationStatusDAO.saveUpdateObject(reasonCodeRecord);
            }
        }

        List<TCMAllocationStatusReasonCode> allocationStatusReasonCodeList = TCMAllocationStatusDAO.getReasonCodeList(
                req.getAllocationStatusReasonCodeList().get(0).getAllocationStatus(), req.getAllocationStatusReasonCodeList().get(0).getBusinessUnit());
        response.setAllocationStatusReasonCodeList(allocationStatusReasonCodeList);

        return response;
    }
}
