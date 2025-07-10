// LINT_TAG AACFD7A272C0E638BBD815BC810720B8226A081CFB5E8C3A5D9A22A0BDF0C381
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.PostProcessQuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.ChRecordColumns;
import com.tiptech.tipqadatamodel.enums.AssetTransactionGridColumns;
import com.tiptech.tipqadatamodel.util.Pair;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author Paul
 */
@Repository(value = "GtTransactionsDAO")
@Transactional
public class GtTransactionsDAO extends BaseDAO {

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;
    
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

    public String getUnifiedTransactionSql(Map<String, QueryOptionsDTO> optMap, String additionalConditions) {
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
        
        
        return unionQuery.toString();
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
          .append("WHERE GT_CUST_TRANS.BUSINESS_UNIT = :busUnit");
        
        // Add additional conditions properly
        if (!isNullorEmpty(additionalConditions)) {
            String conditions = additionalConditions.trim();
            if (conditions.startsWith("AND ")) {
                sb.append(" ").append(conditions); // Already has AND
            } else {
                sb.append(" AND ").append(conditions);
            }
        }
        
        // Add criteria properly without cleanup - extract actual conditions
        addValidCriteria(sb, qOpt);
        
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
        sb.append("WHERE GT_TOOL_USE.BUSINESS_UNIT = :busUnit");
        
        // Add additional conditions properly
        if (!isNullorEmpty(additionalConditions)) {
            String conditions = additionalConditions.trim();
            if (conditions.startsWith("AND ")) {
                sb.append(" ").append(conditions); // Already has AND
            } else {
                sb.append(" AND ").append(conditions);
            }
        }
        
        // Add criteria properly without cleanup - extract actual conditions
        addValidCriteria(sb, qOpt);
        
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
          .append("WHERE GT_VEND_USE.BUSINESS_UNIT = :busUnit");
        
        // Add additional conditions properly
        if (!isNullorEmpty(additionalConditions)) {
            String conditions = additionalConditions.trim();
            if (conditions.startsWith("AND ")) {
                sb.append(" ").append(conditions); // Already has AND
            } else {
                sb.append(" AND ").append(conditions);
            }
        }
        
        // Add criteria properly without cleanup - extract actual conditions
        addValidCriteria(sb, qOpt);
        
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
        sb.append("WHERE GT_TRANS_USE.BUSINESS_UNIT = :busUnit");
        
        // Add additional conditions properly
        if (!isNullorEmpty(additionalConditions)) {
            String conditions = additionalConditions.trim();
            if (conditions.startsWith("AND ")) {
                sb.append(" ").append(conditions); // Already has AND
            } else {
                sb.append(" AND ").append(conditions);
            }
        }
        
        // Add criteria properly without cleanup - extract actual conditions
        addValidCriteria(sb, qOpt);
        
        return sb.toString();
    }

    private void addValidCriteria(StringBuilder sb, QueryOptionsDTO qOpt) {
        if (qOpt != null && qOpt.getCriteria() != null) {
            // Follow standard pattern used across the application - just append criteria strings
            for (String crit : qOpt.getCriteria()) {
                if (crit != null && !crit.trim().isEmpty()) {
                    sb.append(" ").append(crit);
                }
            }
        }
    }

    public Pair<Long, List<GtTransRecordDTO>> convertToGtTransRecordDTO(List<Object[]> results, List<SelectDTO> allSelects) {
        List<GtTransRecordDTO> dtoList = new ArrayList<>();
        long totalCount = 0;
        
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
                List<CustomDataDTO> addFields = getAdditionalFields(row, 69, allSelects, dto.getBusinessUnit());
                dto.setAdditionalFields(addFields);
                
                dtoList.add(dto);
                int index = addFields.size() + 69;
                if(row.length > index) {
                    totalCount = ((Number) row[index]).longValue();
                }
            }
        }
        
        return new Pair<>(totalCount, dtoList);
    }

    //TODO: Will be removed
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
            
            // Collect all selects from optMap
            List<SelectDTO> allSelects = new ArrayList<>();
            for (QueryOptionsDTO qOpt : optMap.values()) {
                if (qOpt.getSelects() != null) {
                    allSelects.addAll(qOpt.getSelects());
                }
            }
            
            return convertToGtTransRecordDTO(results, allSelects).getRight();
            
        } catch (Exception e) {
            logger.error("Failed to execute custom SQL query: " + customSql, e);
            return new ArrayList<>();
        }
    }

    public Pair<Long, List<GtTransRecordDTO>> queryAssetTransactionsPaginated(QueryRequestDTO req, String executedSql, List<String> buList, Map<String, QueryOptionsDTO> optMap, int maxplus) {
        // Collect all additional selects from all QueryOptionsDTO objects
        List<SelectDTO> allSelects = new ArrayList<>();
        for (QueryOptionsDTO qOpt : optMap.values()) {
            if (qOpt.getSelects() != null) {
                allSelects.addAll(qOpt.getSelects());
            }
        }
        // Build CTE like ComplaintHandlingDAO does - no closing parenthesis (PaginationUtilDAO adds it)
        StringBuilder cteBuilder = new StringBuilder();
        cteBuilder.append("assetTransCte AS (\n");
        cteBuilder.append(executedSql);
        
        CteQueryResponseDTO assetTransCte = new CteQueryResponseDTO(cteBuilder.toString(), "assetTransCte");
        PaginationQueryParams params = PaginationQueryParams.builder()
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(assetTransCte)
                .defaultOrderByColumn("OUT_DATE")
                .columnMapping(AssetTransactionGridColumns.toMap())
                .queryParametersSetter(getQueryParametersSetter(executedSql, buList, optMap, maxplus))
                .build();

        List<Object[]> queryResponse = paginationUtilDAO.executePaginationQuery(params);
        return convertToGtTransRecordDTO(queryResponse, allSelects);
    }

    public Consumer<NativeQuery<Object[]>> getQueryParametersSetter(String customSql, List<String> buList, Map<String, QueryOptionsDTO> optMap, int limit) {
        return query -> {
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
        };
    }

    private String getColumnNameFromEnum(String javaFieldName) {
        // Use AssetTransactionGridColumns enum to map Java DTO field names to actual SQL column names
        Map<String, Map<String, String>> columnMap = AssetTransactionGridColumns.toMap();
        
        if (columnMap.containsKey(javaFieldName)) {
            Map<String, String> columnInfo = columnMap.get(javaFieldName);
            return columnInfo.get("columnName1");
        }
        
        // Default to original name if no mapping found in enum
        return javaFieldName;
    }

    private String convertPostProcessToSql(PostProcessQuerySpecificDTO request) {
        String fieldName = getColumnNameFromEnum(request.getFieldName());
        String operationId = request.getOp().getId();
        List<String> values = request.getValues();
        
        // For number operations (51-56), filter out null/empty values like Java does
        String targetVal = null;
        if (operationId.equals("51") || operationId.equals("52") || operationId.equals("53") || 
            operationId.equals("54") || operationId.equals("55") || operationId.equals("56")) {
            // Number operations: filter out null/empty values, use first valid one
            if (values != null && !values.isEmpty()) {
                for (String val : values) {
                    if (!isNullorEmpty(val)) {
                        targetVal = val;
                        break; // Use first valid (non-null/non-empty) value
                    }
                }
            }
        } else {
            // String and date operations: use first value directly (even if null/empty)
            targetVal = (values != null && !values.isEmpty()) ? values.get(0) : null;
        }
        
        switch (operationId) {
            // String equals
            case "1": case "21": case "31": case "41":
                if (isNullorEmpty(targetVal)) {
                    // Both null/empty case: field must be null or empty
                    return String.format("(%s IS NULL OR %s = '')", fieldName, fieldName);
                } else {
                    // Java: (both null/empty) OR (both equal) - but targetVal is not empty, so just check equality
                    return String.format("(%s = '%s')", fieldName, escapeSqlString(targetVal));
                }
            
            // String starts with - Java: (both null/empty) OR (field not null/empty AND field starts with target)
            case "2": case "22": case "32": case "42":
                if (isNullorEmpty(targetVal)) {
                    // Java: (isNullorEmpty(currVal) && isNullorEmpty(targetVal)) OR (!isNullorEmpty(currVal) && currVal.startsWith(""))
                    // Since any string starts with "", this simplifies to always true
                    return "1 = 1";
                } else {
                    // Java: (!isNullorEmpty(currVal) && currVal.startsWith(targetVal))
                    return String.format("(%s IS NOT NULL AND %s != '' AND %s LIKE '%s%%')", fieldName, fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // String contains - Java: (both null/empty) OR (field not null/empty AND field contains target)
            case "3": case "23": case "33": case "43": case "57":
                if (isNullorEmpty(targetVal)) {
                    // Java: (isNullorEmpty(currVal) && isNullorEmpty(targetVal)) OR (!isNullorEmpty(currVal) && currVal.contains(""))
                    // Since any string contains "", this simplifies to: isNullorEmpty(currVal) OR !isNullorEmpty(currVal) = always true
                    return "1 = 1";
                } else {
                    // Java: (!isNullorEmpty(currVal) && currVal.contains(targetVal))
                    return String.format("(%s IS NOT NULL AND %s != '' AND %s LIKE '%%%s%%')", fieldName, fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // String ends with - Java: (both null/empty) OR (field not null/empty AND field ends with target)
            case "4": case "24": case "34": case "44":
                if (isNullorEmpty(targetVal)) {
                    // Java: (isNullorEmpty(currVal) && isNullorEmpty(targetVal)) OR (!isNullorEmpty(currVal) && currVal.endsWith(""))
                    // Since any string ends with "", this simplifies to always true
                    return "1 = 1";
                } else {
                    // Java: (!isNullorEmpty(currVal) && currVal.endsWith(targetVal))
                    return String.format("(%s IS NOT NULL AND %s != '' AND %s LIKE '%%%s')", fieldName, fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // String is blank
            case "5": case "25": case "35": case "45":
                return String.format("(%s IS NULL OR %s = '')", fieldName, fieldName);
            
            // String is not blank
            case "6": case "26": case "36": case "46":
                return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
            
            // String does not start with - Java: (empty field, non-empty target) OR (non-empty field, empty target) OR (non-empty field doesn't start with target)
            case "7": case "37":
                if (isNullorEmpty(targetVal)) {
                    // Java: (!isNullorEmpty(currVal) && isNullorEmpty(targetVal)) - field not empty when target is empty
                    return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
                } else {
                    // Java: (isNullorEmpty(currVal) && !isNullorEmpty(targetVal)) OR (!isNullorEmpty(currVal) && !currVal.startsWith(targetVal))
                    // Translates to: (field is null/empty) OR (field doesn't start with target)
                    return String.format("(%s IS NULL OR %s = '' OR %s NOT LIKE '%s%%')", 
                        fieldName, fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // String does not contain
            case "8": case "38":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
                } else {
                    // Java: (null field, non-null target) OR (non-null field, null target) OR (normal not-contains)
                    return String.format("(%s IS NULL OR %s = '' OR %s NOT LIKE '%%%s%%')", 
                        fieldName, fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // String does not end with
            case "28": case "48":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
                } else {
                    return String.format("(%s NOT LIKE '%s%%' OR %s IS NULL OR %s = '')", 
                        fieldName, escapeSqlString(targetVal), fieldName, fieldName);
                }
            
            // String does not end with
            case "9": case "29": case "39": case "49":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
                } else {
                    return String.format("(%s NOT LIKE '%%%s' OR %s IS NULL OR %s = '')", 
                        fieldName, escapeSqlString(targetVal), fieldName, fieldName);
                }
            
            // String does not equal
            case "30": case "50":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NOT NULL AND %s != '')", fieldName, fieldName);
                } else {
                    return String.format("(%s != '%s' OR %s IS NULL)", 
                        fieldName, escapeSqlString(targetVal), fieldName);
                }
            
            // Number equals - Java: !isNull(currVal) && currVal.compareTo(targetVal) == 0
            case "51":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s = %s)", fieldName, fieldName, targetVal);
                }
            
            // Number less than - Java: !isNull(currVal) && currVal < targetVal  
            case "52":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s < %s)", fieldName, fieldName, targetVal);
                }
            
            // Number greater than - Java: !isNull(currVal) && currVal > targetVal
            case "53":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s > %s)", fieldName, fieldName, targetVal);
                }
            
            // Number less than or equal - Java: !isNull(currVal) && currVal <= targetVal
            case "54":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s <= %s)", fieldName, fieldName, targetVal);
                }
            
            // Number greater than or equal - Java: !isNull(currVal) && currVal >= targetVal
            case "55":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s >= %s)", fieldName, fieldName, targetVal);
                }
            
            // Number not equal - Java: !isNull(currVal) && currVal != targetVal
            case "56":
                if (isNullorEmpty(targetVal)) {
                    // Java: if no valid target values, return false
                    return "1 = 0";
                } else {
                    return String.format("(%s IS NOT NULL AND %s != %s)", fieldName, fieldName, targetVal);
                }
            
            // Date is on - Java: currVal.equals(targetDate) OR (currVal.after(targetDate) AND currVal.before(targetDate+1))
            case "101":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NULL)", fieldName);
                } else {
                    // Java logic: date equals target OR date is between target and target+1 day
                    return String.format("(%s IS NOT NULL AND (CAST(%s AS DATE) = CAST('%s' AS DATE) OR (%s > CAST('%s' AS DATE) AND %s < DATEADD(day, 1, CAST('%s' AS DATE)))))", 
                        fieldName, fieldName, escapeSqlString(targetVal), fieldName, escapeSqlString(targetVal), fieldName, escapeSqlString(targetVal));
                }
            
            // Date is before - Java: currVal.before(truncated_target)
            case "102":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NULL)", fieldName);
                } else {
                    // Java truncates the target date before comparison
                    return String.format("(%s IS NOT NULL AND %s < CAST('%s' AS DATE))", fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // Date is after - Java: currVal.after(truncated_target)
            case "103":
                if (isNullorEmpty(targetVal)) {
                    return String.format("(%s IS NULL)", fieldName);
                } else {
                    // Java truncates the target date before comparison
                    return String.format("(%s IS NOT NULL AND %s > CAST('%s' AS DATE))", fieldName, fieldName, escapeSqlString(targetVal));
                }
            
            // Date is blank - Java: isNull(queryFieldValue)
            case "110":
                return String.format("(%s IS NULL)", fieldName);
            
            
            // Text contained in list - Java: targetValues.contains(currVal)
            case "10": case "40":
                if (values != null && !values.isEmpty()) {
                    StringBuilder inClause = new StringBuilder();
                    inClause.append("(").append(fieldName).append(" IS NOT NULL AND ").append(fieldName).append(" IN (");
                    for (int i = 0; i < values.size(); i++) {
                        if (i > 0) inClause.append(", ");
                        inClause.append("'").append(escapeSqlString(values.get(i))).append("'");
                    }
                    inClause.append("))");
                    return inClause.toString();
                } else {
                    return "1 = 0"; // No values to check against
                }
            
            // Date is between - Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
            case "104":
                if (values != null && values.size() >= 2) {
                    // Java: targetDateBegin = truncate(date1), targetDateEnd = truncate(date2)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    return String.format("(%s IS NOT NULL AND (CAST(%s AS DATE) = CAST('%s' AS DATE) OR (%s > CAST('%s' AS DATE) AND %s < CAST('%s' AS DATE))))", 
                        fieldName, fieldName, escapeSqlString(values.get(0)), fieldName, escapeSqlString(values.get(0)), fieldName, escapeSqlString(values.get(1)));
                } else if (!isNullorEmpty(targetVal)) {
                    // Single date - treat as date equals
                    return String.format("(%s IS NOT NULL AND CAST(%s AS DATE) = CAST('%s' AS DATE))", 
                        fieldName, fieldName, escapeSqlString(targetVal));
                } else {
                    return "1 = 0"; // Invalid parameters
                }
            
            // Date in last X days - Java: fromDays = -(X + 1), targetDateEnd = endDate(today), targetDateBegin = endDate(today) + fromDays
            case "105":
                if (!isNullorEmpty(targetVal)) {
                    // Java: fromDays = -(X + 1), so for X=5: fromDays = -6
                    // Java: targetDateEnd = endDate(getCurrentUTCDate()), targetDateBegin = addDay(targetDateEnd, fromDays)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    // endDate() sets time to end of day (23:59:59)
                    int days = Integer.parseInt(targetVal);
                    int fromDays = -(days + 1);
                    return String.format("(%s IS NOT NULL AND (%s = DATEADD(day, %d, DATEADD(second, -1, DATEADD(day, 1, CAST(GETDATE() AS DATE)))) OR (%s > DATEADD(day, %d, DATEADD(second, -1, DATEADD(day, 1, CAST(GETDATE() AS DATE)))) AND %s < DATEADD(second, -1, DATEADD(day, 1, CAST(GETDATE() AS DATE))))))", 
                        fieldName, fromDays, fieldName, fromDays, fieldName);
                } else {
                    return "1 = 0";
                }
            
            // Date in next X days - Java: toDays = X, targetDateBegin = truncate(today), targetDateEnd = truncate(today) + toDays
            case "106":
                if (!isNullorEmpty(targetVal)) {
                    // Java: toDays = X, targetDateBegin = getTruncateDBDate(), targetDateEnd = addDay(targetDateBegin, toDays)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    return String.format("(%s IS NOT NULL AND (%s = CAST(GETDATE() AS DATE) OR (%s > CAST(GETDATE() AS DATE) AND %s < DATEADD(day, %s, CAST(GETDATE() AS DATE)))))", 
                        fieldName, fieldName, fieldName, fieldName, targetVal);
                } else {
                    return "1 = 0";
                }
            
            // Date in between last X to Y days - Java: complex logic with swapping and negation, uses getTruncateDBDate()
            case "107":
                if (values != null && values.size() >= 2) {
                    int fromDays = Integer.parseInt(values.get(0));
                    int toDays = Integer.parseInt(values.get(1));
                    
                    // Java logic: if (fromDays < toDays) swap them
                    if (fromDays < toDays) {
                        int temp = fromDays;
                        fromDays = toDays;
                        toDays = temp;
                    }
                    
                    // Java logic: negate both (fromDays = -fromDays, toDays = -toDays)
                    fromDays = -fromDays;
                    toDays = -toDays;
                    
                    // Java: targetDateBegin = addDay(getTruncateDBDate(), fromDays), targetDateEnd = addDay(getTruncateDBDate(), toDays)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    return String.format("(%s IS NOT NULL AND (%s = DATEADD(day, %d, CAST(GETDATE() AS DATE)) OR (%s > DATEADD(day, %d, CAST(GETDATE() AS DATE)) AND %s < DATEADD(day, %d, CAST(GETDATE() AS DATE)))))", 
                        fieldName, fieldName, fromDays, fieldName, fromDays, fieldName, toDays);
                } else {
                    return "1 = 0";
                }
            
            // Date in between next X to Y days - Java: complex logic with swapping (no negation), uses getTruncateDBDate()
            case "108":
                if (values != null && values.size() >= 2) {
                    int fromDays = Integer.parseInt(values.get(0));
                    int toDays = Integer.parseInt(values.get(1));
                    
                    // Java logic: if (fromDays > toDays) swap them
                    if (fromDays > toDays) {
                        int temp = fromDays;
                        fromDays = toDays;
                        toDays = temp;
                    }
                    
                    // Java: targetDateBegin = addDay(getTruncateDBDate(), fromDays), targetDateEnd = addDay(getTruncateDBDate(), toDays)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    return String.format("(%s IS NOT NULL AND (%s = DATEADD(day, %d, CAST(GETDATE() AS DATE)) OR (%s > DATEADD(day, %d, CAST(GETDATE() AS DATE)) AND %s < DATEADD(day, %d, CAST(GETDATE() AS DATE)))))", 
                        fieldName, fieldName, fromDays, fieldName, fromDays, fieldName, toDays);
                } else {
                    return "1 = 0";
                }
            
            // Date in between last X to next Y days - Java: fromDays = -fromDays, uses getTruncateDBDate()
            case "109":
                if (values != null && values.size() >= 2) {
                    int fromDays = Integer.parseInt(values.get(0));
                    int toDays = Integer.parseInt(values.get(1));
                    
                    // Java logic: fromDays = -fromDays (only first value is negated)
                    fromDays = -fromDays;
                    
                    // Java: targetDateBegin = addDay(getTruncateDBDate(), fromDays), targetDateEnd = addDay(getTruncateDBDate(), toDays)
                    // Java: currVal.equals(targetDateBegin) || (currVal.after(targetDateBegin) && currVal.before(targetDateEnd))
                    return String.format("(%s IS NOT NULL AND (%s = DATEADD(day, %d, CAST(GETDATE() AS DATE)) OR (%s > DATEADD(day, %d, CAST(GETDATE() AS DATE)) AND %s < DATEADD(day, %d, CAST(GETDATE() AS DATE)))))", 
                        fieldName, fieldName, fromDays, fieldName, fromDays, fieldName, toDays);
                } else {
                    return "1 = 0";
                }
            
            // Date is not blank - Java: !isNull(queryFieldValue)
            case "111":
                return String.format("(%s IS NOT NULL)", fieldName);
            
            default:
                logger.warn("Unknown operation ID: " + operationId);
                return "1 = 1"; // Default to true for unknown operations
        }
    }
    
    private String escapeSqlString(String input) {
        if (input == null) return null;
        return input.replace("'", "''"); // Escape single quotes for SQL
    }

    public String addPostProcessingToSql(String executedSql, 
            List<PostProcessQuerySpecificDTO> postProcessRequestList,
            String queryRelation, int queryCnt, int commonQueryCnt) {
        
        // If no post-processing conditions, return original SQL
        if (postProcessRequestList == null || postProcessRequestList.isEmpty()) {
            return executedSql;
        }
        
        // Build individual SQL conditions from post-processing requests
        List<String> sqlConditions = new ArrayList<>();
        for (PostProcessQuerySpecificDTO request : postProcessRequestList) {
            String condition = convertPostProcessToSql(request);
            if (!isNullorEmpty(condition)) {
                sqlConditions.add(condition);
            }
        }
        
        if (sqlConditions.isEmpty()) {
            return executedSql; // No valid conditions
        }
        
        // Build the final WHERE clause based on query relation and counts
        String finalWhereClause = buildFinalWhereClause(sqlConditions, queryRelation, queryCnt, commonQueryCnt);
        
        if (isNullorEmpty(finalWhereClause)) {
            return executedSql; // No filtering needed
        }
        
        // Wrap existing SQL in subquery and add post-processing WHERE clause
        StringBuilder finalSql = new StringBuilder();
        finalSql.append("SELECT * FROM (");
        finalSql.append(executedSql);
        finalSql.append(") unified_results WHERE ");
        finalSql.append(finalWhereClause);
        
        return finalSql.toString();
    }
    
    private String buildFinalWhereClause(List<String> sqlConditions, String queryRelation, int queryCnt, int commonQueryCnt) {
        if (sqlConditions.isEmpty()) {
            return commonQueryCnt > 0 ? "1 = 1" : "1 = 0"; // Include all or none
        }
        
        if ("AND".equals(queryRelation)) {
            // For AND logic: all conditions must pass (same as conditionPassedCnt == queryCnt)
            return "(" + String.join(" AND ", sqlConditions) + ")";
        } else if ("OR".equals(queryRelation)) {
            // For OR logic: any condition can pass OR common queries exist
            StringBuilder orClause = new StringBuilder();
            orClause.append("(");
            orClause.append(String.join(" OR ", sqlConditions));
            orClause.append(")");
            
            if (commonQueryCnt > 0) {
                orClause.append(" OR (1 = 1)"); // Always include if common queries exist
            }
            
            return orClause.toString();
        }
        
        return "";
    }
}
