//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.WOStatusDAO;
import com.tiptech.tipqaweb.dto.WOStatusRequestDTO;
import com.tiptech.tipqaweb.dto.WOStatusResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class WOStatusService {
    
    @Autowired
    private WOStatusDAO woStatusDAO;
    
    public WOStatusResponseDTO getWOStatus(WOStatusRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        List<String> serialsList = request.getSerials();
        String partNum = request.getPartNum();
        //DAO expects null, not empty parameters.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(orderNum)) orderNum = null;
        if ("".equals(operation)) operation = null;
        if ("".equals(stepOrder)) stepOrder = null;
        if ("".equals(subStepOrder)) subStepOrder = null;
        if (serialsList != null){
            if (serialsList.isEmpty()) serialsList = null;
        }
        if ("".equals(partNum)) partNum = null;
        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null){    
            for (int i=0; i<serialsList.size(); i++){
                if (i<serialsList.size()-1){
                    serials = serials+"'"+serialsList.get(i)+"', ";
                } else {
                    serials = serials+"'"+serialsList.get(i)+"'";
                }
            }
        } else {
            serials = null;
        }
        //Build response DTO:
        WOStatusResponseDTO response = new WOStatusResponseDTO();
        response.setIp(woStatusDAO.getWOIPRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum));
        response.setNc(woStatusDAO.getWONCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum));
        response.setTc(woStatusDAO.getWOTCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum));
        return response;
    }
}
