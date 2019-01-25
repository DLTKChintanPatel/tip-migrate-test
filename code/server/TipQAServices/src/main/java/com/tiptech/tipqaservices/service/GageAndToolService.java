// LINT_TAG D7161A12CEE9DFCC7A285AF00C1C81FCFF087B6750E6D6838A3167A74055A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "GageAndToolService" )
@Scope( "singleton" )
public class GageAndToolService {

    final static Logger logger = LogManager.getLogger( GageAndToolService.class );

    @Autowired
    private GtStockRoomDAO stockRoomDao;
    
    @Autowired
    private UserInfo userInfo;
    
    public GtStockRoomListResponse getToolTypeToStockRoomLocation(BaseRequestDTO req) {
        GtStockRoomListResponse response = new GtStockRoomListResponse();
        List<AcGtAccess> gtAccess = stockRoomDao.getToolTypeToStockRoomRel(userInfo.getSecurityGroups(), req.getBusinessUnit());
        response.setGtAccess(gtAccess);
        return response;
    }
}
