// LINT_TAG FEE3546A48AFEE95DB7EC0089B7E2B44266A1435536BDAF58F4247D4D52E0B6B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dao.TCMInventoryStatusDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnit;
import java.util.ArrayList;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Scope(value = "singleton")
@SuppressWarnings("Duplicates")
public class TCMCodeMaintenanceService {
    private final UserInfo userInfo;
    private final TCMAllocationStatusDAO allocationStatusDAO;
    private final TCMInventoryStatusDAO inventoryStatusDAO;
    private final BusinessUnitService unitService;
    private final DateUtils dateUtils;

    @Autowired
    public TCMCodeMaintenanceService(
            TCMAllocationStatusDAO allocationStatusDAO,
            UserInfo userInfo,
            BusinessUnitService unitService,
            DateUtils dateUtils,
            TCMInventoryStatusDAO inventoryStatusDAO) {
        this.allocationStatusDAO = allocationStatusDAO;
        this.inventoryStatusDAO = inventoryStatusDAO;
        this.userInfo = userInfo;
        this.unitService = unitService;
        this.dateUtils = dateUtils;
    }
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;

    public TCMAllocationStatusListResponseDTO getAllocationStatus(boolean active) {
        TCMAllocationStatusListResponseDTO response = new TCMAllocationStatusListResponseDTO();
        response.setAllocationStatusRecords(allocationStatusDAO.getAllocRecords(unitService.getBusinessUnitList(userInfo.getBusinessUnit()), active).stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList()));
        response.setIsDefaultNewAllocInParent("F");
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(userInfo.getBusinessUnit());
        if (!isNullorEmpty(gBusinessUnit.getParentBu())) {
            List <String> parentBusinessUnits = new ArrayList<String>();
            parentBusinessUnits.add(gBusinessUnit.getParentBu());
            List<TCMAllocationStatus> defaultNewAllocList = allocationStatusDAO.getDefaultNewAllocRecords(parentBusinessUnits);
            if (defaultNewAllocList.size() > 0) {
                response.setIsDefaultNewAllocInParent("T");
            }
        }
        return response;
    }

    public ResponseDTO getInventoryStatus(boolean active) {
        return new ResponseDTO<>(inventoryStatusDAO
                .getInventoryRecords(
                        unitService.getBusinessUnitList(
                                userInfo.getBusinessUnit()
                        ), active
                ).stream().map(TCMInventoryStatusDTO::new)
                .collect(Collectors.toList())
        );
    }

    public ResponseDTO setAllocationActive(long id, boolean active) throws UnsupportedBusinessUnit, ResourceNotFound {
        TCMAllocationStatus e = allocationStatusDAO.getByPk(id);

        if (e == null) {
            throw new ResourceNotFound("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
        }

        e.setActive(active ? "A" : "I");
        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        allocationStatusDAO.update(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    public ResponseDTO setInventoryActive(long id, boolean active) throws UnsupportedBusinessUnit, ResourceNotFound {
        TCMInventoryStatus e = inventoryStatusDAO.getByPk(id);

        if (e == null) {
            throw new ResourceNotFound("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
        }

        e.setActive(active ? "A": "I");
        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        inventoryStatusDAO.update(e);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }

    public ResponseDTO create(TCMAllocationStatusDTO dto) throws Exception {
        List <TCMAllocationStatus> changedRecords = new ArrayList<TCMAllocationStatus>();
        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );
        
        TCMAllocationStatus tcmAllocStatus = allocationStatusDAO.getTCMAllocationToCheckValidation(dto.getTitle(), dto.getDescription());
        if(tcmAllocStatus != null) {
            throw new Exception("A_DUPLICATE_RECORD_EXISTS_IN_DATABASE");
        }

        if (!g.contains(dto.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + dto.getBusinessUnit() + "}, Found " + g.toString());
        }

        TCMAllocationStatus e = new TCMAllocationStatus();
        if (!dto.getTitle().isEmpty()) {
            e.setTitle(dto.getTitle());
        }

        if (!dto.getDescription().isEmpty()) {
            e.setDescription(dto.getDescription());
        }

        if (!dto.getBusinessUnit().isEmpty()) {
            e.setBusinessUnit(dto.getBusinessUnit());
        }

        if (!dto.getActive().isEmpty()) {
            e.setActive(dto.getActive());
        }
        
        e.setHostTransactionTypeId(dto.getHostTransactionTypeId());
	
	e.setTransactionType(dto.getTransactionType());

        if (!dto.getDefaultForNewAlloc().isEmpty()) {
            e.setDefaultForNewAllocation(dto.getDefaultForNewAlloc());
            if (dto.getDefaultForNewAlloc().equals("T")) {
                List <String> businessUnits = unitService.getChildBusinessUnits(userInfo.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMAllocationStatus> defaultNewAllocList = allocationStatusDAO.getDefaultNewAllocRecords(businessUnits);
                for (TCMAllocationStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(dto.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNewAllocation("F");
                        allocationStatusDAO.update(defaultNewAllocStatus);
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }
        allocationStatusDAO.saveOrUpdateObjects(changedRecords);

        if (!dto.getPreventMaterialUsage().isEmpty()) {
            e.setPreventMaterialUsage(dto.getPreventMaterialUsage());
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        allocationStatusDAO.create(e);
        changedRecords.add(e);
        return new ResponseDTO<>(changedRecords.stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList())
        );
    }

    public ResponseDTO create(TCMInventoryStatusDTO dto) {
        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );
        
        List <TCMInventoryStatus> changedRecords = new ArrayList<TCMInventoryStatus>();
        
        if (!g.contains(dto.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + dto.getBusinessUnit() + "}, Found " + g.toString());
        }

        TCMInventoryStatus e = new TCMInventoryStatus();

        if (!dto.getTitle().isEmpty()) {
            e.setTitle(dto.getTitle());
        }

        if (!dto.getDescription().isEmpty()) {
            e.setDescription(dto.getDescription());
        }

        if (!dto.getBusinessUnit().isEmpty()) {
            e.setBusinessUnit(dto.getBusinessUnit());
        }

        e.setStatus(dto.getStatus());

        if (!dto.getActive().isEmpty()) {
            e.setActive(dto.getActive());
        }

        if (!dto.getPreventCheckIn().isEmpty()) {
            e.setPreventCheckIn(dto.getPreventCheckIn());
        }

        if (!dto.getPreventCheckOut().isEmpty()) {
            e.setPreventCheckOut(dto.getPreventCheckOut());
        }

        if (!dto.getPreReleaseState().isEmpty()) {
            e.setPreReleaseState(dto.getPreReleaseState());
        }

        if (!dto.getDefaultForNew().isEmpty()) {
            e.setDefaultForNew(dto.getDefaultForNew());
            if (dto.getDefaultForNew().equals("T")) {
                List <String> businessUnits = unitService.getChildBusinessUnits(userInfo.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMInventoryStatus> defaultNewAllocList = inventoryStatusDAO.getDefaultNewInventoryStatus(businessUnits, dto.getStatus());
                for (TCMInventoryStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(dto.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNew("F");
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }

        if (!dto.getInActive().isEmpty()) {
            e.setInActive(dto.getInActive());
        }
        if (!isNullorEmpty(dto.getAlwTransAllocLabWorkOnly()) ) {
            e.setAlwTransAllocLabWorkOnly(dto.getAlwTransAllocLabWorkOnly());
        }
        else{
            e.setAlwTransAllocLabWorkOnly("F");
        }
        
        if (!dto.getDfltOpnCntnrTransVal().isEmpty()) {
            e.setDfltOpnCntnrTransVal(dto.getDfltOpnCntnrTransVal());
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        
        changedRecords.add(e);
        allocationStatusDAO.saveOrUpdateObjects(changedRecords);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }

    public ResponseDTO patch(TCMAllocationStatusDTO dto) {
        TCMAllocationStatus e = allocationStatusDAO.getByPk(dto.getId());
        List <TCMAllocationStatus> changedRecords = new ArrayList<TCMAllocationStatus>();

        if (e == null) {
            throw new ResourceNotFound("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }

        if (!e.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + userInfo.getBusinessUnit() + "}, Found " + e.getBusinessUnit());
        }

        if (!dto.getTitle().isEmpty() && !dto.getTitle().equals(e.getTitle())) {
            e.setTitle(dto.getTitle());
        }

        if (!dto.getDescription().isEmpty() && !dto.getDescription().equals(e.getDescription())) {
            e.setDescription(dto.getDescription());
        }

        if (!dto.getBusinessUnit().isEmpty() && !dto.getBusinessUnit().equals(e.getBusinessUnit())) {
            e.setBusinessUnit(dto.getBusinessUnit());
        }

        if (!dto.getActive().isEmpty()) {
            e.setActive(dto.getActive());
        }
        
        e.setHostTransactionTypeId(dto.getHostTransactionTypeId());
        
        if (!dto.getTransactionType().isEmpty()) {
            e.setTransactionType(dto.getTransactionType());
        }

        if (!dto.getDefaultForNewAlloc().isEmpty()) {
            e.setDefaultForNewAllocation(dto.getDefaultForNewAlloc());
            if (dto.getDefaultForNewAlloc().equals("T")) {
                List <String> businessUnits = unitService.getChildBusinessUnits(userInfo.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMAllocationStatus> defaultNewAllocList = allocationStatusDAO.getDefaultNewAllocRecords(businessUnits);
                for (TCMAllocationStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(dto.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNewAllocation("F");
                        allocationStatusDAO.update(defaultNewAllocStatus);
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }

        if (!dto.getPreventMaterialUsage().isEmpty()) {
            e.setPreventMaterialUsage(dto.getPreventMaterialUsage());
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        //allocationStatusDAO.update(e);
        
        changedRecords.add(e);
        allocationStatusDAO.saveOrUpdateObjects(changedRecords);
        return new ResponseDTO<>(changedRecords.stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList())
        );
    }

    public ResponseDTO patch(TCMInventoryStatusDTO dto) {
        TCMInventoryStatus e = inventoryStatusDAO.getByPk(dto.getId());
        List <TCMInventoryStatus> changedRecords = new ArrayList<TCMInventoryStatus>();

        if (e == null) {
            throw new ResourceNotFound("THE_TARGET_RESOURCE_WAS_NOT_FOUND");
        }

        if (!e.getBusinessUnit().equals(userInfo.getBusinessUnit())) {
            throw new UnsupportedBusinessUnit("Expected {" + userInfo.getBusinessUnit() + "}, Found " + e.getBusinessUnit());
        }


        if (!dto.getTitle().isEmpty() && !dto.getTitle().equals(e.getTitle())) {
            e.setTitle(dto.getTitle());
        }

        if (!dto.getDescription().isEmpty() && !dto.getDescription().equals(e.getDescription())) {
            e.setDescription(dto.getDescription());
        }

        if (!dto.getBusinessUnit().isEmpty() && !dto.getBusinessUnit().equals(e.getBusinessUnit())) {
            e.setBusinessUnit(dto.getBusinessUnit());
        }

        e.setStatus(dto.getStatus());

        if (!dto.getActive().isEmpty()) {
            e.setActive(dto.getActive());
        }

        if (!dto.getPreventCheckIn().isEmpty()) {
            e.setPreventCheckIn(dto.getPreventCheckIn());
        }

        if (!dto.getPreventCheckOut().isEmpty()) {
            e.setPreventCheckOut(dto.getPreventCheckOut());
        }

        if (!dto.getPreReleaseState().isEmpty()) {
            e.setPreReleaseState(dto.getPreReleaseState());
        }

        if (!dto.getDefaultForNew().isEmpty()) {
            e.setDefaultForNew(dto.getDefaultForNew());
            if (dto.getDefaultForNew().equals("T")) {
                List <String> businessUnits = unitService.getChildBusinessUnits(userInfo.getBusinessUnit());
                businessUnits.add(userInfo.getBusinessUnit());
                List<TCMInventoryStatus> defaultNewAllocList = inventoryStatusDAO.getDefaultNewInventoryStatus(businessUnits, dto.getStatus());
                for (TCMInventoryStatus defaultNewAllocStatus : defaultNewAllocList) {
                    if (!defaultNewAllocStatus.getTitle().equals(dto.getTitle())) {
                        defaultNewAllocStatus.setDefaultForNew("F");
                        changedRecords.add(defaultNewAllocStatus);
                    }
                }
            }
        }
        
        if (!dto.getDfltOpnCntnrTransVal().isEmpty()) {
            e.setDfltOpnCntnrTransVal(dto.getDfltOpnCntnrTransVal());
        }

        if (!dto.getInActive().isEmpty()) {
            e.setInActive(dto.getInActive());
        }
        
        if (!isNullorEmpty(dto.getAlwTransAllocLabWorkOnly()) ) {
            e.setAlwTransAllocLabWorkOnly(dto.getAlwTransAllocLabWorkOnly());
        }
        else{
            e.setAlwTransAllocLabWorkOnly("F");
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());
        changedRecords.add(e);
        inventoryStatusDAO.saveOrUpdateObjects(changedRecords);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }
}
