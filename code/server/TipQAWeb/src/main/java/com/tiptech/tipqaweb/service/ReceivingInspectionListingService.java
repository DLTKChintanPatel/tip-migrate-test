//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.InspectionListingDTO;
import java.util.ArrayList;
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
            List receivingInspectionListings = inspectionDAO.getReceivingInspectionListingRecords(businessUnit, masterBusinessUnit, OrderNum, operation, stepOrder, subStepOrder, ipType, serials);
            List<InspectionListingDTO> dtoList = new ArrayList(receivingInspectionListings.size());
            for (Object inspection: receivingInspectionListings){
                InspectionListingDTO inspectionListingDTO = new InspectionListingDTO();
                dtoList.add(inspectionListingDTO);
            }
            return dtoList;
        }
        catch (Exception e){
            throw e;
        }        
    }
}
