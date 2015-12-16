//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqaweb.dto.InspectionListingResponseDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingInspectionListingService {
    @Autowired
    private InspectionDAO inspectionDAO;
    
    public List<InspectionListingResponseDTO> getReceivingInspectionListingRecords(String businessUnit, String masterBusinessUnit, String OrderNum, String operation, Integer stepOrder, Integer subStepOrder, String ipType, String[] serials) throws Exception{
        try{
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
            if ("".compareTo(operation)==0){
                operation = null;
            }
            List<Object[]> receivingInspectionListings = inspectionDAO.getReceivingInspectionListingRecords(businessUnit, masterBusinessUnit, OrderNum, operation, stepOrder, subStepOrder, ipType, serialsStr.toString());
            List<InspectionListingResponseDTO> dtoList = new ArrayList(receivingInspectionListings.size());
            for (Object[] inspection: receivingInspectionListings){
                InspectionListingResponseDTO inspectionListingDTO = new InspectionListingResponseDTO();
                inspectionListingDTO.setSerialNum((String)inspection[0]);
                inspectionListingDTO.setIspn((BigDecimal)inspection[1]);
                inspectionListingDTO.setIpsnStatus((String)inspection[2]);
                inspectionListingDTO.setOperationCode((String)inspection[3]);
                inspectionListingDTO.setStepOrder((BigDecimal)inspection[4]);
                inspectionListingDTO.setStepOrderSub((BigDecimal)inspection[5]);
                inspectionListingDTO.setDateInsp((Date)inspection[6]);
                inspectionListingDTO.setStartedBy((String)inspection[7]);
                inspectionListingDTO.setDateCompleted((Date)inspection[8]);
                inspectionListingDTO.setInspBy((String)inspection[9]);
                inspectionListingDTO.setPartNumber((String)inspection[10]);
                inspectionListingDTO.setPartDesc((String)inspection[11]);
                dtoList.add(inspectionListingDTO);
            }
            return dtoList;
        }
        catch (Exception e){
            throw e;
        }        
    }
}
