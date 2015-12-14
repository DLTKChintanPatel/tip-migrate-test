//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.TraceableConfigurationListDAO;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationListResponseDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupRequestDTO;
import com.tiptech.tipqaweb.dto.TraceableConfigurationSetupResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TraceableConfigurationListService {
    
    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    public TraceableConfigurationListResponseDTO getTraceableConfigurationList(TraceableConfigurationListRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty parameters.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(orderNum)) orderNum = null;
        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null){    
            for (int i=0; i<serialsList.size(); i++){
                if (i<serialsList.size()-1){
                    serials = serials+"'"+serialsList.get(i)+"', ";
                } else {
                    serials = serials+"'"+serialsList.get(i)+"'";
                }
            }
        } else {
            serials = null;
        }
        TraceableConfigurationListResponseDTO response = new TraceableConfigurationListResponseDTO();
        response.setTCList(traceableConfigurationListDAO.getTraceableConfigurationList(businessUnit, masterBusinessUnit, orderNum, serials));
        return response;
    }
    
    public TraceableConfigurationSetupResponseDTO getTraceableConfigurationSetup(TraceableConfigurationSetupRequestDTO reqDTO) {
        TraceableConfigurationSetupResponseDTO respDTO = new TraceableConfigurationSetupResponseDTO ();
        SnSetup snSetup = itemDAO.getSnSetup(reqDTO.getBusinessUnit());
        respDTO.setLockULConfgCmnt(snSetup.getLockUlConfgCmnt());
        respDTO.setSubstWorkOrder(snSetup.getSubstWorkOrder());
        
        return respDTO;
    }
}
