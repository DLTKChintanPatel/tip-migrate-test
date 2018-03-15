/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.QueryOperationDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.Query;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupDTO;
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
    private SupplierMasterDAO supplierMasterDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public QuerySetupDTO getQuerySetup(String qType) throws Exception {
        QuerySetupDTO response = new QuerySetupDTO();
        Set<String> opNeeded = new HashSet<>();
        List<QFieldDTO> temp = queryDAO.getQueryFields(qType);
        response.setFields(temp);
        for ( QFieldDTO qf : temp ) {
            opNeeded.add(qf.getqOpGroupName());
        }
        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        List<QueryOperationDTO> top = queryDAO.getQueryOperations(opNeeded, buList);
        response.setOperations(top);
        
        return response;
    }
    
    public QuerySetupResponseDTO getQuerySetup(QuerySetupRequestDTO req) throws Exception {
        QuerySetupResponseDTO response = new QuerySetupResponseDTO();
        Set<String> opNeeded = new HashSet<>();
        List<QFieldDTO> temp = queryDAO.getQueryFields(req.getQueryType());
        response.setFields(temp);
        for ( QFieldDTO qf : temp ) {
            opNeeded.add(qf.getqOpGroupName());
        }
        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        List<QueryOperationDTO> top = queryDAO.getQueryOperations(opNeeded, buList);
        response.setOperations(top);
        
        return response;
    }
    
    public QueryUserSavedResponseDTO getUserSavedQueries(QueryUserSavedRequestDTO req) throws Exception {
        QueryUserSavedResponseDTO response = new QueryUserSavedResponseDTO();
        List<QSavedQuery> tlist = queryDAO.getSavedQueries(userInfo.getLoginId(), req.getQueryType());
        response.setQueries(tlist);
        return response;
    }
    
    public QSavedQuery getUserDefaultQuery(String queryType) {
        QSavedQuery temp = queryDAO.getDefaultQuery(userInfo.getLoginId(), queryType);
        return temp;
    }
    
    public QuerySaveResponseDTO saveUserQuery(QuerySaveRequestDTO req) throws Exception {
        QuerySaveResponseDTO response = new QuerySaveResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        
        QSavedQuery sq = queryDAO.saveQuery(userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(), req.getqDefault(), req.getConditions());
        if ("SM".equals(req.getQueryType()) && "T".equals(req.getqDefault())) {
            // run VNumber and put into userInfo
            QueryOptionsDTO qOptions = processQuery(req.getQueryType(), req.getConditions());
            List<String> temp = supplierMasterDAO.getVNumbers(businessUnits, qOptions);
            userInfo.setSuppliers(temp);
        }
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
        List<String> joins = null;
        List<String> criteria = new ArrayList<>();
        Map<String,List> variables = null;
        Map<String,Date> dates = null;
        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if ( userInfo.getMasterBusinessUnit() != null ) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        int varCnt = 0;
        Set<String> tj = null;
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        Date today = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);
        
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
                List value = crit.getCriteriaValue();
                // add join if needed
                String[] parts = colName.split("[.]");
                String join = queryDAO.getJoin(queryType, parts[0]);
                if ( !StringUtils.isEmpty(join) ) {
                    if(tj == null) {
                        tj = new HashSet<>();
                    }
                    tj.add(join);
                }
                
                // add variables
                String key = null;
                if ( "T".equals(op.getValueAllowed()) ) {
                    if ( "listtext".equals(op.getValueType()) || 
                         "choicemulti".equals(op.getValueType()) ) {
                        varCnt++;
                        key = "QB" + Integer.toString(varCnt);
                        if(variables == null) {
                            variables = new HashMap<>();
                        }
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
                                if(dates == null) {
                                    dates = new HashMap<>();
                                }
                                switch ( op.getValueType() ) {
                                    case "date":
                                        // opGroup: date, valueType: date
                                        switch( op.getId() ) {
                                            case "101":
                                                // opGroup: date, valueType: date, opId: 101
                                                ds = value.get(0).toString();
                                                dres =  df.parse(ds);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                dres2 = DateUtils.addDays(dres, 1);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                            default:
                                                ds = value.get(0).toString();
                                                dres =  df.parse(ds);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                break;
                                        }
                                        break;
                                    case "doubledate":   
                                        // opGroup: date, valueType: doubledate
                                        ds = value.get(0).toString();
                                        dres =  df.parse(ds);
                                        varCnt++;
                                        key = "QB" + Integer.toString(varCnt);
                                        dates.put(key, dres);
                                        temp = ":" + key;
                                        ds2 = value.get(1).toString();
                                        dres2 =  df.parse(ds2);
                                        varCnt++;
                                        key = "QB" + Integer.toString(varCnt);
                                        dates.put(key, dres2);
                                        temp2 = ":" + key;
                                        break;    
                                    case "number":
                                        // opGroup: date, valueType: number
                                        switch( op.getId() ) {
                                            case "105":
                                                // opGroup: date, valueType: number, opId: 105
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift > 0 ? shift * -1 : shift );
                                                dres = DateUtils.addDays(today, shift);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                dres2 = DateUtils.addDays(today, 1);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                            case "106":
                                                // opGroup: date, valueType: number, opId: 106
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift < 0 ? shift * -1 : shift );
                                                dres = today;
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                dres2 = DateUtils.addDays(today, shift);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                            default:
                                                // opGroup: date, valueType: number, opId: --
                                                temp = value.get(0).toString();
                                                break;
                                        }
                                        break;
                                    case "doublenumber":
                                        // opGroup: date, valueType: doublenumber
                                        switch ( op.getId() ) {
                                            case "107":
                                                // opGroup: date, valueType: doublenumber, opId: 107
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift > 0 ? shift * -1 : shift );
                                                ds2 = value.get(1).toString();
                                                shift2 = Integer.parseInt(ds2);
                                                shift2 = ( shift2 > 0 ? shift2 * -1 : shift2 );
                                                if (shift2 > shift) {
                                                    dres = DateUtils.addDays(today, shift);
                                                    dres2 = DateUtils.addDays(today, shift2);
                                                } else {
                                                    dres =DateUtils.addDays(today, shift2);
                                                    dres2 = DateUtils.addDays(today, shift);
                                                }
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                            case "108":
                                                // opGroup: date, valueType: doublenumber, opId: 108
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift < 0 ? shift * -1 : shift );
                                                ds2 = value.get(1).toString();
                                                shift2 = Integer.parseInt(ds2);
                                                shift2 = ( shift2 < 0 ? shift2 * -1 : shift2 );
                                                if (shift2 > shift) {
                                                    dres = DateUtils.addDays(today, shift);
                                                    dres2 = DateUtils.addDays(today, shift2);
                                                } else {
                                                    dres = DateUtils.addDays(today, shift2);
                                                    dres2 = DateUtils.addDays(today, shift);
                                                }
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                            default:
                                                // opGroup: date, valueType: doublenumber, opId: --
                                                ds = value.get(0).toString();
                                                shift = Integer.parseInt(ds);
                                                shift = ( shift > 0 ? shift * -1 : shift );
                                                ds2 = value.get(1).toString();
                                                shift2 = Integer.parseInt(ds2);
                                                shift2 = ( shift2 < 0 ? shift2 * -1 : shift2 );
                                                dres = DateUtils.addDays(today, shift);
                                                dres2 = DateUtils.addDays(today, shift2);
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres);
                                                temp = ":" + key;
                                                varCnt++;
                                                key = "QB" + Integer.toString(varCnt);
                                                dates.put(key, dres2);
                                                temp2 = ":" + key;
                                                break;
                                        } // end date / doublenumber
                                        break;
                                    default:
                                        ds = value.get(0).toString();
                                        dres =  df.parse(ds);
                                        varCnt++;
                                        key = "QB" + Integer.toString(varCnt);
                                        dates.put(key, dres);
                                        temp = ":" + key;
                                        break;
                                } // end of opgroup = date
                                break;
                            default:
                                temp = ((String) value.get(0)).replace("'", "''");
                                break;
                        } // end of switch on opGroup 
                    }
                    template = template.replace("snip2", temp2);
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
        if (tj != null) {
            for (String temp : tj) {
                if (joins == null) {
                    joins = new ArrayList<>();
                }
                joins.add(temp);
            }
        }
        
        QueryOptionsDTO result = new QueryOptionsDTO(joins, criteria, variables, dates);
        return result;
    }
}
