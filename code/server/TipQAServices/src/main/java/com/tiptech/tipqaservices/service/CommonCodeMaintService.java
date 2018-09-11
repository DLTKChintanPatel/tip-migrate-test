// LINT_TAG 3BDD9EC079048C83797833677180FB9A7E52DC167E3483DF676B01DB08895960
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GBinLocationCodesDAO;
import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
import com.tiptech.tipqaservices.dto.BinLocationListRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationListResponseDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.BinLocationUpdateResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "CommonCodeMaintService")
public class CommonCodeMaintService {
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GBinLocationCodesDAO gBinLocationCodesDAO;
    
    public BinLocationListResponseDTO getBinLocationList(BinLocationListRequestDTO request) throws Exception{
        BinLocationListResponseDTO response = new BinLocationListResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setBinRecordList(gBinLocationCodesDAO.getBinLocationCodes(request.getBinLocationCode(), request.getBinLocationCodeDesc(), request.getrStatus(), businessUnits));
        return response;
    }
    
    public BinLocationUpdateResponseDTO updateSaveBinLocation(BinLocationUpdateRequestDTO request) throws Exception{
        BinLocationUpdateResponseDTO response = new BinLocationUpdateResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBinLocationCodes binCode = gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits);
        if(binCode != null && request.getIsNew() == true){
            response.setMessage("DUPLICATE_BIN_LOCATION");
        }else{
            gBinLocationCodesDAO.updateSaveBinLocation(request.getBinRecord(),request.getIsNew());
            response.setBinRecord(gBinLocationCodesDAO.getBinLocationCode(request.getBinRecord().getBinLocationCode(), businessUnits));
        }
        
        return response;
    }
    
}
