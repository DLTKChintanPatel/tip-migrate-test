// LINT_TAG AACFD7A272C0E638BBD815BC810720B8226A081CFB5E8C3A5D9A22A0BDF0C381
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
@Repository(value = "GtTransactionsDAO")
@Transactional
public class GtTransactionsDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(GtTransactionsDAO.class);
    
    private void baseFromJoin(String tableName, StringBuilder sql) {
        sql.append("FROM ").append(tableName).append(" \n");
        sql.append("INNER JOIN GT_MASTER ON GT_MASTER.TOOL_NUM = ").append(tableName).append(".TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = ").append(tableName).append(".BUSINESS_UNIT \n");
        sql.append("LEFT JOIN AC_IDS_BUM ACBUMIN ON ACBUMIN.LOGINID = ").append(tableName).append(".IN_EMPLOYEE AND ACBUMIN.BUSINESS_UNIT = ").append(tableName).append(".BUSINESS_UNIT \n");
        sql.append("LEFT JOIN AC_IDS_BUM ACBUMOUT ON ACBUMOUT.LOGINID = ").append(tableName).append(".OUT_EMPLOYEE AND ACBUMOUT.BUSINESS_UNIT = ").append(tableName).append(".BUSINESS_UNIT \n");
        sql.append("LEFT JOIN AC_IDS ON AC_IDS.LOGINID = ACBUMOUT.SUPERVISOR \n");
    }

    private void baseTransSelect(String tableName, StringBuilder sql) {
        baseTransSelect(tableName, sql, true);
    }
    
    private void baseTransSelect(String tableName, StringBuilder sql, boolean includeLocation) {
        sql.append("SELECT ");
        sql.append(tableName).append(".BUSINESS_UNIT, \n");
        sql.append(tableName).append(".TOOL_NUM, \n");
        sql.append("GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append(tableName).append(".GTYPE, \n");
        sql.append(tableName).append(".TOOL_NUM_STATUS, \n");
        sql.append(tableName).append(".GT_STATUS_CODE, \n");
        sql.append(tableName).append(".OUT_DATE, \n");
        sql.append(tableName).append(".IN_DATE, \n");
        sql.append("GT_MASTER.CUSTODIAN, \n");
        sql.append(tableName).append(".IN_EMPLOYEE, \n");
        sql.append("ACBUMIN.WORK_SHIFT IN_SHIFT, \n");
        sql.append(tableName).append(".OUT_EMPLOYEE, \n");
        sql.append("ACBUMOUT.WORK_SHIFT OUT_SHIFT, \n");
        sql.append("ACBUMOUT.SUPERVISOR, \n");
        sql.append("AC_IDS.LASTNAME, \n");
        sql.append(tableName).append(".OUT_STOCK_ROOM, \n");
        sql.append(tableName).append(".IN_STOCK_ROOM, \n");
        sql.append(tableName).append(".OUT_LOCATION, \n");
        sql.append(tableName).append(".IN_LOCATION, \n");
        sql.append("GT_MASTER.MANUFACTURER, \n");
        sql.append(tableName).append(".PARENT_TOOL_NUM, \n");
        sql.append(tableName).append(".IN_PRIMARY_LOC_CONTACT, \n");
        sql.append(tableName).append(".IN_SECONDARY_LOC_CONTACT, \n");
        sql.append(tableName).append(".IN_ALTERNATE_LOC_CONTACT, \n");
        sql.append(tableName).append(".IN_PRIMARY_GT_LOC_CONTACT, \n");
        sql.append(tableName).append(".IN_SECONDARY_GT_LOC_CONTACT, \n");
        sql.append(tableName).append(".IN_ALTERNATE_GT_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_PRIMARY_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_SECONDARY_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_ALTERNATE_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_PRIMARY_GT_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_SECONDARY_GT_LOC_CONTACT, \n");
        sql.append(tableName).append(".OUT_ALTERNATE_GT_LOC_CONTACT");
        if(includeLocation) {
            sql.append(", \n");
            sql.append("NULL AS LOCATION_CODE"); //for non-Employee transaction screens, the location code should be blank
        }
    }
    
    private int baseTransRecord(Object[] item, GtTransRecordDTO dto) {
        int i = 0;
        dto.setBusinessUnit((String)item[i]);
        i++;
        dto.setToolNum((String)item[i]);
        i++;
        dto.setToolNumDesc((String)item[i]);
        i++;
        dto.setGtype((String)item[i]);
        i++;
        dto.setToolNumStatus((String)item[i]);
        i++;
        dto.setGtStatusCode((String)item[i]);
        i++;
        if(item[i] != null) {
            dto.setOutDate((Date)item[i]);
        }
        i++;
        if(item[i] != null) {
            dto.setInDate((Date)item[i]);
        }
        i++;
        dto.setCustodian((String)item[i]);
        i++;
        dto.setInEmployee((String)item[i]);
        i++;
        dto.setInEmployeeWorkShift((String)item[i]);
        i++;
        dto.setOutEmployee((String)item[i]);
        i++;
        dto.setOutEmployeeWorkShift((String)item[i]);
        i++;
        dto.setOutEmployeeSupervisor((String)item[i]);
        i++;
        dto.setLastname((String)item[i]);
        i++;
        dto.setOutStockRoom((String)item[i]);
        i++;
        dto.setInStockRoom((String)item[i]);
        i++;
        dto.setOutLocation((String)item[i]);
        i++;
        dto.setInLocation((String)item[i]);
        i++;
        dto.setManufacturer((String)item[i]);
        i++;
        dto.setParentToolNum((String)item[i]);
        i++;
        dto.setInPrimaryLocContact((String)item[i]);
        i++;
        dto.setInSecondaryLocContact((String)item[i]);
        i++;
        dto.setInAlternateLocContact((String)item[i]);
        i++;
        dto.setInPrimaryGtLocContact((String)item[i]);
        i++;
        dto.setInSecondaryGtLocContact((String)item[i]);
        i++;
        dto.setInAlternateGtLocContact((String)item[i]);
        i++;
        dto.setOutPrimaryLocContact((String)item[i]);
        i++;
        dto.setOutSecondaryLocContact((String)item[i]);
        i++;
        dto.setOutAlternateLocContact((String)item[i]);
        i++;
        dto.setOutPrimaryGtLocContact((String)item[i]);
        i++;
        dto.setOutSecondaryGtLocContact((String)item[i]);
        i++;
        dto.setOutAlternateGtLocContact((String)item[i]);
        i++;
        dto.setLocation((String)item[i]);
        
        return i;
    }
    
    public List<GtTransRecordDTO> queryGtToolUse(List<String> buList, QueryOptionsDTO qOptions, String extras, int limit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(4096);
        
        List<GtTransRecordDTO> records = new ArrayList<>();
        
        baseTransSelect("GT_TOOL_USE", sql, false);

        // additional fields for GT_TOOL_USE
        sql.append(", \n");
        sql.append("GT_TOOL_USE.ISSUED_TO_LOCATION, \n");
        sql.append("GT_TOOL_USE.DUE_DATE, \n");
        sql.append("GT_TOOL_USE.WORK_ORDER, \n");
        sql.append("GT_TOOL_USE.PROJECT, \n");
        sql.append("GT_TOOL_USE.CONTRACT, \n");
        sql.append("GT_TOOL_USE.FACTORY_CODE, \n");
        sql.append("GT_TOOL_USE.WORK_CENTER, \n");
        sql.append("GT_TOOL_USE.PROGRAM_CODE, \n");
        sql.append("GT_TOOL_USE.GT_TOOL_USE_PK, \n");
        sql.append("GT_TOOL_USE.TOOL_USE_IN_MTSN, \n");
        sql.append("GT_TOOL_USE.TOOL_USE_OUT_MTSN \n");

        sql.append(getSelectsQuery(qOptions.getSelects()));

        // From
        baseFromJoin("GT_TOOL_USE", sql);
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }
        
        sql.append("WHERE GT_TOOL_USE.BUSINESS_UNIT = :busUnit \n");
        sql.append(extras);
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        logger.debug("queryGtToolUse: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", buList.get(0));
        if(sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if (limit > 0L) {
            query.setMaxResults(limit);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                GtTransRecordDTO newRec = new GtTransRecordDTO();
                int i = baseTransRecord(item, newRec);

                // additional fields handled
                i++;
                if(item[i] != null) {
                    newRec.setDueDate((Date)item[i]);
                }
                i++;
                newRec.setWorkOrder((String)item[i]);
                i++;
                newRec.setProject((String)item[i]);
                i++;
                newRec.setContract((String)item[i]);
                i++;
                newRec.setFactoryCode((String)item[i]);
                i++;
                newRec.setWorkCenter((String)item[i]);
                i++;
                newRec.setProgramCode((String)item[i]);
                i++;
                newRec.setGtToolUsePk(((BigDecimal)item[i]).longValue());
                i++;
                newRec.setInMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                newRec.setOutMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;

                newRec.setAdditionalFields(getAdditionalFields(item, i, qOptions.getSelects(), newRec.getBusinessUnit()));

                records.add(newRec);
            }
        }
        
        return records;
    }
    
    public List<GtTransRecordDTO> queryGtTransUse(List<String> buList, QueryOptionsDTO qOptions, String extras, int limit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(4096);
        
        List<GtTransRecordDTO> records = new ArrayList<>();
        
        baseTransSelect("GT_TRANS_USE", sql);

        // additional fields for GT_TRANS_USE
        sql.append(", \n");
        sql.append("GT_TRANS_USE.IN_TOOL_TYPE, \n");
        sql.append("GT_TRANS_USE.OUT_TOOL_TYPE, \n");
        sql.append("GT_TRANS_USE.GT_TRANS_USE_PK, \n");
        sql.append("GT_TRANS_USE.TRANS_USE_IN_MTSN, \n");
        sql.append("GT_TRANS_USE.TRANS_USE_OUT_MTSN \n");

        sql.append(getSelectsQuery(qOptions.getSelects()));
        
        // From
        baseFromJoin("GT_TRANS_USE", sql);
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }
        
        sql.append("WHERE GT_TRANS_USE.BUSINESS_UNIT = :busUnit \n");
        sql.append(extras);
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        logger.debug("queryGtTransUse: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", buList.get(0));
        if(sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if (limit > 0L) {
            query.setMaxResults(limit);
        }

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                GtTransRecordDTO newRec = new GtTransRecordDTO();
                int i = baseTransRecord(item, newRec);

                // additional fields handled
                i++;
                newRec.setInToolType((String)item[i]);
                i++;
                newRec.setOutToolType((String)item[i]);
                i++;
                newRec.setGtTransUsePk(((BigDecimal)item[i]).longValue());
                i++;
                newRec.setInMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                newRec.setOutMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;

                newRec.setAdditionalFields(getAdditionalFields(item, i, qOptions.getSelects(), newRec.getBusinessUnit()));
                
                records.add(newRec);
            }
        }
        
        return records;
    }
    
    public List<GtTransRecordDTO> queryGtCustTrans(List<String> buList, QueryOptionsDTO qOptions, String extras, int limit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(4096);
        
        List<GtTransRecordDTO> records = new ArrayList<>();
        
        baseTransSelect("GT_CUST_TRANS", sql);

        // additional fields for GT_CUST_TRANS
        sql.append(", \n");
        sql.append("GT_CUST_TRANS.DUE_DATE, \n");
        sql.append("GT_CUST_TRANS.OWNING_CONTRACT, \n");
        sql.append("GT_CUST_TRANS.CONTRACT_AUTH_DOC, \n");
        sql.append("GT_CUST_TRANS.CONTRACT_AUTH_DATE, \n");
        sql.append("GT_CUST_TRANS.CONTRACT_DATE, \n");
        sql.append("GT_CUST_TRANS.RECEIVING_DOCUMENT, \n");
        sql.append("G_CUSTOMER.CUSTOMER_NAME, \n");
        sql.append("GT_CUST_TRANS.UID_HDRSN, \n");
        sql.append("GT_CUST_TRANS.GT_CUST_TRANS_PK, \n");
        sql.append("GT_CUST_TRANS.CUST_USE_IN_MTSN, \n");
        sql.append("GT_CUST_TRANS.CUST_USE_OUT_MTSN \n");

        sql.append(getSelectsQuery(qOptions.getSelects()));
        
        // From
        baseFromJoin("GT_CUST_TRANS", sql);
        sql.append("LEFT JOIN G_CUSTOMER ON G_CUSTOMER.CUSTOMER_NUMBER = GT_CUST_TRANS.CUSTOMER_NUMBER AND G_CUSTOMER.BUSINESS_UNIT IN ( :buList ) \n");
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }
        
        sql.append("WHERE GT_CUST_TRANS.BUSINESS_UNIT = :busUnit \n");
        sql.append(extras);
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        logger.debug("queryGtCustTrans: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", buList.get(0));
        if(sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if (limit > 0L) {
            query.setMaxResults(limit);
        }

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                GtTransRecordDTO newRec = new GtTransRecordDTO();
                int i = baseTransRecord(item, newRec);

                // additional fields handled
                i++;
                if(item[i] != null) {
                    newRec.setDueDate((Date)item[i]);
                }
                i++;
                newRec.setOwningContract((String)item[i]);
                i++;
                newRec.setContractAuthDoc((String)item[i]);
                i++;
                if(item[i] != null) {
                    newRec.setContractAuthDate((Date)item[i]);
                }
                i++;
                if(item[i] != null) {
                    newRec.setContractDate((Date)item[i]);
                }
                i++;
                newRec.setReceivingDocument((String)item[i]);
                i++;
                newRec.setCustomerName((String)item[i]);
                i++;
                if(item[i] != null) {
                    newRec.setUidHdrsn(((BigDecimal)item[i]).longValue());
                }
                i++;
                newRec.setGtCustTransPk(((BigDecimal)item[i]).longValue());
                i++;
                newRec.setInMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                newRec.setOutMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;

                newRec.setAdditionalFields(getAdditionalFields(item, i, qOptions.getSelects(), newRec.getBusinessUnit()));
                
                records.add(newRec);
            }
        }
        
        return records;
    }
    
    public List<GtTransRecordDTO> queryGtVendUse(List<String> buList, QueryOptionsDTO qOptions, String extras, int limit) {
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(4096);
        
        List<GtTransRecordDTO> records = new ArrayList<>();
        
        baseTransSelect("GT_VEND_USE", sql);

        // additional fields for GT_VEND_USE
        sql.append(", \n");
        sql.append("GT_VEND_USE.DUE_DATE, \n");
        sql.append("GT_VEND_USE.V_NUMBER, \n");
        sql.append("GT_VEND_USE.SITE_CODE, \n");
        sql.append("GT_VEND_USE.PO_NUMBER, \n");
        sql.append("GT_VEND_USE.LINE_NUMBER, \n");
        sql.append("G_VENDOR.V_NAME, \n");
        sql.append("GT_VEND_USE.GT_VEND_USE_PK, \n");
        sql.append("GT_VEND_USE.VEND_USE_MTSN, \n");
        sql.append("GT_VEND_USE.VEND_USE_OUT_MTSN, \n");
        sql.append("GT_VEND_USE.RELEASE_NUM, \n");
        sql.append("GT_MASTER.CONTRACT_AUTH_DOC, \n");
        sql.append("GT_MASTER.CONTRACT_AUTH_DATE \n");

        sql.append(getSelectsQuery(qOptions.getSelects()));

        // From
        baseFromJoin("GT_VEND_USE", sql);
        sql.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = GT_VEND_USE.V_NUMBER AND G_VENDOR.BUSINESS_UNIT IN ( :buList ) \n");
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }
        
        sql.append("WHERE GT_VEND_USE.BUSINESS_UNIT = :busUnit \n");
        sql.append(extras);
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        logger.debug("queryGtVendUse: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("busUnit", buList.get(0));
        if(sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if (limit > 0L) {
            query.setMaxResults(limit);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] item : queryResponse) {
                GtTransRecordDTO newRec = new GtTransRecordDTO();
                int i = baseTransRecord(item, newRec);

                // additional fields handled
                i++;
                if(item[i] != null) {
                    newRec.setDueDate((Date)item[i]);
                }
                i++;
                newRec.setvNumber((String)item[i]);
                i++;
                newRec.setSiteCode((String)item[i]);
                i++;
                newRec.setPoNumber((String)item[i]);
                i++;
                if(item[i] != null) {
                    newRec.setLineNumber(((BigDecimal)item[i]).longValue());
                }
                i++;
                newRec.setvName((String)item[i]);
                i++;
                newRec.setGtVendUsePk(((BigDecimal)item[i]).longValue());
                i++;
                newRec.setInMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                newRec.setOutMtsn(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                newRec.setReleaseNum(item[i] != null ? ((BigDecimal)item[i]).longValue() : 0);
                i++;
                if(item[i] != null) {
                    newRec.setContractAuthDoc((String)item[i]);
                }
                i++;
                if(item[i] != null) {
                    newRec.setContractAuthDate((Date) item[i]);
                }
                i++;

                newRec.setAdditionalFields(getAdditionalFields(item, i, qOptions.getSelects(), newRec.getBusinessUnit()));

                records.add(newRec);
            }
        }
        
        return records;
    }

    private StringBuilder getSelectsQuery (List<SelectDTO> selects) {
        StringBuilder sql = new StringBuilder(4096);
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        return sql;
    }

    private List<CustomDataDTO> getAdditionalFields(Object[] item, int i, List<SelectDTO> selects, String bu) {
        List<CustomDataDTO> addFields = new ArrayList<>();
        if ( selects != null && selects.size() > 0 ) {
            for ( SelectDTO s : selects ) {
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], bu));
                addFields.add(data);

                i++;
            }
        }

        return addFields;
    }

    public String getUnifiedTransactionSql(List<String> buList, Map<String, QueryOptionsDTO> optMap, String additionalConditions, int limit) {
        if (optMap.isEmpty()) {
            return "";
        }
        
        // Collect all additional selects from all QueryOptionsDTO objects
        List<SelectDTO> allSelects = new ArrayList<>();
        for (QueryOptionsDTO qOpt : optMap.values()) {
            if (qOpt.getSelects() != null) {
                allSelects.addAll(qOpt.getSelects());
            }
        }
        
        StringBuilder unionQuery = new StringBuilder();
        boolean first = true;
        
        // Build UNION query for each requested transaction type
        for (Map.Entry<String, QueryOptionsDTO> entry : optMap.entrySet()) {
            String transType = entry.getKey();
            QueryOptionsDTO qOpt = entry.getValue();
            
            if (!first) {
                unionQuery.append(" UNION ALL ");
            }
            first = false;
            
            switch (transType) {
                case "C": // Customer transactions
                    unionQuery.append(buildCustTransSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "E": // Tool use transactions
                    unionQuery.append(buildToolUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "S": // Vendor use transactions
                    unionQuery.append(buildVendUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "T": // Transfer use transactions
                    unionQuery.append(buildTransUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
            }
        }
        
        unionQuery.append(" ORDER BY BUSINESS_UNIT, TOOL_NUM, OUT_DATE DESC");
        
        if (limit > 0) {
            unionQuery.append(" LIMIT ").append(limit);
        }
        
        return unionQuery.toString();
    }

    public List<GtTransRecordDTO> queryAllTransactionsUnified(List<String> buList, Map<String, QueryOptionsDTO> optMap, String additionalConditions, int limit) {
        if (optMap.isEmpty()) {
            return new ArrayList<>();
        }
        
        // Collect all additional selects from all QueryOptionsDTO objects
        List<SelectDTO> allSelects = new ArrayList<>();
        for (QueryOptionsDTO qOpt : optMap.values()) {
            if (qOpt.getSelects() != null) {
                allSelects.addAll(qOpt.getSelects());
            }
        }
        
        StringBuilder unionQuery = new StringBuilder();
        boolean first = true;
        
        // Build UNION query for each requested transaction type
        for (Map.Entry<String, QueryOptionsDTO> entry : optMap.entrySet()) {
            String transType = entry.getKey();
            QueryOptionsDTO qOpt = entry.getValue();
            
            if (!first) {
                unionQuery.append(" UNION ALL ");
            }
            first = false;
            
            switch (transType) {
                case "C": // Customer transactions
                    unionQuery.append(buildCustTransSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "E": // Tool use transactions
                    unionQuery.append(buildToolUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "S": // Vendor use transactions
                    unionQuery.append(buildVendUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
                case "T": // Transfer use transactions
                    unionQuery.append(buildTransUseSubquery(qOpt, additionalConditions, allSelects));
                    break;
            }
        }
        
        unionQuery.append(" ORDER BY BUSINESS_UNIT, TOOL_NUM, OUT_DATE DESC");
        
        if (limit > 0) {
            unionQuery.append(" LIMIT ").append(limit);
        }
        
        NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(unionQuery.toString());
        query.setParameter("busUnit", buList.get(0));
        if(unionQuery.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if (limit > 0L) {
            query.setMaxResults(limit);
        }

        // Set parameters from all optMap entries
        for (Map.Entry<String, QueryOptionsDTO> entry : optMap.entrySet()) {
            QueryOptionsDTO qOptions = entry.getValue();
            Map<String, List> vars = qOptions.getLists();
            for(String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for(String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }
        }
        
        @SuppressWarnings("unchecked")
        List<Object[]> results = query.getResultList();
        
        return convertToGtTransRecordDTO(results, allSelects);
    }

    private String buildCustTransSubquery(QueryOptionsDTO qOpt, String additionalConditions, List<SelectDTO> allSelects) {
        StringBuilder sb = new StringBuilder();
        baseTransSelect("GT_CUST_TRANS", sb);
        // Standardized field order: 34 base + 25 transaction fields = 59 total fields
        sb.append(", GT_CUST_TRANS.DUE_DATE")                    // 35
          .append(", GT_CUST_TRANS.OWNING_CONTRACT")             // 36
          .append(", GT_CUST_TRANS.CONTRACT_AUTH_DOC")           // 37
          .append(", GT_CUST_TRANS.CONTRACT_AUTH_DATE")          // 38
          .append(", GT_CUST_TRANS.CONTRACT_DATE")               // 39
          .append(", GT_CUST_TRANS.RECEIVING_DOCUMENT")          // 40
          .append(", G_CUSTOMER.CUSTOMER_NAME")                 // 41
          .append(", GT_CUST_TRANS.UID_HDRSN")                   // 42
          .append(", GT_CUST_TRANS.GT_CUST_TRANS_PK")            // 43
          .append(", GT_CUST_TRANS.CUST_USE_IN_MTSN")            // 44
          .append(", GT_CUST_TRANS.CUST_USE_OUT_MTSN")           // 45
          // Tool Use placeholders
          .append(", NULL AS ISSUED_TO_LOCATION")                // 46
          .append(", NULL AS WORK_ORDER")                        // 47
          .append(", NULL AS PROJECT")                           // 48
          .append(", NULL AS FACTORY_CODE")                      // 49
          .append(", NULL AS WORK_CENTER")                       // 50
          .append(", NULL AS PROGRAM_CODE")                      // 51
          .append(", NULL AS GT_TOOL_USE_PK")                    // 52
          .append(", NULL AS TOOL_USE_IN_MTSN")                  // 53
          .append(", NULL AS TOOL_USE_OUT_MTSN")                 // 54
          // Vendor Use placeholders
          .append(", NULL AS V_NUMBER")                          // 55
          .append(", NULL AS SITE_CODE")                         // 56
          .append(", NULL AS PO_NUMBER")                         // 57
          .append(", NULL AS LINE_NUMBER")                       // 58
          .append(", NULL AS V_NAME")                            // 59
          .append(", NULL AS RELEASE_NUM")                       // 60
          .append(", NULL AS GT_VEND_USE_PK")                    // 61
          .append(", NULL AS VEND_USE_MTSN")                     // 62
          .append(", NULL AS VEND_USE_OUT_MTSN")                 // 63
          // Trans Use placeholders
          .append(", NULL AS IN_TOOL_TYPE")                      // 64
          .append(", NULL AS OUT_TOOL_TYPE")                     // 65
          .append(", NULL AS GT_TRANS_USE_PK")                   // 66
          .append(", NULL AS TRANS_USE_IN_MTSN")                 // 67
          .append(", NULL AS TRANS_USE_OUT_MTSN")                // 68
          .append(", 'C' AS TRANS_TYPE \n");                      // 69
        
        // Add additional selects from all QueryOptionsDTO objects
        sb.append(getSelectsQuery(allSelects));
        baseFromJoin("GT_CUST_TRANS", sb);
        sb.append("LEFT JOIN G_CUSTOMER ON G_CUSTOMER.CUSTOMER_NUMBER = GT_CUST_TRANS.CUSTOMER_NUMBER AND G_CUSTOMER.BUSINESS_UNIT = GT_CUST_TRANS.BUSINESS_UNIT \n")
          .append("WHERE GT_CUST_TRANS.BUSINESS_UNIT = :busUnit \n")
          .append(additionalConditions);
        String criteria = buildCriteriaClause(qOpt);
        if (!criteria.isEmpty()) {
            sb.append(" ").append(criteria);
        }
        return sb.toString();
    }

    private String buildToolUseSubquery(QueryOptionsDTO qOpt, String additionalConditions, List<SelectDTO> allSelects) {
        StringBuilder sb = new StringBuilder();
        baseTransSelect("GT_TOOL_USE", sb, true); // include location to match other queries
        // Standardized field order: 34 base + 35 transaction fields = 69 total fields
        // Customer Trans placeholders
        sb.append(", GT_TOOL_USE.DUE_DATE")                        // 35
          .append(", NULL AS OWNING_CONTRACT")                   // 36
          .append(", NULL AS CONTRACT_AUTH_DOC")                 // 37
          .append(", NULL AS CONTRACT_AUTH_DATE")                // 38
          .append(", NULL AS CONTRACT_DATE")                     // 39
          .append(", NULL AS RECEIVING_DOCUMENT")                // 40
          .append(", NULL AS CUSTOMER_NAME")                     // 41
          .append(", NULL AS UID_HDRSN")                         // 42
          .append(", NULL AS GT_CUST_TRANS_PK")                  // 43
          .append(", NULL AS CUST_USE_IN_MTSN")                  // 44
          .append(", NULL AS CUST_USE_OUT_MTSN")                 // 45
          // Tool Use actual fields
          .append(", GT_TOOL_USE.ISSUED_TO_LOCATION")            // 46
          .append(", GT_TOOL_USE.WORK_ORDER")                    // 47
          .append(", GT_TOOL_USE.PROJECT")                       // 48
          .append(", GT_TOOL_USE.FACTORY_CODE")                  // 49
          .append(", GT_TOOL_USE.WORK_CENTER")                   // 50
          .append(", GT_TOOL_USE.PROGRAM_CODE")                  // 51
          .append(", GT_TOOL_USE.GT_TOOL_USE_PK")                // 52
          .append(", GT_TOOL_USE.TOOL_USE_IN_MTSN")              // 53
          .append(", GT_TOOL_USE.TOOL_USE_OUT_MTSN")             // 54
          // Vendor Use placeholders
          .append(", NULL AS V_NUMBER")                          // 55
          .append(", NULL AS SITE_CODE")                         // 56
          .append(", NULL AS PO_NUMBER")                         // 57
          .append(", NULL AS LINE_NUMBER")                       // 58
          .append(", NULL AS V_NAME")                            // 59
          .append(", NULL AS RELEASE_NUM")                       // 60
          .append(", NULL AS GT_VEND_USE_PK")                    // 61
          .append(", NULL AS VEND_USE_MTSN")                     // 62
          .append(", NULL AS VEND_USE_OUT_MTSN")                 // 63
          // Trans Use placeholders
          .append(", NULL AS IN_TOOL_TYPE")                      // 64
          .append(", NULL AS OUT_TOOL_TYPE")                     // 65
          .append(", NULL AS GT_TRANS_USE_PK")                   // 66
          .append(", NULL AS TRANS_USE_IN_MTSN")                 // 67
          .append(", NULL AS TRANS_USE_OUT_MTSN")                // 68
          .append(", 'E' AS TRANS_TYPE \n");                      // 69
        
        // Add additional selects from all QueryOptionsDTO objects
        sb.append(getSelectsQuery(allSelects));
        
        baseFromJoin("GT_TOOL_USE", sb);
        sb.append("WHERE GT_TOOL_USE.BUSINESS_UNIT = :busUnit \n")
          .append(additionalConditions);
        String criteria = buildCriteriaClause(qOpt);
        if (!criteria.isEmpty()) {
            sb.append(" ").append(criteria);
        }
        return sb.toString();
    }

    private String buildVendUseSubquery(QueryOptionsDTO qOpt, String additionalConditions, List<SelectDTO> allSelects) {
        StringBuilder sb = new StringBuilder();
        baseTransSelect("GT_VEND_USE", sb);
        // Standardized field order: 34 base + 35 transaction fields = 69 total fields
        // Customer Trans placeholders
        sb.append(", GT_VEND_USE.DUE_DATE")                        // 35
          .append(", NULL AS OWNING_CONTRACT")                   // 36
          .append(", GT_MASTER.CONTRACT_AUTH_DOC")               // 37
          .append(", GT_MASTER.CONTRACT_AUTH_DATE")              // 38
          .append(", NULL AS CONTRACT_DATE")                     // 39
          .append(", NULL AS RECEIVING_DOCUMENT")                // 40
          .append(", G_VENDOR.V_NAME AS CUSTOMER_NAME")          // 41
          .append(", NULL AS UID_HDRSN")                         // 42
          .append(", NULL AS GT_CUST_TRANS_PK")                  // 43
          .append(", NULL AS CUST_USE_IN_MTSN")                  // 44
          .append(", NULL AS CUST_USE_OUT_MTSN")                 // 45
          // Tool Use placeholders
          .append(", NULL AS ISSUED_TO_LOCATION")                // 46
          .append(", NULL AS WORK_ORDER")                        // 47
          .append(", NULL AS PROJECT")                           // 48
          .append(", NULL AS FACTORY_CODE")                      // 49
          .append(", NULL AS WORK_CENTER")                       // 50
          .append(", NULL AS PROGRAM_CODE")                      // 51
          .append(", NULL AS GT_TOOL_USE_PK")                    // 52
          .append(", NULL AS TOOL_USE_IN_MTSN")                  // 53
          .append(", NULL AS TOOL_USE_OUT_MTSN")                 // 54
          // Vendor Use actual fields
          .append(", GT_VEND_USE.V_NUMBER")                      // 55
          .append(", GT_VEND_USE.SITE_CODE")                     // 56
          .append(", GT_VEND_USE.PO_NUMBER")                     // 57
          .append(", GT_VEND_USE.LINE_NUMBER")                   // 58
          .append(", G_VENDOR.V_NAME")                           // 59
          .append(", GT_VEND_USE.RELEASE_NUM")                   // 60
          .append(", GT_VEND_USE.GT_VEND_USE_PK")                // 61
          .append(", GT_VEND_USE.VEND_USE_MTSN")                 // 62
          .append(", GT_VEND_USE.VEND_USE_OUT_MTSN")             // 63
          // Trans Use placeholders
          .append(", NULL AS IN_TOOL_TYPE")                      // 64
          .append(", NULL AS OUT_TOOL_TYPE")                     // 65
          .append(", NULL AS GT_TRANS_USE_PK")                   // 66
          .append(", NULL AS TRANS_USE_IN_MTSN")                 // 67
          .append(", NULL AS TRANS_USE_OUT_MTSN")                // 68
          .append(", 'S' AS TRANS_TYPE \n");                      // 69
        
        // Add additional selects from all QueryOptionsDTO objects
        sb.append(getSelectsQuery(allSelects));
        
        baseFromJoin("GT_VEND_USE", sb);
        sb.append("LEFT JOIN G_VENDOR ON G_VENDOR.V_NUMBER = GT_VEND_USE.V_NUMBER AND G_VENDOR.BUSINESS_UNIT = GT_VEND_USE.BUSINESS_UNIT \n")
          .append("WHERE GT_VEND_USE.BUSINESS_UNIT = :busUnit \n")
          .append(additionalConditions);
        String criteria = buildCriteriaClause(qOpt);
        if (!criteria.isEmpty()) {
            sb.append(" ").append(criteria);
        }
        return sb.toString();
    }

    private String buildTransUseSubquery(QueryOptionsDTO qOpt, String additionalConditions, List<SelectDTO> allSelects) {
        StringBuilder sb = new StringBuilder();
        baseTransSelect("GT_TRANS_USE", sb);
        // Standardized field order: 34 base + 35 transaction fields = 69 total fields
        // Customer Trans placeholders
        sb.append(", NULL AS DUE_DATE")                          // 35
          .append(", NULL AS OWNING_CONTRACT")                   // 36
          .append(", NULL AS CONTRACT_AUTH_DOC")                 // 37
          .append(", NULL AS CONTRACT_AUTH_DATE")                // 38
          .append(", NULL AS CONTRACT_DATE")                     // 39
          .append(", NULL AS RECEIVING_DOCUMENT")                // 40
          .append(", NULL AS CUSTOMER_NAME")                     // 41
          .append(", NULL AS UID_HDRSN")                         // 42
          .append(", NULL AS GT_CUST_TRANS_PK")                  // 43
          .append(", NULL AS CUST_USE_IN_MTSN")                  // 44
          .append(", NULL AS CUST_USE_OUT_MTSN")                 // 45
          // Tool Use placeholders
          .append(", NULL AS ISSUED_TO_LOCATION")                // 46
          .append(", NULL AS WORK_ORDER")                        // 47
          .append(", NULL AS PROJECT")                           // 48
          .append(", NULL AS FACTORY_CODE")                      // 49
          .append(", NULL AS WORK_CENTER")                       // 50
          .append(", NULL AS PROGRAM_CODE")                      // 51
          .append(", NULL AS GT_TOOL_USE_PK")                    // 52
          .append(", NULL AS TOOL_USE_IN_MTSN")                  // 53
          .append(", NULL AS TOOL_USE_OUT_MTSN")                 // 54
          // Vendor Use placeholders
          .append(", NULL AS V_NUMBER")                          // 55
          .append(", NULL AS SITE_CODE")                         // 56
          .append(", NULL AS PO_NUMBER")                         // 57
          .append(", NULL AS LINE_NUMBER")                       // 58
          .append(", NULL AS V_NAME")                            // 59
          .append(", NULL AS RELEASE_NUM")                       // 60
          .append(", NULL AS GT_VEND_USE_PK")                    // 61
          .append(", NULL AS VEND_USE_MTSN")                     // 62
          .append(", NULL AS VEND_USE_OUT_MTSN")                 // 63
          // Trans Use actual fields
          .append(", GT_TRANS_USE.IN_TOOL_TYPE")                 // 64
          .append(", GT_TRANS_USE.OUT_TOOL_TYPE")                // 65
          .append(", GT_TRANS_USE.GT_TRANS_USE_PK")              // 66
          .append(", GT_TRANS_USE.TRANS_USE_IN_MTSN")            // 67
          .append(", GT_TRANS_USE.TRANS_USE_OUT_MTSN")           // 68
          .append(", 'T' AS TRANS_TYPE \n");                      // 69
        
        // Add additional selects from all QueryOptionsDTO objects
        sb.append(getSelectsQuery(allSelects));
        
        baseFromJoin("GT_TRANS_USE", sb);
        sb.append("WHERE GT_TRANS_USE.BUSINESS_UNIT = :busUnit \n")
          .append(additionalConditions);
        String criteria = buildCriteriaClause(qOpt);
        if (!criteria.isEmpty()) {
            sb.append(" ").append(criteria);
        }
        return sb.toString();
    }

    private String buildCriteriaClause(QueryOptionsDTO qOpt) {
        StringBuilder whereClause = new StringBuilder();
        if (qOpt != null && qOpt.getCriteria() != null) {
            for (String criterion : qOpt.getCriteria()) {
                if (criterion != null && !criterion.trim().isEmpty()) {
                    String trimmed = criterion.trim();
                    // Skip standalone AND, empty parentheses, or malformed criteria
                    if (!trimmed.equals("AND") && !trimmed.equals("(") && !trimmed.equals(")") 
                        && !trimmed.equals("AND (") && !trimmed.equals(") AND")) {
                        
                        // Clean up the criterion - remove leading/trailing AND
                        String cleanCriterion = trimmed;
                        if (cleanCriterion.startsWith("AND ")) {
                            cleanCriterion = cleanCriterion.substring(4);
                        }
                        if (cleanCriterion.endsWith(" AND")) {
                            cleanCriterion = cleanCriterion.substring(0, cleanCriterion.length() - 4);
                        }
                        
                        if (!cleanCriterion.trim().isEmpty()) {
                            whereClause.append(" AND ").append(cleanCriterion);
                        }
                    }
                }
            }
        }
        return whereClause.toString();
    }

    private List<GtTransRecordDTO> convertToGtTransRecordDTO(List<Object[]> results, List<SelectDTO> allSelects) {
        List<GtTransRecordDTO> dtoList = new ArrayList<>();
        
        if (results != null && !results.isEmpty()) {
            for (Object[] row : results) {
                GtTransRecordDTO dto = new GtTransRecordDTO();
                
                // Use the existing baseTransRecord method to map common fields (0-33)
                int i = baseTransRecord(row, dto);
                
                // Get transaction type from the last field (position 68)
                String transType = (String) row[68];
                
                // Now map transaction-specific fields based on standardized positions
                // All queries now have identical field positions 34-68
                
                if ("C".equals(transType)) {
                    // Customer Trans actual fields (positions 34-44)
                    if (row[34] != null) dto.setDueDate((Date)row[34]);
                    if (row[35] != null) dto.setOwningContract((String)row[35]);
                    if (row[36] != null) dto.setContractAuthDoc((String)row[36]);
                    if (row[37] != null) dto.setContractAuthDate((Date)row[37]);
                    if (row[38] != null) dto.setContractDate((Date)row[38]);
                    if (row[39] != null) dto.setReceivingDocument((String)row[39]);
                    if (row[40] != null) dto.setCustomerName((String)row[40]);
                    if (row[41] != null) dto.setUidHdrsn(((BigDecimal)row[41]).longValue());
                    if (row[42] != null) dto.setGtCustTransPk(((BigDecimal)row[42]).longValue());
                    dto.setInMtsn(row[43] != null ? ((BigDecimal)row[43]).longValue() : 0);
                    dto.setOutMtsn(row[44] != null ? ((BigDecimal)row[44]).longValue() : 0);
                    
                } else if ("E".equals(transType)) {
                    // Tool Use actual fields (positions 45-53)
                    if (row[34] != null) dto.setDueDate((Date)row[34]); // GT_TOOL_USE.DUE_DATE
                    // Individual method incorrectly reads ISSUED_TO_LOCATION as location
                    if (row[45] != null) dto.setLocation((String)row[45]); // Match individual method bug
                    if (row[46] != null) dto.setWorkOrder((String)row[46]);
                    if (row[47] != null) dto.setProject((String)row[47]);
                    if (row[48] != null) dto.setFactoryCode((String)row[48]);
                    if (row[49] != null) dto.setWorkCenter((String)row[49]);
                    if (row[50] != null) dto.setProgramCode((String)row[50]);
                    if (row[51] != null) dto.setGtToolUsePk(((BigDecimal)row[51]).longValue());
                    dto.setInMtsn(row[52] != null ? ((BigDecimal)row[52]).longValue() : 0);
                    dto.setOutMtsn(row[53] != null ? ((BigDecimal)row[53]).longValue() : 0);
                    
                } else if ("S".equals(transType)) {
                    // Vendor Use actual fields (positions 54-62) + customer name from position 40
                    if (row[34] != null) dto.setDueDate((Date)row[34]); // GT_VEND_USE.DUE_DATE
                    if (row[37] != null) dto.setContractAuthDate((Date)row[37]); // GT_MASTER.CONTRACT_AUTH_DATE
                    if (row[54] != null) dto.setvNumber((String)row[54]);
                    if (row[55] != null) dto.setSiteCode((String)row[55]);
                    if (row[56] != null) dto.setPoNumber((String)row[56]);
                    if (row[57] != null) dto.setLineNumber(((BigDecimal)row[57]).longValue());
                    if (row[58] != null) dto.setvName((String)row[58]);
                    if (row[59] != null) dto.setReleaseNum(((BigDecimal)row[59]).longValue());
                    if (row[60] != null) dto.setGtVendUsePk(((BigDecimal)row[60]).longValue());
                    dto.setInMtsn(row[61] != null ? ((BigDecimal)row[61]).longValue() : 0);
                    dto.setOutMtsn(row[62] != null ? ((BigDecimal)row[62]).longValue() : 0);
                    // Individual Vendor method does not set customerName, only vName
                    
                } else if ("T".equals(transType)) {
                    // Trans Use actual fields (positions 63-67)
                    if (row[63] != null) dto.setInToolType((String)row[63]);
                    if (row[64] != null) dto.setOutToolType((String)row[64]);
                    if (row[65] != null) dto.setGtTransUsePk(((BigDecimal)row[65]).longValue());
                    dto.setInMtsn(row[66] != null ? ((BigDecimal)row[66]).longValue() : 0);
                    dto.setOutMtsn(row[67] != null ? ((BigDecimal)row[67]).longValue() : 0);
                }
                
                // Set additional fields to match individual DAO methods behavior
                // Use the collected selects from all QueryOptionsDTO objects
                dto.setAdditionalFields(getAdditionalFields(row, 69, allSelects, dto.getBusinessUnit()));
                
                dtoList.add(dto);
            }
        }
        
        return dtoList;
    }

    public List<GtTransRecordDTO> executeCustomSql(String customSql, List<String> buList, Map<String, QueryOptionsDTO> optMap, int limit) {
        try {
            NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(customSql);
            
            // Bind parameters following the same pattern as other methods
            query.setParameter("busUnit", buList.get(0));
            if(customSql.indexOf("buList") > 0) {
                query.setParameterList("buList", buList);
            }
            if (limit > 0L) {
                query.setMaxResults(limit);
            }

            // Set parameters from all optMap entries
            for (Map.Entry<String, QueryOptionsDTO> entry : optMap.entrySet()) {
                QueryOptionsDTO qOptions = entry.getValue();
                Map<String, List> vars = qOptions.getLists();
                for(String key : vars.keySet()) {
                    query.setParameterList(key, vars.get(key));
                }
                Map<String, Date> dates = qOptions.getDates();
                for(String key : dates.keySet()) {
                    query.setParameter(key, dates.get(key));
                }
            }
            
            @SuppressWarnings("unchecked")
            List<Object[]> results = query.getResultList();
            
            return convertToGtTransRecordDTO(results, new ArrayList<>());
            
        } catch (Exception e) {
            logger.error("Failed to execute custom SQL query: " + customSql, e);
            return new ArrayList<>();
        }
    }
    
    public List<GtTransRecordDTO> executeCustomSqlWithoutParams(String customSql) {
        try {
            NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(customSql);
            
            @SuppressWarnings("unchecked")
            List<Object[]> results = query.getResultList();
            
            return convertToGtTransRecordDTO(results, new ArrayList<>());
            
        } catch (Exception e) {
            logger.error("Failed to execute custom SQL query: " + customSql, e);
            return new ArrayList<>();
        }
    }
    
    public List<GtTransRecordDTO> executeCustomSqlWithFiltering(String customSql, Map<String, Integer> recordConditionCounts, List<String> buList, Map<String, QueryOptionsDTO> optMap, int limit) {
        try {
            NativeQuery query = sessionFactory.getCurrentSession().createNativeQuery(customSql);
            
            // Bind parameters following the same pattern as other methods
            query.setParameter("busUnit", buList.get(0));
            if(customSql.indexOf("buList") > 0) {
                query.setParameterList("buList", buList);
            }
            if (limit > 0L) {
                query.setMaxResults(limit);
            }

            // Set parameters from all optMap entries
            for (Map.Entry<String, QueryOptionsDTO> entry : optMap.entrySet()) {
                QueryOptionsDTO qOptions = entry.getValue();
                Map<String, List> vars = qOptions.getLists();
                for(String key : vars.keySet()) {
                    query.setParameterList(key, vars.get(key));
                }
                Map<String, Date> dates = qOptions.getDates();
                for(String key : dates.keySet()) {
                    query.setParameter(key, dates.get(key));
                }
            }
            
            @SuppressWarnings("unchecked")
            List<Object[]> results = query.getResultList();
            
            return convertToGtTransRecordDTO(results, new ArrayList<>());
            
        } catch (Exception e) {
            logger.error("Failed to execute custom SQL query with filtering: " + customSql, e);
            return new ArrayList<>();
        }
    }
}
