// LINT_TAG C234D381E3D1A909D9131B813432768820CD61CF9F676396F2C108BAFEBB104C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeCaRelationResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeHistoryListResponseDTO;
import com.tiptech.tipqaservices.dto.NcTypeRequestDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */

@Service(value = "NcTypeService")
@Scope("singleton")
public class NcTypeService {
    
    final static Logger logger = LogManager.getLogger(NcTypeService.class);
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private CaTypeDAO caTypeDAO;
    
    public NcTypeHistoryListResponseDTO getNcTypeHistList(NcTypeRequestDTO request){
        NcTypeHistoryListResponseDTO response = new NcTypeHistoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypeHist> ncTypeHistList =  ncTypeDAO.getNcTypeHistoryList(request.getTypeCode(), businessUnitList);
        response.setNcTypeHistList(ncTypeHistList);
        return response;
    }
    
    public NcTypeCaRelationResponseDTO getNcTypeCaRelation(NcTypeCaRelationRequestDTO request) throws Exception{
        NcTypeCaRelationResponseDTO response = new NcTypeCaRelationResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setCaRelation(ncTypeDAO.getNcTypeCaRelation(businessUnitList, request.getNcType()));
        return response;
    }
}
