/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Paul
 */
@Service(value = "QueryService")
@Scope("singleton")
public class QueryService {
    
    final static Logger logger = LogManager.getLogger(QueryService.class);
    
    @Autowired
    private QueryDAO queryDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    public QuerySetupResponseDTO getQuerySetup(QuerySetupRequestDTO req) throws Exception {
        QuerySetupResponseDTO response = new QuerySetupResponseDTO();
        Set<String> needed = new HashSet<>();
        List<QField> temp = queryDAO.getQueryFields(req.getQueryType(), needed);
        response.setFields(temp);
        List<QOperation> top = queryDAO.getQueryOperations(needed, userInfo.getBusinessUnit());
        
        return response;
    }
    
}
