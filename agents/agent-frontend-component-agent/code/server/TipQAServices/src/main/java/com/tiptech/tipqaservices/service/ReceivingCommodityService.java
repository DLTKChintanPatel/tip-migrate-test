// LINT_TAG C1B01107B899CE9401FA976996CCAC8F4B99A3D713BEDC4FFAC9464FB680018
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ReceivingCommodityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.dto.CommodityDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ReceivingCommodityService")
@Scope("singleton")
public class ReceivingCommodityService {
    
    @Autowired
    private ReceivingCommodityDAO receivingCommodityDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public List<CommodityDTO> getReceivingCommodityRecords(Map userMap, RecordStatus recordStatus) throws Exception {
        if(isNull(userMap)){
            throw new IllegalArgumentException(objToString(userMap, Map.class));
        }
        String supplier = null;
        String businessUnit = null;
        GBusinessUnit gBusinessUnit = null;
        AcIdsBum acIdsBum = null;
        List<String> businessUnits = null;
        
        if (userMap.containsKey("gBusinessUnit")){
            gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
            if(isNull(gBusinessUnit)){
                throw new IllegalArgumentException(objToString(gBusinessUnit, GBusinessUnit.class));
            }
            businessUnit = gBusinessUnit.getBusinessUnit();
        }
        
        if (userMap.containsKey("acIdsBum")){
            acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
            if(isNull(acIdsBum)){
                throw new IllegalArgumentException(objToString(acIdsBum, AcIdsBum.class));
            }
            supplier = acIdsBum.getRestrictSupplier();
        }
        
        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        }
        
        List<SrCommodityStatus> receivingCommodities = receivingCommodityDAO.getReceivingCommodities(supplier, businessUnits);
        List<CommodityDTO> dtoList = new ArrayList(receivingCommodities.size());
        for (SrCommodityStatus commodity: receivingCommodities){
            CommodityDTO commodityDTO = new CommodityDTO();
            BeanUtils.copyProperties(commodityDTO, commodity);
            dtoList.add(commodityDTO);
        }
        return dtoList; 
    }
}
