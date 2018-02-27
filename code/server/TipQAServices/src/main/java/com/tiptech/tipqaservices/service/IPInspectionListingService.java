//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqaservices.dto.IPInspectionListDTO;
import com.tiptech.tipqaservices.dto.InspectionListingResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.LinkedList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "IPInspectionListingService")
@Scope("singleton")
public class IPInspectionListingService {
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    TestInspectListService testInspectListService;
    
    @Autowired
    ItemMasterHoldService itemMasterHoldService;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    public InspectionListingResponseDTO getIPInspectionListingRecords(String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String[] serials) throws Exception{
        StringBuilder serialsStr = new StringBuilder();
        if (serials != null && serials.length > 0){
            for (int i=0; i<serials.length; i++) {
                serialsStr.append("'");
                serialsStr.append(serials[i]);
                if (i<serials.length-1){
                    serialsStr.append("', ");
                }
                else{
                    serialsStr.append("' ");
                }
            }
        }

        List<String> availableSerials = new LinkedList<>();  
        if (serials != null) {
            availableSerials.addAll( Arrays.asList(serials)); //JPC 12/27/15 List of all serials from Host.
        }
        List<String> usedSerials = new ArrayList();

        if (operation != null)
            if ("".compareTo(operation)==0){
                operation = null;
            }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(businessUnit); 
        List<Object[]> receivingInspectionListings = inspectionDAO.getIPInspectionListingRecords(businessUnits, OrderNum, operation, stepOrder, subStepOrder, ipType, serialsStr.toString());
        List<IPInspectionListDTO> ipList = new ArrayList(receivingInspectionListings.size());
        for (Object[] inspection: receivingInspectionListings){
            IPInspectionListDTO ipInspectionListDTO = new IPInspectionListDTO();
            ipInspectionListDTO.setSerialNum((String)inspection[0]);
            ipInspectionListDTO.setIspn((BigDecimal)inspection[1]);
            ipInspectionListDTO.setIpsnStatus((String)inspection[2]);
            ipInspectionListDTO.setOperationCode((String)inspection[3]);
            ipInspectionListDTO.setStepOrder((BigDecimal)inspection[4]);
            ipInspectionListDTO.setStepOrderSub((BigDecimal)inspection[5]);
            ipInspectionListDTO.setDateInsp((Date)inspection[6]);
            ipInspectionListDTO.setStartedBy((String)inspection[7]);
            ipInspectionListDTO.setDateCompleted((Date)inspection[8]);
            ipInspectionListDTO.setInspBy((String)inspection[9]);
            ipInspectionListDTO.setPartNumber((String)inspection[10]);
            ipInspectionListDTO.setPartDesc((String)inspection[11]);
            ipList.add(ipInspectionListDTO);

            usedSerials.add((String)inspection[0]);  //Collect serials from inspections. 
        }

        availableSerials.removeAll(usedSerials);  //Remove all serial numbers used in inspections. 
        InspectionListingResponseDTO response = new InspectionListingResponseDTO();
        String partNumber = workOrderDAO.getGWorkOrder(OrderNum, businessUnit).getPartNumber();
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = testInspectListService.createItemMasterHoldRequest(partNumber, ItemMasterHoldCheck.COMPLETEIPINSPECTION, businessUnit, masterBusinessUnit);
        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO).isIsOnHold();
        response.setPartIsOnHold(partIsOnHold);
        
        response.setIpList(ipList);
        response.setAvailableSerials(availableSerials);

        return response;
    }
}
