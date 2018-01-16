/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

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
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.time.DateUtils;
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
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        DateFormat df2 = new SimpleDateFormat("yyyyMMdd");
        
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
                String opGroup = op.getqOpGroupName();
                List value = null;
                if ( op.getId().contains("-") ) {
                    Set<String> opNeeded = new HashSet<>();
                    opNeeded.add(opGroup);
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
                
                // add variables
                String key = null;
                if ( "T".equals(op.getValueAllowed()) ) {
                    if ( "listtext".equals(op.getValueType()) ) {
                        varCnt++;
                        key = "QC" + Integer.toString(varCnt);
                        variables.put(key, value);
                    }
                }
                
                // build criteria string
                StringBuilder newCrit = new StringBuilder(200);
                newCrit.append(" AND ");
                template = template.replace("col", colName);
                String temp = "";
                String temp2 = "";
                String ds;
                String ds2;
                Date dres;
                Date dres2;
                int shift;
                int shift2;
                if ( value != null && value.size() > 0 ) {
                    if ( key != null ) {
                        temp = ":" + key;
                    } else {
                        switch ( opGroup ) {
                            case "text":
                                temp = ((String) value.get(0)).replace("'", "''");
                                break;
                            case "number":
                                temp = value.get(0).toString();
                                if ( value.size() > 1 ) {
                                    temp2 = value.get(1).toString();
                                }
                                break;
                            case "date":
                                switch ( op.getValueType() ) {
                                    case "date":
                                        switch( op.getId() ) {
                                            case "101":
                                                ds = value.get(0).toString();
                                                dres =  df.parse(ds);
                                                temp = df2.format(dres);
                                                temp2 = df2.format(DateUtils.addDays(dres, 1));
                                                break;
                                            default:
                                                ds = value.get(0).toString();
                                                dres =  df.parse(ds);
                                                temp = df2.format(dres);
                                                break;
                                        }
                                        break;
                                    case "doubledate":                             
                                        ds = value.get(0).toString();
                                        dres =  df.parse(ds);
                                        temp = df2.format(dres);
                                        ds2 = value.get(1).toString();
                                        dres2 =  df.parse(ds2);
                                        temp2 = df2.format(dres2);
                                        break;    
                                    case "number":
                                        switch( op.getId() ) {
                                            case "105":
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift > 0 ? shift * -1 : shift );
                                                dres = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);
                                                temp = df2.format(DateUtils.addDays(dres, shift));
                                                temp2 = df2.format(DateUtils.addDays(dres, 1));
                                                break;
                                            case "106":
                                                dres = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift < 0 ? shift * -1 : shift );
                                                temp = df2.format(dres);
                                                temp2 = df2.format(DateUtils.addDays(dres, shift));
                                                break;
                                            default:
                                                temp = value.get(0).toString();
                                                break;
                                        }
                                    case "doublenumber":
                                        switch ( op.getId() ) {
                                            case "107":
                                                dres = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift > 0 ? shift * -1 : shift );
                                                ds2 = value.get(1).toString();
                                                shift2 = Integer.parseInt(ds2);
                                                shift2 = ( shift2 > 0 ? shift2 * -1 : shift2 );
                                                if (shift2 > shift) {
                                                    temp = df2.format(DateUtils.addDays(dres, shift));
                                                    temp2 = df2.format(DateUtils.addDays(dres, shift2));
                                                } else {
                                                    temp = df2.format(DateUtils.addDays(dres, shift2));
                                                    temp2 = df2.format(DateUtils.addDays(dres, shift));
                                                }
                                                break;
                                            case "108":
                                                dres = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift < 0 ? shift * -1 : shift );
                                                ds2 = value.get(1).toString();
                                                shift2 = Integer.parseInt(ds2);
                                                shift2 = ( shift2 < 0 ? shift2 * -1 : shift2 );
                                                if (shift2 > shift) {
                                                    temp = df2.format(DateUtils.addDays(dres, shift));
                                                    temp2 = df2.format(DateUtils.addDays(dres, shift2));
                                                } else {
                                                    temp = df2.format(DateUtils.addDays(dres, shift2));
                                                    temp2 = df2.format(DateUtils.addDays(dres, shift));
                                                }
                                                break;
                                            default:
                                                temp =  value.get(0).toString();
                                                temp2 = value.get(1).toString();
                                                break;
                                        }
                                        break;
                                    default:
                                        ds = value.get(0).toString();
                                        dres =  df.parse(ds);
                                        temp = df2.format(dres);
                                        break;
                                }
                            default:
                                temp = ((String) value.get(0)).replace("'", "''");
                        }
                    }
                    if ( !StringUtils.isEmpty(temp2) ) {
                        template = template.replace("snip2", temp2);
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
