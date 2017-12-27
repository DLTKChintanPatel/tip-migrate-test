/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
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
        response.setOperations(top);
        
        return response;
    }
    
    public QueryUserSavedResponseDTO getUserSavedQueries(QueryUserSavedRequestDTO req) throws Exception {
        QueryUserSavedResponseDTO response = new QueryUserSavedResponseDTO();
        List<QSavedQuery> tlist = queryDAO.getSavedQueries(userInfo.getLoginId(), req.getQueryType());
        response.setQueries(tlist);
        return response;
    }
    
    public QuerySaveResponseDTO saveUserQuery(QuerySaveRequestDTO req) throws Exception {
        QuerySaveResponseDTO response = new QuerySaveResponseDTO();
        QSavedQuery sq = queryDAO.saveQuery(userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(), req.getqDefault(), req.getConditions());
        response.setId(sq.getId());
        return response;
    }
    
    public QueryDeleteResponseDTO deleteUserQuery(QueryDeleteRequestDTO req) {
        QueryDeleteResponseDTO response = new QueryDeleteResponseDTO();
        QSavedQuery userQuery = queryDAO.getQueryById(req.getId());
        boolean result = false;
        if ( userQuery.getOwnerId().equals(userInfo.getLoginId()) && userQuery.getqType().equals(req.getQueryType()) ) {
            result = queryDAO.deleteUserQuery(userQuery);
        }
        response.setSuccess(result);
        return response;
    }
}
