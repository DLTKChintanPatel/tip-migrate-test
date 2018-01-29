//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WOStatusDAO;
import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.WOStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "WOStatusService")
@Scope("singleton")
public class WOStatusService {
    
    @Autowired
    private WOStatusDAO woStatusDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public WOStatusResponseDTO getWOStatus(WOStatusRequestDTO request) throws Exception{
        List<String> businessUnits = null;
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
        
        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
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
        List<WOIPRecordsDTO> woIpTempList = woStatusDAO.getWOIPRecords(businessUnits, orderNum, operation, stepOrder, subStepOrder, serials, partNum);
        List<WONCRecordsDTO> woNcTempList = woStatusDAO.getWONCRecords(businessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum);
        List<WOTCRecordsDTO> woTcTempList = woStatusDAO.getWOTCRecords(businessUnit, orderNum, operation, stepOrder, subStepOrder, serials, partNum);

        
        List<WOIPRecordsDTO> woIpList = new ArrayList();
        List<WONCRecordsDTO> woNcList = new ArrayList();
        List<WOTCRecordsDTO> woTcList = new ArrayList();
        for(WOIPRecordsDTO woIpItem: woIpTempList){
            if (!exportLicenseSvc.exportRestricted(woIpItem.getPartNumber(), "", false)) {
                woIpList.add(woIpItem);
            }
        }

        for(WONCRecordsDTO woNcItem: woNcTempList){
            if (!exportLicenseSvc.exportRestricted(woNcItem.getNcPartNumber(), "", false)) {
                woNcList.add(woNcItem);
            }
        }
        
        for(WOTCRecordsDTO woTcItem: woTcTempList){
            if (!exportLicenseSvc.exportRestricted(woTcItem.getUlPartNumber(), "", false)) {
                woTcList.add(woTcItem);
            }
        }
        
        response.setIp(woIpList);
        response.setNc(woNcList);
        response.setTc(woTcList);
        
        return response;
    }
}
