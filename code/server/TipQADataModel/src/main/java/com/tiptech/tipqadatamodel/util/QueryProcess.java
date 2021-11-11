// LINT_TAG 50F9B45F8711D0B73F4873B956CECCA4AB1AAE7B0777255FAA412E46F2AF39B1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.beust.jcommander.internal.Maps;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryTypeDTO;
import org.apache.commons.lang3.StringUtils;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/**
 *
 * @author pkk
 */
public final class QueryProcess {

//    private static final Map<String,String> columnInfo;
//    private static final Map<String,String> opInfo;
//    private static final Map<String,String> joinInfo;
    private static final Map<String,String> queryTypes;
    
    
    static {
        Map<String,String> tempInfo = new HashMap();
        tempInfo.put("1", "G_VENDOR.V_NAME");
        tempInfo.put("2", "G_VENDOR.V_NUMBER");
        tempInfo.put("3", "G_VENDOR.V_TYPE");
        tempInfo.put("4", "G_VENDOR.SR_CATEGORY");
        tempInfo.put("5", "G_VENDOR.PARENT_V_NUMBER");
        tempInfo.put("6", "G_VENDOR.PARENT_V_NUMBER");
        tempInfo.put("7", "G_VENDOR.SUPPLIER_STATUS");
        tempInfo.put("8", "G_VENDOR.V_STATUS");
        tempInfo.put("9", "SR_P_CODES.PROCESS_CODE");
        tempInfo.put("10", "SR_COMMODITY_STATUS.COMM_REF_NUM");
        tempInfo.put("11", "G_VENDOR_SITES.CITY");
        tempInfo.put("12", "G_VENDOR_SITES.STATE");
        tempInfo.put("13", "G_VENDOR_SITES.ZIP");
        tempInfo.put("14", "SR_PART_NUMBER_STATUS.PART_NUMBER");
        tempInfo.put("15", "G_VENDOR_SITES.ENTID_UN_DUNS");
        tempInfo.put("16", "G_VENDOR_SITES.ENTID_D_CAGE_CODE");
        tempInfo.put("17", "G_VENDOR.BUSINESS_UNIT");
        tempInfo.put("18", "G_VENDOR_SITES.SITE_CODE");
        tempInfo.put("19", "G_VENDOR_SITES.HOST_SITE_ID");
        tempInfo.put("20", "SR_P_CODES.STATUS");
      //  columnInfo = Collections.unmodifiableMap(tempInfo);
        
        tempInfo = new HashMap();
        tempInfo.put("1", "col LIKE 'snip%'");
        tempInfo.put("2", "col LIKE '%snip%'");
        tempInfo.put("3", "(col IS NOT NULL OR col != '')");
        tempInfo.put("4", "(col IS NULL or col = '')");
        tempInfo.put("5", "col NOT LIKE '%snip%'");
        tempInfo.put("6", "col LIKE '%snip'");
        tempInfo.put("7", "col NOT LIKE '%snip'");
        tempInfo.put("8", "col = snip");
        tempInfo.put("9", "col < snip");
        tempInfo.put("10", "col > snip");
        tempInfo.put("11", "col <= snip");
        tempInfo.put("12", "col >= snip");
        tempInfo.put("13", "col != snip");
        tempInfo.put("14", "col < 'snip'");
        tempInfo.put("15", "col > 'snip'");
        tempInfo.put("16", "col = 'snip'");
        tempInfo.put("17", "col BETWEEN 'snip' AND 'snip1'");
        tempInfo.put("18", "col = ''");
        tempInfo.put("19", "col = 'A'");
        tempInfo.put("20", "col = 'D'");
        tempInfo.put("21", "col = 'U'"); 
        tempInfo.put("22", "col = 'snip'");
        tempInfo.put("23", "col IN (snip)");
      //  opInfo = Collections.unmodifiableMap(tempInfo);
        
        tempInfo = new HashMap();
        tempInfo.put("SR_P_CODES","INNER JOIN SR_P_CODES ON (SR_P_CODES.SUPPLIER_NUMBER = G_VENDOR.V_NUMBER) AND (SR_P_CODES.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT) ");
        tempInfo.put("SR_COMMODITY_STATUS","");
        tempInfo.put("SR_PART_NUMBER_STATUS", "");
        tempInfo.put("G_VENDOR_SITES", "INNER JOIN G_VENDOR_SITES ON (G_VENDOR_SITES.V_NUMBER = G_VENDOR.V_NUMBER) AND (G_VENDOR_SITES.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT) AND (G_VENDOR_SITES.R_STATUS = 'A')");
     //   joinInfo = Collections.unmodifiableMap(tempInfo);
        
        tempInfo = Maps.newHashMap();
        tempInfo.put("NC", "Nonconformance");
        tempInfo.put("AM", "Audit Management");
        tempInfo.put("CA", "Corrective Action");
        tempInfo.put("IP", "In-Process Inspection");
        tempInfo.put("RI", "Receiving Inspection");
        tempInfo.put("APQ", "Adv. Product Quality");
        tempInfo.put("FME", "Failure Mode & Effects");
        tempInfo.put("CM", "Change Management");
        tempInfo.put("RSK", "Risk Management");
        queryTypes = Collections.unmodifiableMap(tempInfo);
    }
    
    public static QueryOptionsDTO buildOptions(String options) {
        Set<String> tj = new HashSet();
        List<String> joins = new ArrayList();
        List<String> criteria = new ArrayList();
        /*try {
            StringReader sr = new StringReader(options);
            ObjectMapper objectMapper = new ObjectMapper();
            Query q = objectMapper.readValue(sr, Query.class);
            
            for ( QueryCriteria crit : q.getQueryCondition() ) {
                String colName = columnInfo.get(crit.getColumnValue());
                String template = opInfo.get(crit.getOperationValue());
                String value = crit.getCriteriaValue();
                if ( "4".equals(crit.getColumnValue()) ) {
                    template = opInfo.get("22");
                    value = crit.getOperationValue();
                }
                // add join if needed
                String[] parts = colName.split("[.]");
                String join = joinInfo.get(parts[0]);
                if ( !StringUtils.isEmpty(join) ) {
                    tj.add(joinInfo.get(parts[0]));
                }
                
                // build criteria string
                StringBuilder newCrit = new StringBuilder(100);
                newCrit.append("AND ");
                template = template.replace("col", colName);
                if ( value != null ) {
                    if ( !"23".equals(crit.getOperationValue()) ) {
                        value = value.replace("'", "''");
                    }
                    template = template.replace("snip", value);
                }
                newCrit.append(template);
                newCrit.append(" ");
                criteria.add(newCrit.toString());
                
            }
        }
        catch(Exception e) {
            //
        }*/
        for ( String temp : tj ) {
            joins.add(temp);
        }
        
        QueryOptionsDTO result = new QueryOptionsDTO(joins, criteria);
        return result;
    }
    
    public static String getQueryFromJson(String jsonString) {
        return getQueryFromJson(jsonString, "");
    }
    
    public static String getQueryFromJson(String jsonString, String parentBU) {
    
        QueryOptionsDTO opt = buildOptions(jsonString);
        
        StringBuilder sql = new StringBuilder(8192);
        sql.append("SELECT DISTINCT G_VENDOR.V_NUMBER \n");     //  0              
        sql.append("FROM G_VENDOR \n");
        
        for ( String join : opt.getJoins() ) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE G_VENDOR.R_STATUS = 'A' \n");
        
        if ( StringUtils.isEmpty(parentBU) ) {
            sql.append("AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n");
        } else {
            sql.append("AND (G_VENDOR.BUSINESS_UNIT = :businessUnit OR G_VENDOR.BUSINESS_UNIT = :parentBU) \n");    
        }
        
        for ( String crit : opt.getCriteria() ) {
            sql.append(crit);
            sql.append("\n");
        }
        
        return sql.toString();
    }
    
    public static List<QueryTypeDTO> getQueryTypes() {
        return queryTypes.entrySet()
                .stream()
                .map(entry -> new QueryTypeDTO(entry.getKey(), entry.getValue()))
                .collect(Collectors.toList());
    }
}
