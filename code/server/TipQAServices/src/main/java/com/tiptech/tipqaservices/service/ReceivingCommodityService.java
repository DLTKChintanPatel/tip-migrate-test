//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ReceivingCommodityDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.dto.CommodityDTO;
import com.tiptech.tipqadatamodel.enums.RecordStatus;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ReceivingCommodityService")
@Scope("singleton")
public class ReceivingCommodityService {
    
    @Autowired
    private ReceivingCommodityDAO receivingCommodityDAO;
    
    public List<CommodityDTO> getReceivingCommodityRecords(Map userMap, RecordStatus recordStatus) throws Exception {
        String supplier = null, businessUnit = null, masterBusinessUnit = null;
        GBusinessUnit gBusinessUnit = null;
        AcIdsBum acIdsBum = null;
        if (userMap.containsKey("gBusinessUnit")){
            gBusinessUnit = (GBusinessUnit)userMap.get("gBusinessUnit");
            businessUnit = gBusinessUnit.getBusinessUnit();
            masterBusinessUnit = gBusinessUnit.getParentBu();
        }
        if (userMap.containsKey("acIdsBum")){
            acIdsBum = (AcIdsBum)userMap.get("acIdsBum");
            supplier = acIdsBum.getRestrictSupplier();
        }
        List<SrCommodityStatus> receivingCommodities = receivingCommodityDAO.getReceivingCommodities(
                                                supplier, 
                                                businessUnit, 
                                                masterBusinessUnit);
        List<CommodityDTO> dtoList = new ArrayList(receivingCommodities.size());
        for (SrCommodityStatus commodity: receivingCommodities){
            CommodityDTO commodityDTO = new CommodityDTO();
            BeanUtils.copyProperties(commodityDTO, commodity);
            dtoList.add(commodityDTO);
        }
        return dtoList; 
    }
}
