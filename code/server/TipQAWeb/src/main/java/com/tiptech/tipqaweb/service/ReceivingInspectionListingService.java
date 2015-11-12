//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.InspectionListingDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.hibernate.engine.query.spi.sql.NativeSQLQueryReturn;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ReceivingInspectionListingService {
    @Autowired
    private InspectionDAO inspectionDAO;
    
    public List<InspectionListingDTO> getReceivingInspectionListingRecords(Map userMap, String OrderNum, String operation, String stepOrder, String subStepOrder, String ipType, String serials) throws Exception{
        try{
            String businessUnit = null, masterBusinessUnit = null;
            GBusinessUnit gBusinessUnit = null;
            if (userMap.containsKey("gBusinessUnit")){
                gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
                businessUnit = gBusinessUnit.getBusinessUnit();
                masterBusinessUnit = gBusinessUnit.getParentBu();
            }
            if (operation.compareTo("") == 0){
                operation = null;
            }
            if (stepOrder.compareTo("") == 0){
                stepOrder = null;
            }
            if (subStepOrder.compareTo("") == 0){
                subStepOrder = null;
            }
            if (serials.compareTo("") == 0){
                serials = null;
            }
            List<Object[]> receivingInspectionListings = inspectionDAO.getReceivingInspectionListingRecords(businessUnit, masterBusinessUnit, OrderNum, operation, stepOrder, subStepOrder, ipType, serials);
            List<InspectionListingDTO> dtoList = new ArrayList(receivingInspectionListings.size());
            for (Object[] inspection: receivingInspectionListings){
                InspectionListingDTO inspectionListingDTO = new InspectionListingDTO();
                inspectionListingDTO.setSerialNum((String)inspection[0]);
                inspectionListingDTO.setIspn((BigDecimal)inspection[1]);
                inspectionListingDTO.setIspnStatus((String)inspection[2]);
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
