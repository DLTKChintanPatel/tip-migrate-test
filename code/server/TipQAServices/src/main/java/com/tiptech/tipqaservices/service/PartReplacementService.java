/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.PartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.PartChangeResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterRequestDTO;
import com.tiptech.tipqaservices.dto.PartReplacementSnParameterResponseDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeRequestDTO;
import com.tiptech.tipqaservices.dto.UpdatePartChangeResponseDTO;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "PartReplacementService")
@Scope("singleton")
public class PartReplacementService {

    @Autowired
    private ItemDAO itemDAO;
    
    public PartReplacementSnParameterResponseDTO getSNParameter(PartReplacementSnParameterRequestDTO request){
        
        SnSetup snSetup = itemDAO.getSnSetup(request.getBusinessUnit());
        PartReplacementSnParameterResponseDTO response = new PartReplacementSnParameterResponseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        response.setUniqSnParameter(snSetup.getSnUniqueOrSnPn()); 
        return response;
    }
    
    public PartReplacementPartNumberResponseDTO getSNParameter(PartReplacementPartNumberRequestDTO request){
        
        SnUpperLevel snUpperLevel = itemDAO.getPnBySnUpperLevel(request.getBusinessUnit(), request.getSerialNumber());
        PartReplacementPartNumberResponseDTO response = new PartReplacementPartNumberResponseDTO();
        if(snUpperLevel !=null){
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Serial number is invalid or no part number associated to serial number"); 
        }
        response.setPartNumber(snUpperLevel.getUlPartNumber()); 
        return response;
    }
    
    public PartReplacementPartNumberResponseDTO getLlSNParameter(PartReplacementPartNumberRequestDTO request){
        
        SnLowerLevel snLowerLevel = itemDAO.getPnBySnLowerLevel(request.getBusinessUnit(), request.getSerialNumber());
        PartReplacementPartNumberResponseDTO response = new PartReplacementPartNumberResponseDTO();
        if(snLowerLevel !=null){
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }else{
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            response.setMessage("Serial number is invalid or no part number associated to serial number"); 
        }
        response.setPartNumber(snLowerLevel.getLlPartNumber()); 
        return response;
    }
    
    public PartChangeResponseDTO getRecordsToChangePart(PartChangeRequestDTO request){
        PartChangeResponseDTO response = new PartChangeResponseDTO();
        List<Object[]> queryResult = itemDAO.getRecordsToChangePart(request.getBusinessUnit(), request.getUlPartNumber(), request.getUlSerialNumber(),request.getLlPartNumber(),request.getLlSerailNumber());
        
        if(queryResult.size() > 1){
            response.setMessage("2");//Duplicate records found. Please Enter proper data.
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        else if(queryResult.isEmpty()){
            response.setMessage("0"); //No records found!
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        else{
            response.setMessage("1"); //One record found
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            Object resultObj[] = queryResult.get(0);
            String ulSerialNumber = (String) (resultObj[3]);
            String ulPartNumber = (String) (resultObj[2]);
            String llSerialNumber = (String) (resultObj[6]);
            String llPartNumber = (String) (resultObj[5]);
            BigDecimal llPk = ((BigDecimal) (resultObj[7]));
            response.setUlSerialNumber(ulSerialNumber);
            response.setUlPartNumber(ulPartNumber);
            response.setLlSerialNumber(llSerialNumber);
            response.setLlPartNumber(llPartNumber);
            response.setLowerLevelPK(llPk.toString());
        }
//        response.setPartNumber(snUpperLevel.getUlPartNumber()); 
        return response;
    }

    public UpdatePartChangeResponseDTO updateRecordsToChangePart(UpdatePartChangeRequestDTO request) {
        UpdatePartChangeResponseDTO response = new UpdatePartChangeResponseDTO();
        Boolean isSuccess = itemDAO.updateRecordsToChangePart(request.getBusinessUnit(), request.getUlPartNumber(), request.getUlSerialNumber(),request.getLlPartNumber(),request.getLlSerialNumber(),request.getLlPk(),request.getNewLLPartNumber(),request.getNewLLSerialNumber());
        
        if(isSuccess){
            response.setMessage("Record updated sccessfully");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
//        response.setPartNumber(snUpperLevel.getUlPartNumber()); 
        return response;
    }
    
    
    
}
