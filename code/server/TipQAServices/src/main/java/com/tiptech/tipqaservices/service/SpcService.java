// LINT_TAG F8F4B57D5D909BA516F6C497AC5D96CF34497A77E17D32983A56C0AA8F2608D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.SpcSetupDAO;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqaservices.dto.SpcSetupListRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveRequestDTO;
import com.tiptech.tipqaservices.dto.SpcSetupSaveResponseDTO;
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
    private BusinessUnitService businessUnitService;
    
    public SpcSetupListResponseDTO listSpcSetups(SpcSetupListRequestDTO request) {
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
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
        response.setSpcSetup(spcSetupDAO.saveSpcSetup(dto));
        return response;
    }
}