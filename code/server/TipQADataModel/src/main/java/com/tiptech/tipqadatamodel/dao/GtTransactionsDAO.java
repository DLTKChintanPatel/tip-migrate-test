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
            sql.append("NULL"); //for non-Employee transaction screens, the location code should be blank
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
}
