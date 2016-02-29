//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqaweb.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceListResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceListService {
    
    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;
    
    public NonconformanceListResponseDTO getNonconformanceList(NonconformanceListRequestDTO request) throws Exception{   
        String atRework = request.getAtRework();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        String partNum = request.getPartNum();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(orderNum)) orderNum = null;
        if ("".equals(operation)) operation = null;
        if ("".equals(stepOrder)) stepOrder = null;
        if ("".equals(subStepOrder)) subStepOrder = null;
        if ("".equals(partNum)) partNum = null;
        if (serialsList != null){
            if (serialsList.isEmpty()) serialsList = null;
        }        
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
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
        response.setNonconformanceList(nonconformanceListDAO.getNonconformanceList(atRework, businessUnit, masterBusinessUnit, serials, orderNum, operation, stepOrder, subStepOrder, partNum));
        return response;
    }
}
