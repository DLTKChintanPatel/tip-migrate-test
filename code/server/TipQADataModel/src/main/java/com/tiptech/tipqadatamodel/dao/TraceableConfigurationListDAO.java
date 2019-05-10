// LINT_TAG EFC305CF983A268164A01E49D1FFFE547E3B23FF2E1E062A0EC36960C8776633
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TraceableConfigurationListDAO")
@Transactional
public class TraceableConfigurationListDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(TraceableConfigurationListDAO.class);
    
    public List<TraceableConfigurationListDTO> getTraceableConfigurationList(String businessUnit, String masterBusinessUnit, String orderNum, String serials, Boolean isSerialized) throws Exception{
        if (businessUnit == null || orderNum == null){
            return null;//Malformed input.
        }
        if(serials != null){
          serials = serials.trim();  
        }
        masterBusinessUnit = ((masterBusinessUnit == null) ? "" : masterBusinessUnit);
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SN_UPPER_LEVEL.UL_SERIAL_NUMBER, SN_UPPER_LEVEL.UL_OPERATION, SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, SN_UPPER_LEVEL.DEVICE_APPROVED, SN_UPPER_LEVEL.DATE_MODIFIED, SN_UPPER_LEVEL.WHO_MODIFIED, SN_UPPER_LEVEL.UL_PART_NUMBER, G_ITEM_MASTER.PART_DESC, SN_UPPER_LEVEL.UL_LOT_CODE \n");
        sql.append("FROM SN_UPPER_LEVEL, G_ITEM_MASTER \n");
        sql.append("WHERE (SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) \n");
        sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) \n");
        sql.append("AND (SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit) \n");
        if(isSerialized){
            sql.append("AND (SN_UPPER_LEVEL.WORK_ORDER = :orderNum) \n");
        }
        else{
            sql.append("AND (SN_UPPER_LEVEL.UL_LOT_CODE = :orderNum) \n");
        }
        if(isSerialized && (serials.length() > 0)){
            sql.append("AND (SN_UPPER_LEVEL.UL_SERIAL_NUMBER IN (").append(serials).append(")) ");  
        }
        sql.append(" AND (SN_UPPER_LEVEL.R_STATUS = 'A') ");
        if(isSerialized){
            sql.append("ORDER BY SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_SERIAL_NUMBER ");
        }
        else{
            sql.append("ORDER BY SN_UPPER_LEVEL.UL_PART_NUMBER, SN_UPPER_LEVEL.UL_LOT_CODE ");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("masterBusinessUnit", masterBusinessUnit);
        query.setParameter("orderNum", orderNum);
        
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        logger.log(Level.DEBUG, 
                " BUSINESS_UNIT ==>" + businessUnit + " MBU ==>" + masterBusinessUnit + " orderNum ==>"+ orderNum);
        
        List<Object[]> queryResponse = query.list();
        List<TraceableConfigurationListDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new TraceableConfigurationListDTO(record));
        }
        return response;
    }
    
    public void saveOrUpdateSnLowerLevel(SnLowerLevel snLowerLevel)throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snLowerLevel);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
    public SnLowerLevel getSnLowerLevel(String businessUnit, long llsn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnLowerLevel.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llsn", llsn));
        SnLowerLevel snLowerLevel = (SnLowerLevel)cr.uniqueResult();
        return snLowerLevel;
    }
    
    public long getLlsn(String businessUnit){
        ZNextId zNextIdLlsn;
        zNextIdLlsn = getNext("SN_LOWER_LEVEL", businessUnit, "LLSN");
        long llsn = zNextIdLlsn.getNextId();
        return llsn;
    }
    
    public long getComponentId(String businessUnit){
        ZNextId zNextIdComponentId;
        zNextIdComponentId= getNext("SN_LOWER_LEVEL", businessUnit, "COMPONENT_ID");
        long componentId = zNextIdComponentId.getNextId();
        return componentId;
    }

    public String checkWOasLotCode(String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("select WORK_ORDER_AS_LOT_CODE from (select * from G_BUSINESS_UNIT where BUSINESS_UNIT = :businessUnit \n");
            sql.append("order by BUSINESS_UNIT_REV desc) \n");
            sql.append("where rownum = 1 \n");
        }else{
            sql.append("select TOP 1 WORK_ORDER_AS_LOT_CODE from G_BUSINESS_UNIT where BUSINESS_UNIT = :businessUnit order by BUSINESS_UNIT_REV desc; ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
        
        List<String> workOrderAsLotCode = query.list();
        String flagValue = (workOrderAsLotCode.size() > 0) ? workOrderAsLotCode.get(0): null;
        return flagValue;
        
    }
    
    private void getSnUpperLevelSelects(StringBuilder sql) {
        sql.append("SN_UPPER_LEVEL.ULSN, \n");
        sql.append("SN_UPPER_LEVEL.UL_SERIAL_NUMBER, \n");
        sql.append("SN_UPPER_LEVEL.UL_PART_NUMBER, \n");
        sql.append("SN_UPPER_LEVEL.UL_REV, \n");
        sql.append("SN_UPPER_LEVEL.UL_OPERATION, \n");
        sql.append("SN_UPPER_LEVEL.R_STATUS, \n");
        sql.append("SN_UPPER_LEVEL.WHO_MODIFIED, \n");
        sql.append("SN_UPPER_LEVEL.DATE_MODIFIED, \n");
        sql.append("SN_UPPER_LEVEL.UL_PART_REV, \n");
        sql.append("SN_UPPER_LEVEL.BUSINESS_UNIT, \n");
        sql.append("SN_UPPER_LEVEL.ATTACHMENT_GRP, \n");
        sql.append("SN_UPPER_LEVEL.UL_CONFIG_MTSN, \n");
        sql.append("SN_UPPER_LEVEL.DEVICE_APPROVED, \n");
        sql.append("SN_UPPER_LEVEL.IS_CONFIG_COMPLETE, \n");
        sql.append("SN_UPPER_LEVEL.UL_LOT_CODE, \n");
        sql.append("SN_UPPER_LEVEL.UL_DATE_CODE, \n");
        sql.append("SN_UPPER_LEVEL.UL_HEAT_CODE, \n");
        sql.append("SN_UPPER_LEVEL.UL_TRACE_CODE, \n");
        sql.append("SN_UPPER_LEVEL.UID_CONFIRMED, \n");
        sql.append("SN_UPPER_LEVEL.DATE_CONFIRMED, \n");
        sql.append("SN_UPPER_LEVEL.WHO_CONFIRMED, \n");
        sql.append("SN_UPPER_LEVEL.STORED_UID, \n");
        sql.append("SN_UPPER_LEVEL.UL_QUANTITY, \n");
        sql.append("SN_UPPER_LEVEL.CONFIG_EFF_DATE, \n");
        sql.append("SN_UPPER_LEVEL.WORK_ORDER, \n");
        sql.append("SN_UPPER_LEVEL.RAW_UID, \n");
        sql.append("SN_UPPER_LEVEL.CONCATENATED_UID, \n");
        sql.append("SN_UPPER_LEVEL.UL_BOM_REV, \n");
        sql.append("SN_UPPER_LEVEL.SYSTEM_VERSION, \n");
        sql.append("SN_UPPER_LEVEL.SYSTEM_REVISION, \n");
        sql.append("SN_UPPER_LEVEL.LINE_REPLACEABLE_UNIT, \n");
        sql.append("SN_UPPER_LEVEL.DRAWING_REV, \n");
        sql.append("SN_UPPER_LEVEL.DRAWING_NUMBER, \n");
        sql.append("SN_UPPER_LEVEL.UL_RECEIVER_NUMBER, \n");
        sql.append("SN_UPPER_LEVEL.CUSTOMER_REPORTABLE, \n");
        sql.append("SN_UPPER_LEVEL.UL_PART_PLANNER, \n");
        sql.append("SN_UPPER_LEVEL.SN_UPPER_LEVEL_PK, \n");
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        sql.append("G_ITEM_MASTER.EXTERNALLY_MANAGED, \n");
        sql.append("G_ITEM_MASTER.PART_CRITICALITY_CODE, \n");
        sql.append("G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER");
    }
    
    private StringBuilder getSnUpperLevelQuery() {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ");
        this.getSnUpperLevelSelects(sql);
        sql.append(" \n");
        sql.append("FROM SN_UPPER_LEVEL SN_UPPER_LEVEL ");
        sql.append(" LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("      ON (SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) ");
        sql.append("         AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList)) ");
        sql.append(" LEFT JOIN G_SERIAL_ASSIGN G_SERIAL_ASSIGN ");
        sql.append("      ON (SN_UPPER_LEVEL.UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM) ");
        sql.append("         AND (SN_UPPER_LEVEL.UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER) ");
        sql.append("         AND (SN_UPPER_LEVEL.BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT) ");
        sql.append(" WHERE ");
        sql.append(" SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit ");
        return sql;
    }
    
    private List<SnUpperLevelDTO> resultToUpperLevelList(List<Object[]> queryResponse, List<SelectDTO> selects) {

        List<SnUpperLevelDTO> results = new ArrayList<>();

        if(queryResponse != null) {
            for(Object[] item : queryResponse) {
                SnUpperLevelDTO dto = new SnUpperLevelDTO(item);

                List<CustomDataDTO> addFields = new ArrayList<>();
                if(selects.size() > 0) {
                    int i = 40;
                    for(SelectDTO s : selects) {
                        i++;
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(item[i]);
                        addFields.add(data);
                    }
                }
                dto.setAdditionalFields(addFields);
                results.add(dto);
            }
        }

        return results;
    }

    public List<SnUpperLevelDTO> queryTraceableConfigurationList(String busUnit, List<String> buList, QueryOptionsDTO qOptions) {
        List<SelectDTO> selects = qOptions.getSelects();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT DISTINCT ");
        this.getSnUpperLevelSelects(sql);
        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ");
        sql.append("ON (SN_UPPER_LEVEL.UL_PART_NUMBER = G_ITEM_MASTER.PART_NUMBER) ");
        sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_SERIAL_ASSIGN ");
        sql.append("ON (SN_UPPER_LEVEL.UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM) ");
        sql.append("AND (SN_UPPER_LEVEL.UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER) ");
        sql.append("AND (SN_UPPER_LEVEL.BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT) \n");
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("WHERE SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit AND SN_UPPER_LEVEL.R_STATUS = 'A' ");

        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        logger.debug("queryTcList: " + sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", busUnit);
        query.setParameterList("buList", buList);
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();

        List<SnUpperLevelDTO> results = resultToUpperLevelList(queryResponse, selects);

        return results;
    }
    
    public List<SnUpperLevelDTO> getTraceableConfigurationList(String businessUnit, List<String> businessUnitList, String workOrder) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        if(!isNullorEmpty(workOrder)){
            sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER = :workOrder ");
        }
        sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        List<Object[]> queryResponse = query.list();
        List<SnUpperLevelDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new SnUpperLevelDTO(record));
        }
        return response;
    }
    
    public List<SnUpperLevelDTO> getTraceableConfigurationUpperLevelAuditTrail(String businessUnit, List<String> businessUnitList,  String ulSerialNumber, String ulPartNumber, long ulsn) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        if(!isNullorEmpty(ulSerialNumber)){
            sql.append(" AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = :ulSerialNumber ");  
        }
        sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");  
        sql.append(" AND SN_UPPER_LEVEL.ULSN = :ulsn ");
        sql.append(" ORDER BY SN_UPPER_LEVEL.UL_REV DESC ");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(ulSerialNumber)){
            query.setParameter("ulSerialNumber", ulSerialNumber);
        }
        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("ulsn", ulsn);
        List<Object[]> queryResponse = query.list();
        List<SnUpperLevelDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new SnUpperLevelDTO(record));
        }
        return response;
    }
            
    public SnUpperLevelDTO getTraceableConfigurationByUlsn(long ulsn, String businessUnit, List<String> businessUnitList) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.ULSN = :ulsn ");
        sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("ulsn", ulsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        Object[] queryResponse = (Object[]) query.uniqueResult();
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }
    
    public SnUpperLevelDTO getTraceableConfigurationBySerialNumberAndPartNumber(String ulSerialNumber, String ulPartNumber, String businessUnit, List<String> businessUnitList) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = :ulSerialNumber ");
        sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");
        sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("ulSerialNumber", ulSerialNumber);
        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        Object[] queryResponse = (Object[]) query.uniqueResult();
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }
    
    public List<SnUpperLevelDTO> filterTraceableConfigurations(
            String businessUnit,
            String ulLotCode,
            String ulSerialNumber,
            String ulHeatCode,
            String ulDateCode,
            String workOrder,
            String ulReceiverNumber,
            String ulTraceCode,
            String ulPartNumber,
            List<String> businessUnitList) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        if(businessUnit != null) {
            sql.append(" AND SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit ");
        }
        if(ulLotCode != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_LOT_CODE LIKE :ulLotCode ");
        }
        if(ulSerialNumber != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER LIKE :ulSerialNumber ");
        }
        if(ulHeatCode != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_HEAT_CODE LIKE :ulHeatCode ");
        }
        if(ulDateCode != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_DATE_CODE LIKE :ulDateCode ");
        }
        if(workOrder != null) {
            sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER LIKE :workOrder ");
        }
        if(ulReceiverNumber != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_RECEIVER_NUMBER LIKE :ulReceiverNumber ");
        }
        if(ulTraceCode != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_TRACE_CODE LIKE :ulTraceCode ");
        }
        if(ulPartNumber != null) {
            sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER LIKE :ulPartNumber ");
        }
        sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(businessUnit != null) {
            query.setParameter("businessUnit", businessUnit);
        }
        if(ulLotCode != null) {
            query.setParameter("ulLotCode", ulLotCode);
        }
        if(ulSerialNumber != null) {
            query.setParameter("ulSerialNumber", ulSerialNumber);
        }
        if(ulHeatCode != null) {
            query.setParameter("ulHeatCode", ulHeatCode);
        }
        if(ulDateCode != null) {
            query.setParameter("ulDateCode", ulDateCode);
        }
        if(workOrder != null) {
            query.setParameter("workOrder", workOrder);
        }
        if(ulReceiverNumber != null) {
            query.setParameter("ulReceiverNumber", ulReceiverNumber);
        }
        if(ulTraceCode != null) {
            query.setParameter("ulTraceCode", ulTraceCode);
        }
        if(ulPartNumber != null) {
            query.setParameter("ulPartNumber", ulPartNumber);
        }
        List<Object[]> queryResponse = query.list();
        List<SnUpperLevelDTO> response = new ArrayList();
        for (Object[] record : queryResponse){
            response.add(new SnUpperLevelDTO(record));
        }
        return response;
    }
}
