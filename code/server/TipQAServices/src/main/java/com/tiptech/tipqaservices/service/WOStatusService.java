//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.WOStatusDAO;
import com.tiptech.tipqadatamodel.dto.WOIPRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WONCRecordsDTO;
import com.tiptech.tipqadatamodel.dto.WOTCRecordsDTO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusRequestDTO;
import com.tiptech.tipqaservices.dto.WOStatusResponseDTO;
import java.util.ArrayList;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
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
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private ItemMasterHoldService itemMasterHoldService;
    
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

        String holdPartNum = "";
        if(partNum == null || partNum.isEmpty()){
            GWorkOrders gWorkOrder = workOrderDAO.getGWorkOrder(orderNum, businessUnit);
            if(isNull(gWorkOrder)){
                throw new IllegalArgumentException(objToString(gWorkOrder, GWorkOrders.class));
            }
            holdPartNum = gWorkOrder.getPartNumber();
        }
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = new ItemMasterHoldRequestDTO();
        itemMasterHoldRequestDTO.setPartNumber(holdPartNum);
        itemMasterHoldRequestDTO.setHoldCheck(ItemMasterHoldCheck.COMPLETEIPINSPECTION);
        itemMasterHoldRequestDTO.setBusinessUnit(businessUnit);
        itemMasterHoldRequestDTO.setMasterBusinessUnit(masterBusinessUnit);
        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO).isIsOnHold();

        //Build response DTO:
        WOStatusResponseDTO response = new WOStatusResponseDTO();
        response.setPartIsOnHold(partIsOnHold);        
        List<WOIPRecordsDTO> woIpTempList = woStatusDAO.getWOIPRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serialsList, partNum);
        List<WONCRecordsDTO> woNcTempList = woStatusDAO.getWONCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serialsList, partNum);
        List<WOTCRecordsDTO> woTcTempList = woStatusDAO.getWOTCRecords(businessUnit, masterBusinessUnit, orderNum, operation, stepOrder, subStepOrder, serialsList, partNum);

        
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
