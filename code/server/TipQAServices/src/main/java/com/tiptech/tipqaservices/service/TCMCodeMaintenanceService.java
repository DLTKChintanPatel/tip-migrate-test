package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.dao.TCMInventoryStatusDAO;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMInventoryStatus;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.error.ResourceNotFoundError;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnitError;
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

    public ResponseDTO getAllocationStatus(boolean active) {
        return new ResponseDTO<>(allocationStatusDAO
                .getAllocRecords(
                        unitService.getBusinessUnitList(
                                userInfo.getBusinessUnit()
                        ), active
                ).stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList())
        );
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

    public ResponseDTO setAllocationActive(long id, boolean active) throws UnsupportedBusinessUnitError, ResourceNotFoundError {
        TCMAllocationStatus e = allocationStatusDAO.getByPk(id);

        if (e == null) {
            throw new ResourceNotFoundError("The target resource was not found");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
        }

        e.setActive(active);
        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        allocationStatusDAO.update(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    public ResponseDTO setInventoryActive(long id, boolean active) throws UnsupportedBusinessUnitError, ResourceNotFoundError {
        TCMInventoryStatus e = inventoryStatusDAO.getByPk(id);

        if (e == null) {
            throw new ResourceNotFoundError("The target resource was not found");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
        }

        e.setActive(active);
        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        inventoryStatusDAO.update(e);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }

    public ResponseDTO create(TCMAllocationStatusDTO dto) {
        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(dto.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + dto.getBusinessUnit() + "}, Found " + g.toString());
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
            e.setActive("A".equals(dto.getActive()));
        }

        if (!dto.getDefaultForNewAlloc().isEmpty()) {
            e.setDefaultForNewAllocation("T".equals(dto.getDefaultForNewAlloc()));
        }

        if (!dto.getPreventMaterialUsage().isEmpty()) {
            e.setPreventMaterialUsage("T".equals(dto.getPreventMaterialUsage()));
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        allocationStatusDAO.create(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    public ResponseDTO create(TCMInventoryStatusDTO dto) {
        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(dto.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + dto.getBusinessUnit() + "}, Found " + g.toString());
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
            e.setActive("A".equals(dto.getActive()));
        }

        if (!dto.getPreventCheckIn().isEmpty()) {
            e.setPreventCheckIn("T".equals(dto.getPreventCheckIn()));
        }

        if (!dto.getPreventCheckOut().isEmpty()) {
            e.setPreventCheckOut("T".equals(dto.getPreventCheckOut()));
        }

        if (!dto.getPreReleaseState().isEmpty()) {
            e.setPreReleaseState("T".equals(dto.getPreReleaseState()));
        }

        if (!dto.getDefaultForNew().isEmpty()) {
            e.setDefaultForNew("T".equals(dto.getDefaultForNew()));
        }

        if (!dto.getInActive().isEmpty()) {
            e.setInActive("T".equals(dto.getInActive()));
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        inventoryStatusDAO.create(e);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }

    public ResponseDTO patch(TCMAllocationStatusDTO dto) {
        TCMAllocationStatus e = allocationStatusDAO.getByPk(dto.getId());

        if (e == null) {
            throw new ResourceNotFoundError("The target resource was not found");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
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
            e.setActive("A".equals(dto.getActive()));
        }

        if (!dto.getDefaultForNewAlloc().isEmpty()) {
            e.setDefaultForNewAllocation("T".equals(dto.getDefaultForNewAlloc()));
        }

        if (!dto.getPreventMaterialUsage().isEmpty()) {
            e.setPreventMaterialUsage("T".equals(dto.getPreventMaterialUsage()));
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        allocationStatusDAO.update(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    public ResponseDTO patch(TCMInventoryStatusDTO dto) {
        TCMInventoryStatus e = inventoryStatusDAO.getByPk(dto.getId());

        if (e == null) {
            throw new ResourceNotFoundError("The target resource was not found");
        }

        List<String> g = unitService.getBusinessUnitList(
                userInfo.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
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
            e.setActive("A".equals(dto.getActive()));
        }

        if (!dto.getPreventCheckIn().isEmpty()) {
            e.setPreventCheckIn("T".equals(dto.getPreventCheckIn()));
        }

        if (!dto.getPreventCheckOut().isEmpty()) {
            e.setPreventCheckOut("T".equals(dto.getPreventCheckOut()));
        }

        if (!dto.getPreReleaseState().isEmpty()) {
            e.setPreReleaseState("T".equals(dto.getPreReleaseState()));
        }

        if (!dto.getDefaultForNew().isEmpty()) {
            e.setDefaultForNew("T".equals(dto.getDefaultForNew()));
        }

        if (!dto.getInActive().isEmpty()) {
            e.setInActive("T".equals(dto.getInActive()));
        }

        e.setAuthor(userInfo.getLoginId());
        e.setAuthoredAt(dateUtils.getDateTime());

        inventoryStatusDAO.update(e);
        return new ResponseDTO<>(new TCMInventoryStatusDTO(e));
    }
}
