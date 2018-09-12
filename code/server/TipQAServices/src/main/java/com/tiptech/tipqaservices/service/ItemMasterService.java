/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.GItemMasterPartInfoResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetItemMasterQueryResponseDTO;
import com.tiptech.tipqaservices.dto.ItemMasterGetItemRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterRequestDTO;
import com.tiptech.tipqaservices.dto.ItemMasterResponseDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "ItemMasterService" )
@Scope( "singleton" )
public class ItemMasterService {

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private UserInfo userInfo;

    final static Logger logger = LogManager.getLogger( ItemMasterService.class );

    public ItemMasterResponseDTO getItemMaster ( ItemMasterRequestDTO req ) throws Exception {
        ItemMasterResponseDTO response = new ItemMasterResponseDTO();

        String bu = req.getBusinessUnit();
        if ( StringUtils.isEmpty( bu ) ) {
            bu = userInfo.getBusinessUnit();
        }

        List<String> buList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );

        GItemMaster item = itemDAO.getItemMaster( req.getPartNumber(), buList );
        
        response.setItemMaster( item );

        return response;
    }

    public String getTraceBySerialNumber ( ItemMasterGetItemRequestDTO request ) throws Exception {
        List<String> businessUnits = businessUnitService.getBusinessUnitList( request.getBusinessUnit() );
        String traceBySerialStatus = "";
        GItemMaster gItemMaster = itemDAO.getItemMaster( request.getPartNum(), businessUnits );

        try {
            traceBySerialStatus = gItemMaster.getTraceBySerialNumber();
        } catch ( Throwable th ) {
            String err = "Bad request parameter passed to getItemMaster(). Parameters = " + request.toString();
            logger.error( th.getMessage() );
            return err;
        }
        return traceBySerialStatus;
    }

    public GItemMasterPartInfoResponseDTO getPartInfo ( GItemMasterPartInfoRequestDTO request ) throws Exception {

        GItemMasterPartInfoResponseDTO response = itemDAO.getPartInfo( request );

        return response;

    }
    
    
    public GetItemMasterQueryResponseDTO getItemMasterQueryResult(GetItemMasterQueryRequestDTO request){
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GetItemMasterQueryResponseDTO response = itemDAO.getItemMasterQueryResult(request, businessUnitList);
        return response;
    }
}
