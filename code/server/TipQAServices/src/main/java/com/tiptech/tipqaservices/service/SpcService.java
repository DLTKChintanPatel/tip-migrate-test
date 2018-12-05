// LINT_TAG A93302C8F41717996A22D48E90D244758A847937B0AE4DF3E21FC383B3ED3BBB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SpcMachineDAO;
import com.tiptech.tipqadatamodel.dao.SpcSetupDAO;
import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.SpcMachineUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */
@Service(value = "SpcService")
public class SpcService {

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private SpcSetupDAO spcSetupDAO;
    
    @Autowired
    private SpcMachineDAO spcMachineDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private MemoService memoService;
    
    public SpcSetupListResponseDTO listSpcSetups(SpcSetupListRequestDTO request) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(request.getBusinessUnit());
        // businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<SpcSetupDTO> spcSetupDTOs = spcSetupDAO.listSpcSetups(businessUnits, null);
        SpcSetupListResponseDTO response = new SpcSetupListResponseDTO();
        response.setSpcSetupList(spcSetupDTOs);
        return response;
    }
    
    public SpcSetupSaveResponseDTO saveSpcSetup(SpcSetupSaveRequestDTO request) {
        SpcSetupSaveResponseDTO response = new SpcSetupSaveResponseDTO();
        SpcSetupDTO dto = new SpcSetupDTO();
        copyProperties(request.getSpcSetup(), dto);
        dto.setRevisedBy(userInfo.getLoginId());
        if(dto.isCommentsUpdated()) {
            dto.setCommentsMtsn(memoService.saveMemo("SPC", dto.getBusinessUnit(), dto.getCommentsText(), dto.getCommentsMtsn()));
        }
        response.setSpcSetup(spcSetupDAO.saveSpcSetup(dto));
        return response;
    }
    
    public SpcMachineListResponseDTO listSpcMachines(SpcMachineListRequestDTO req) {
        SpcMachineListResponseDTO response = new SpcMachineListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<SpcMachines> spcMachines = spcMachineDAO.listSpcMachines(businessUnits, req);
        response.setSpcMachineList(spcMachines);
        return response;
    }
    
    public SpcMachineUpdateResponseDTO updateSaveSpcMachine(SpcMachineUpdateRequestDTO request) throws Exception {
        SpcMachineUpdateResponseDTO response = new SpcMachineUpdateResponseDTO();
        if(!isNullorEmpty(request.getSpcMachine().getMachine()) && !request.getSpcMachine().getMachine().trim().isEmpty()) {
            List<String> businessUnits = new ArrayList<>();
            businessUnits.add(request.getBusinessUnit());
            SpcMachineListRequestDTO listRequest = new SpcMachineListRequestDTO();
            listRequest.setBusinessUnit(request.getSpcMachine().getBusinessUnit());
            listRequest.setMachine(request.getSpcMachine().getMachine());
            List<SpcMachines> findingCodes = spcMachineDAO.listSpcMachines(businessUnits, listRequest);
            if (!findingCodes.isEmpty() && request.isIsNew()) {
                response.setMessage("DUPLICATE_MACHINE_CODE");
            } else {
                if (!findingCodes.isEmpty() && !request.isIsNew()) {
                    request.getSpcMachine().setSpcMachinesPk(findingCodes.get(0).getSpcMachinesPk());
                }
                spcMachineDAO.updateSaveSpcMachine(request.getSpcMachine(), request.isIsNew());
                listRequest = new SpcMachineListRequestDTO();
                listRequest.setBusinessUnit(request.getSpcMachine().getBusinessUnit());
                listRequest.setMachine(request.getSpcMachine().getMachine());
                findingCodes = spcMachineDAO.listSpcMachines(businessUnits, listRequest);
                if (!findingCodes.isEmpty()) {
                    response.setSpcMachine(findingCodes.get(0));
                }
            }
        } else {
            response.setMessage("MISSING_MACHINE_CODE");
        }
        return response;
    }

    
    public BaseDTO deleteOrReactivateSpcMachine(SpcMachineDeleteOrReactivateRequestDTO request) {
        return spcMachineDAO.deleteOrReactivateSpcMachine(request);
    }
}