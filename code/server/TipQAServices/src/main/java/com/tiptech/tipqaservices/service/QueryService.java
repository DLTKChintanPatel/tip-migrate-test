/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.Query;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
import java.io.StringReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.commons.lang3.StringUtils;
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
        Set<String> opNeeded = new HashSet<>();
        List<QField> temp = queryDAO.getQueryFields(req.getQueryType());
        response.setFields(temp);
        for ( QField qf : temp ) {
            opNeeded.add(qf.getqOpGroupName());
        }
        List<QOperation> top = queryDAO.getQueryOperations(opNeeded, userInfo.getBusinessUnit());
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
    
    public QueryOptionsDTO processQuery(QSavedQuery sq) {
        return processQuery(sq.getqType(), sq.getConditions());
    }
    
    public QueryOptionsDTO processQuery(String queryType, String conditions) {
        logger.debug("conditions: " + conditions);
        QueryOptionsDTO response = new QueryOptionsDTO();
        List<String> joins = new ArrayList();
        List<String> criteria = new ArrayList();
        Map<String,List> variables = new HashMap<>();
        String busUnit = userInfo.getBusinessUnit();
        int varCnt = 0;
        Set<String> tj = new HashSet();
        
        try {
            StringReader sr = new StringReader(conditions);
            ObjectMapper objectMapper = new ObjectMapper();
            //objectMapper.configure(DeserializationFeature.ACCEPT_SINGLE_VALUE_AS_ARRAY, true);
            Query q = objectMapper.readValue(sr, Query.class);
            
            for ( QueryCriteria crit : q.getConditions() ) {
                logger.debug("process.columnValue: " + crit.getColumnValue());
                QField field = queryDAO.getFieldById(new Long(crit.getColumnValue()));
                String colName = field.getDbField();
                QOperation op = queryDAO.getOpById(crit.getOperationValue());
                String template = op.getTemplate();
                List value = null;
                if ( op.getId().contains("-") ) {
                    Set<String> opNeeded = new HashSet<>();
                    opNeeded.add(op.getqOpGroupName());
                    List<QOperation> opList = queryDAO.getQueryOperations(opNeeded, busUnit);
                    for ( QOperation qop : opList ) {
                        if ( qop.getId().equals(op.getId()) ) {
                            value = new ArrayList<String>();
                            value.add(qop.getDisplayKey());
                            break;
                        }
                    }
                } else {
                    value = crit.getCriteriaValue();
                }
                // add join if needed
                String[] parts = colName.split("[.]");
                String join = queryDAO.getJoin(queryType, parts[0]);
                if ( !StringUtils.isEmpty(join) ) {
                    tj.add(join);
                }
                // add variables if needed
                String key = null;
                if ( op.getValueType().startsWith("list") ) {
                    // add a variable and value pair
                    varCnt++;
                    key = "QC" + Integer.toString(varCnt);
                    variables.put(key, value);
                }
                
                // build criteria string
                StringBuilder newCrit = new StringBuilder(100);
                newCrit.append("AND ");
                template = template.replace("col", colName);
                String temp = "";
                if ( value != null && value.size() > 0 ) {
                    if ( op.getqOpGroupName().equals("text") ) {
                        if ( key == null ) {
                            temp = ( (String) value.get(0)).replace("'", "''");
                        } else {
                            temp = ":" + key;
                        }
                    } else {
                        temp = value.get(0).toString();
                    }
                    template = template.replace("snip", temp);
                }
                newCrit.append(template);
                newCrit.append(" ");
                criteria.add(newCrit.toString());
                
            }
        }
        catch(Exception e) {
            //
            logger.error("QueryService.processQuery", e);
        }
        for ( String temp : tj ) {
            joins.add(temp);
        }
        
        QueryOptionsDTO result = new QueryOptionsDTO(joins, criteria, variables);
        return result;
    }
}
