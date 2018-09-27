// LINT_TAG 2567266AC10FC859379ADE98F746B8CC84007E09D130C10C8562B938DA7BC158
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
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
    
    public NcTypeHistoryListResponseDTO getNcTypeHistList(NcTypeRequestDTO request){
        NcTypeHistoryListResponseDTO response = new NcTypeHistoryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<NcTypeHist> ncTypeHistList =  ncTypeDAO.getNcTypeHistoryList(request.getTypeCode(), businessUnitList);
        response.setNcTypeHistList(ncTypeHistList);
        return response;
    }
}
