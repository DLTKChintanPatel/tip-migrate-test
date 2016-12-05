//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WOStatusDAO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.WOStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusResponseDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class WOStatusService {
    
    @Autowired
    private WOStatusDAO woStatusDAO;
    
    public WOStatusResponseDTO getWOStatus(WOStatusRequestDTO request) throws Exception{
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, WOStatusRequestDTO.class));
        }

        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        List<String> serialsList = request.getSerials();
        String partNum = request.getPartNum();
        
        //DAO expects null, not empty parameters.
        if ((StringHelper.EMPTY_STRING).equals(businessUnit)) {
            businessUnit = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(masterBusinessUnit)) {
            masterBusinessUnit = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(orderNum)) {
            orderNum = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(operation)) {
            operation = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(stepOrder)) {
            stepOrder = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(subStepOrder)) {
            subStepOrder = null;
        }
        
        if ((StringHelper.EMPTY_STRING).equals(partNum)) {
            partNum = null;
        }
        if (serialsList != null && serialsList.size() <=0) {
            serialsList = null;
        }
        
        //Convert serialsList to string format expected by DAO:
        String serials = "";

        if (serialsList != null) {
            int noOfSerials = serialsList.size();
            for (int i=0; i < noOfSerials; i++) {
                serials = serials+"'"+serialsList.get(i)+"'";
                if(i != (noOfSerials-1)) {
                    serials = serials+", ";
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
        response.setTi(woStatusDAO.getWOTIRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum));
        
        return response;
    }
}
