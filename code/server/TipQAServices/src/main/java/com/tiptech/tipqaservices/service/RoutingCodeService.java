/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RoutingDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.RoutingDataResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateResponseDTO;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author rs
 */

@Service(value = "RoutingCodeService")
public class RoutingCodeService {
    
    @Autowired 
    private GRouteCodeDAO routeCodeDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
   public RoutingListResponseDTO getRoutingList(RoutingListRequestDTO req){
       RoutingListResponseDTO response = new RoutingListResponseDTO();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       response.setRouteList(routeCodeDAO.getRouteCodeQuery(req, businessUnitList));
       return response;
   }
   
   public RoutingDataResponseDTO getRoutingData(RoutingDataRequestDTO req){
       RoutingDataResponseDTO response = new RoutingDataResponseDTO();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       response.setRouteCode(routeCodeDAO.getRouteCodeDetail(req.getRouteCode(), req.getRouteRev(), businessUnitList));
       response.setOperationSteps(routeCodeDAO.getRouteOperationDetail(req.getRouteCode(), req.getRouteRev(), businessUnitList));
       return response;
   }
   
   public RoutingUpdateResponseDTO createSaveRoutingData(RoutingUpdateRequestDTO req) throws SQLException{
       RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
       
       Date now = dateUtils.getCurrentDBDate();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       
       if(req.isIsNew()){
            GRouteCode routeNew = req.getRouteCode();
            
            List<GRouteCode> codeList = routeCodeDAO.getRouteCodeList(routeNew.getRouteCode(), null, businessUnitList);
            if(codeList.size() > 0){
                //dup routecode
            }else{
     
                routeNew.setDateModified(now);
                routeNew.setRStatus("A");
                routeCodeDAO.saveOrUpdateRouteCode(routeNew, true);

                List<GRouteOperationSteps> opSteps = req.getOperationSteps();
                if(opSteps != null && opSteps.size() > 0){
                    for(GRouteOperationSteps op : opSteps){
                        op.setRouteCode(routeNew.getRouteCode());
                        op.setRouteRev(routeNew.getRouteRev());
                        op.setBusinessUnit(routeNew.getBusinessUnit());
                        op.setRouteNumber(routeNew.getRouteNumber());
                        routeCodeDAO.saveOrUpdateRouteCodeOpStep(op, true);
                    }
                }

                response.setRouteCode(routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), businessUnitList));
                response.setOperationSteps(routeCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), businessUnitList));
            }
            
       }else{
           GRouteCode routeOld = routeCodeDAO.getRouteCodeDetail(req.getRouteCode().getRouteCode(), req.getRouteCode().getRouteRev(), businessUnitList);
           routeOld.setRStatus("I");
           routeCodeDAO.saveOrUpdateRouteCode(routeOld, false);
           
           GRouteCode routeNew = req.getRouteCode();
           routeNew.setDateModified(now);
           routeNew.setRouteRev(routeNew.getRouteRev()+1);
           routeCodeDAO.saveOrUpdateRouteCode(routeNew, true);
           
           List<GRouteOperationSteps> opSteps = req.getOperationSteps();
           for(GRouteOperationSteps op : opSteps){
               op.setRouteRev(routeNew.getRouteRev());
               routeCodeDAO.saveOrUpdateRouteCodeOpStep(op, true);
           }
           
           response.setRouteCode(routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), businessUnitList));
           response.setOperationSteps(routeCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), businessUnitList));
       }
       
       return response;
   }
   
   public BaseDTO deleteRoutingData(RoutingDataRequestDTO req){
       BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        GRouteCode route = routeCodeDAO.getRouteCodeDetail(req.getRouteCode(), req.getRouteRev(), businessUnitList);
        route.setRStatus("I");
        routeCodeDAO.saveOrUpdateRouteCode(route, false);
       return response;
   }
    
}
