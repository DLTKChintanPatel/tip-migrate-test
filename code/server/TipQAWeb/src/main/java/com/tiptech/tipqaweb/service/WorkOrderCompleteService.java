package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteRequest;
import com.tiptech.tipqadatamodel.dto.WorkOrderCompleteResponse;
import java.math.BigDecimal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class WorkOrderCompleteService {
    
    @Autowired
    private ItemDAO itemDAO ;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public WorkOrderCompleteResponse calculateWorkOrderComplete(WorkOrderCompleteRequest workOrderCompleteRequest) {
        String defaultScrapOperation = new String();
        Long routeRev = 0L;
        BigDecimal orderQty = new BigDecimal(0L);
        GBusinessUnit gBusinessUnit = null;
        GItemMaster gItemMaster = null;
        
        WorkOrderCompleteResponse workOrderCompleteResponse = new WorkOrderCompleteResponse ();
        SnSetup snSetup = itemDAO.getSnSetup(workOrderCompleteRequest.getBusinessUnit());
        defaultScrapOperation = snSetup.getDfltScrapOpCode();
        
        GWorkOrders gWorkOrders = (GWorkOrders)workOrderDAO.getGWorkOrder(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
        routeRev = gWorkOrders.getRouteRev();
        orderQty = gWorkOrders.getOrderQty();
        
        gBusinessUnit  = (GBusinessUnit ) businessUnitDAO.getGBusinessUnit(workOrderCompleteRequest.getBusinessUnit());
        
        gItemMaster = itemDAO.getItemMaster(workOrderCompleteRequest.getOrderNum(), workOrderCompleteRequest.getBusinessUnit());
        
        if ((gBusinessUnit.getPrvntWoCloseOpenNc().equals("T")) &&  (gItemMaster.getPrvntWoCloseOpenNc().equals("T"))) {
            //long openNcCount = inspectionDAO.get
        }
            
            
        return workOrderCompleteResponse;
    }
    
}
