package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TCMAllocationStatusDAO;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnitError;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Scope(value = "singleton")
public class TCMCodeMaintenanceService {
    private final static Logger l = LogManager.getLogger(TCMCodeMaintenanceService.class);
    private final UserInfo ssn;
    private final TCMAllocationStatusDAO dao;
    private final BusinessUnitService bus;
    private final DateUtils cal;

    @Autowired
    public TCMCodeMaintenanceService(TCMAllocationStatusDAO dao, UserInfo ssn, BusinessUnitService bus, DateUtils cal) {
        this.dao = dao;
        this.ssn = ssn;
        this.bus = bus;
        this.cal = cal;
    }

    public ResponseDTO<List<TCMAllocationStatusDTO>> getAllocationStatus(boolean active) {
        return new ResponseDTO<>(dao
                .getAllocRecords(
                        bus.getBusinessUnitList(
                                ssn.getBusinessUnit()
                        ), active
                ).stream().map(TCMAllocationStatusDTO::new)
                .collect(Collectors.toList())
        );
    }

    public ResponseDTO<TCMAllocationStatusDTO> setActive(long id, boolean active) throws UnsupportedBusinessUnitError {
        TCMAllocationStatus e = dao.getByPk(id);

        List<String> g = bus.getBusinessUnitList(
                ssn.getBusinessUnit()
        );

        if (!g.contains(e.getBusinessUnit())) {
            throw new UnsupportedBusinessUnitError("Expected {" + e.getBusinessUnit() + "}, Found " + g.toString());
        }

        e.setActive(active);
        e.setAuthor(ssn.getLoginId());
        e.setAuthoredAt(cal.getDateTime());

        dao.update(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    @SuppressWarnings("Duplicates")
    public ResponseDTO<TCMAllocationStatusDTO> create(TCMAllocationStatusDTO dto) {
        List<String> g = bus.getBusinessUnitList(
                ssn.getBusinessUnit()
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

        e.setActive(dto.isActive());
        e.setDefaultForNewAllocation(dto.isDefaultForNewAlloc());
        e.setPreventMaterialUsage(dto.isPreventMaterialUsage());

        e.setAuthor(ssn.getLoginId());
        e.setAuthoredAt(cal.getDateTime());

        dao.create(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }

    @SuppressWarnings("Duplicates")
    public ResponseDTO<TCMAllocationStatusDTO> patch(TCMAllocationStatusDTO dto) {
        TCMAllocationStatus e = dao.getByPk(dto.getId());

        List<String> g = bus.getBusinessUnitList(
                ssn.getBusinessUnit()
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

        if (dto.isActive() != e.isActive()) {
            e.setActive(dto.isActive());
        }

        if (dto.isDefaultForNewAlloc() != e.isDefaultForNewAllocation()) {
            e.setDefaultForNewAllocation(dto.isDefaultForNewAlloc());
        }

        if (dto.isPreventMaterialUsage() != e.isPreventMaterialUsage()) {
            e.setPreventMaterialUsage(dto.isPreventMaterialUsage());
        }

        e.setAuthor(ssn.getLoginId());
        e.setAuthoredAt(cal.getDateTime());

        dao.update(e);
        return new ResponseDTO<>(new TCMAllocationStatusDTO(e));
    }
}
