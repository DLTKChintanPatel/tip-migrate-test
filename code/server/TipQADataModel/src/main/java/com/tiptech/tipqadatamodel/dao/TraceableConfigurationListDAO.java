// LINT_TAG 1C9490CC7A4C449EA2C5FEF245267F3255C4D17CD43B0766F15B81AF9FA391F1
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import com.tiptech.tipqadatamodel.domain.SnBomLowerExt;
import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnLowerLevelExt;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.DuplicateInventoryForSingleUseItemNumberResultDTO;
import com.tiptech.tipqadatamodel.dto.GetUpperLevelTcRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SnUpperLevelDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TcCreateResponseDTO;
import com.tiptech.tipqadatamodel.dto.TcGetLowerRequestDTO;
import com.tiptech.tipqadatamodel.dto.TraceableConfigurationListDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

@Repository(value = "TraceableConfigurationListDAO")
@Transactional
public class TraceableConfigurationListDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(TraceableConfigurationListDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private OperationDAO operationDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private SnUpperLevelDAO snUpperLevelDAO;
    
    @Autowired
    private ReceivingDAO receivingDAO;

    @Autowired
    private TransactionDAO transactionDAO;

    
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
        if(snLowerLevel.getComponentId() == 0) {
            ZNextId zNextIdSnUpperLevel = getNext("SN_LOWER_LEVEL", snLowerLevel.getBusinessUnit(), "COMPONENT_ID");
            snLowerLevel.setComponentId(zNextIdSnUpperLevel.getNextId());
            snLowerLevel.setComponentRev(1);
        }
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
        sql.append("G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER, \n");
        sql.append("SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER\n");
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

    public List<SnUpperLevelDTO> queryTraceableConfigurationList(String busUnit, List<String> buList, QueryOptionsDTO qOptions, int limit,
                                                                 String projectAccessCondition, QueryRequestDTO req) {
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
        String outerMostLowerLevelAlias = "";
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            List<String> joinParts = Arrays.asList(join.split("[ ]"));
            if(joinParts.contains("SN_LOWER_LEVEL")) {
                if(!"ON".equalsIgnoreCase(joinParts.get(3))) {
                    outerMostLowerLevelAlias = joinParts.get(3);
                } else {
                    outerMostLowerLevelAlias = joinParts.get(2);
                }
            }
            sql.append("\n");
        }
        sql.append("LEFT JOIN G_WORK_ORDERS \n");
        sql.append("ON G_WORK_ORDERS.WORK_ORDER = SN_UPPER_LEVEL.WORK_ORDER \n");
        sql.append("AND G_WORK_ORDERS.BUSINESS_UNIT IN (:buList) \n");
        sql.append("WHERE SN_UPPER_LEVEL.BUSINESS_UNIT = :businessUnit ");
        if(isNullorEmpty(req.getrStatus())){
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }

        for(String crit : qOptions.getCriteria()) {
            String critWithoutTrailingWhiteSpace = crit.trim();
            List<String> critParts = Arrays.asList(critWithoutTrailingWhiteSpace.split(" |\\."));
            //need to apply the filter to the final join result
            if(critParts.contains("SN_LOWER_LEVEL")) {
                crit = crit.replace("SN_LOWER_LEVEL", outerMostLowerLevelAlias);
            }
            //Handling Active Records Only checkbox for lower level records
            if(crit.contains("SN_LOWER_LEVEL2.FIELD_THAT_DOES_NOT_EXIST")) {
                boolean revisionCheckNeeded = false;
                crit = crit.replaceAll("SN_LOWER_LEVEL2.FIELD_THAT_DOES_NOT_EXIST", "1");
                if(crit.contains("NULL")) {
                    crit = crit.replaceAll("OR", "AND");
                    crit = crit.replace("'T'", "1");
                    crit = crit.replace("'F'", "1");
                    crit = crit.replace("is", "=");
                    crit = crit.replace("NULL", "1");
                }else if(crit.contains("'T'")) {
                    crit = crit.replace("'T'", "1");
                    revisionCheckNeeded = true;
                } else if(crit.contains("'F'")){
                    crit = crit.replace("'F'", "1");
                }
                sql.append(crit);
                if(revisionCheckNeeded) {
                    sql.append(" AND SN_UPPER_LEVEL.UL_REV=");
                    sql.append(outerMostLowerLevelAlias);
                    sql.append(".UL_REV");
                }
            } else {
                sql.append(crit);
            }
            sql.append("\n");
        }
        sql.append(projectAccessCondition);
        sql.append("\n");

        logger.debug("queryTcList: " + sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnit", busUnit);
        query.setParameterList("buList", buList);
        if(!isNullorEmpty(req.getrStatus())){
            query.setParameter("rStatus", req.getrStatus());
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
            
    public SnUpperLevelDTO getTraceableConfigurationByUlsn(long ulsn, String businessUnit, List<String> businessUnitList, String rStatus) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.ULSN = :ulsn ");
        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("ulsn", ulsn);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        Object[] queryResponse = (Object[]) query.uniqueResult();
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }

    public SnUpperLevelDTO getTraceableConfigurationByWorkOrderAndPartNumber(String workOrder, String ulPartNumber, String businessUnit, List<String> businessUnitList, String rStatus) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER = :workOrder ");
        sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");
        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        Object[] queryResponse = (Object[]) query.uniqueResult();
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }

    public SnUpperLevelDTO getTraceableConfigurationByReceiverNumber(String ulReceiverNumber, String businessUnit, List<String> businessUnitList, String rStatus) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.UL_RECEIVER_NUMBER = :ulReceiverNumber ");
        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("ulReceiverNumber", ulReceiverNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        Object[] queryResponse = (Object[]) query.uniqueResult();
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }

    public SnUpperLevelDTO getTraceableConfigurationByReceiverNumberOrOtherCodes(String ulReceiverNumber, String businessUnit, List<String> businessUnitList, String rStatus,
                                                                                 String lotCode, String dateCode, String heatCode, String traceCode, String workOrder) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        if(!isNullorEmpty(ulReceiverNumber)) {
            sql.append(" AND SN_UPPER_LEVEL.UL_RECEIVER_NUMBER = :ulReceiverNumber ");
        }
        if(!isNullorEmpty(workOrder)) {
            sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER = :workOrder ");
        }
        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }

        if(!isNullorEmpty(lotCode)) {
            sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_LOT_CODE) = UPPER(:lotCode)) ");
        }
        if(!isNullorEmpty(dateCode)) {
            sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_DATE_CODE) = UPPER(:dateCode)) ");
        }
        if(!isNullorEmpty(heatCode)) {
            sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_HEAT_CODE) = UPPER(:heatCode)) ");
        }
        if(!isNullorEmpty(traceCode)) {
            sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_TRACE_CODE) = UPPER(:traceCode)) ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(ulReceiverNumber)) {
            query.setParameter("ulReceiverNumber", ulReceiverNumber);
        }
        if(!isNullorEmpty(workOrder)) {
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        if(!isNullorEmpty(lotCode)) {
            query.setParameter("lotCode", lotCode);
        }
        if(!isNullorEmpty(dateCode)) {
            query.setParameter("dateCode", dateCode);
        }
        if(!isNullorEmpty(heatCode)) {
            query.setParameter("heatCode", heatCode);
        }
        if(!isNullorEmpty(traceCode)) {
            query.setParameter("traceCode", traceCode);
        }
//        Object[] queryResponse = (Object[]) query.uniqueResult();
        // Currently we can not determine uniqueness of this query.
        // In TWJ-8401 we will get the decision on how to ensure uniqueness.
        Object[] queryResponse = (Object[]) query.list().get(0);
        SnUpperLevelDTO response = null;
        if(queryResponse != null){
            response = new SnUpperLevelDTO(queryResponse);
        }
        return response;
    }
    
    public SnUpperLevelDTO getTraceableConfigurationBySerialNumberAndPartNumber(String ulSerialNumber, String ulPartNumber, String businessUnit, List<String> businessUnitList, String rStatus) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = :ulSerialNumber ");
        sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");

        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("ulSerialNumber", ulSerialNumber);
        query.setParameter("ulPartNumber", ulPartNumber);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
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
    
    public TcCreateResponseDTO createTraceableConfiguration(TcCreateRequestDTO requestDTO, boolean isFromInterface, String substWO, AgentInfoDTO agentInfo) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        TcCreateResponseDTO responseDTO = new TcCreateResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(requestDTO.getBusinessUnit());
        List<String> buList = new ArrayList();
        buList.add(requestDTO.getBusinessUnit());
        buList.add(gBusinessUnit.getParentBu());
        
        List<SnBomLower> bomLowerList = new ArrayList<>();
        
        SnBomUpper bomUpperLevel = null;
        responseDTO.setAskToContinue(false);
        Date now = dateUtils.getCurrentUTCDate();

        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(requestDTO.getBusinessUnit());
        String workOrder = !isNullorEmpty(requestDTO.getWorkOrder()) ? requestDTO.getWorkOrder() : substWO;

        //Validate Traceable Configuration
        if(!requestDTO.isIsLotCode()){
            boolean isValid = validateTcCreate(requestDTO, responseDTO, snSetup, buList);
            if(!isValid) {
                return responseDTO;
            }
        }        
        List<String> serialNumberList = new ArrayList<>(); 
        serialNumberList = requestDTO.getSerialNumberList();
        List<SnUpperLevel> snUpperLevelList = new ArrayList<>();
        AssignedSerialNumberForWorkOrderResponseDTO assignedSerials = new AssignedSerialNumberForWorkOrderResponseDTO();
        List<RiTransactDTO> riTransacts = new ArrayList<>();

        if("T".equals(requestDTO.getUseTraceBom())) {

            List<SnBomUpper> bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), workOrder, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
            if(!bomUpperLevels.isEmpty()) {
                bomUpperLevel = bomUpperLevels.get(0);
            } else {
                bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), substWO, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
                if(!bomUpperLevels.isEmpty()) {
                    bomUpperLevel = bomUpperLevels.get(0);
                } else {
                bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), workOrder, snSetup.getSubstPartRev(), requestDTO.getBusinessUnit());
                if(!bomUpperLevels.isEmpty()) {
                    bomUpperLevel = bomUpperLevels.get(0);
                    } else {
                        bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), substWO, snSetup.getSubstPartRev(), requestDTO.getBusinessUnit());
                        if (!bomUpperLevels.isEmpty()) {
                            bomUpperLevel = bomUpperLevels.get(0);
//                            bomUpperLevel.setUlPartNumber(requestDTO.getPartRevision());
                }
            }
                }
            }
            
            if (!Objects.isNull(bomUpperLevel)) {
                bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.getUlsn(), bomUpperLevel.getUlRev());
            }
            
//            if(bomUpperLevels.isEmpty()) {
//                if ("T".equals(snSetup.getUseAllRevsWhenUsingBom()) && (!requestDTO.isSkipBomUpperLevelValidation())) {
//                    // return the responseDTO and ask for continue.
//                    responseDTO.setAskToContinue(true);
//                    responseDTO.setMessage("NO_TRACEABLE_BOM_FOR_PN");
//                    return responseDTO;
//                }
//                else {
//                    bomUpperLevels = itemDAO.getBomUpperLevelList(requestDTO.getPartNumber(), null, requestDTO.getPartRevision(), requestDTO.getBusinessUnit());
//                    if(!bomUpperLevels.isEmpty()) {
//                        bomUpperLevel = bomUpperLevels.get(0);
//                        bomLowerList = itemDAO.getsnBomLowerList(requestDTO.getBusinessUnit(), bomUpperLevel.getUlsn(), bomUpperLevel.getUlRev());
//                    }
//                }
//            }
        }
        if(serialNumberList != null && !serialNumberList.isEmpty()) {
            for(int i = 0; i < serialNumberList.size(); i++) {
                SnUpperLevel snUpperLevel = new SnUpperLevel();
                this.initSnUpperLevel(requestDTO, snUpperLevel, serialNumberList.get(i), substWO);
                snUpperLevel.setDateModified(now);
                snUpperLevel.setWhoModified(requestDTO.getLoginId());
                if(bomUpperLevel != null) {
                    snUpperLevel.setUlBomRev(bomUpperLevel.getUlRev());
                    snUpperLevel.setUlPartRev(bomUpperLevel.getUlPartRev());
                } else {
                    snUpperLevel.setUlBomRev(BigDecimal.ZERO);
                    snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
                }

                saveOrUpdateSnUpperAndLowerLevelSesssion(requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
            }
            assignedSerials = gSerialAssignDAO.getAssignedSerialNumberForWO(buList, requestDTO.getBusinessUnit(), requestDTO.getWorkOrder(), isFromInterface);
        } else {
            // create tc record for non serialize IP or RI
            SnUpperLevel snUpperLevel = new SnUpperLevel();
            snUpperLevel.setWorkOrder(!isNullorEmpty(requestDTO.getWorkOrder()) ? requestDTO.getWorkOrder() : substWO);
            snUpperLevel.setUlPartNumber(requestDTO.getPartNumber());
            snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
            snUpperLevel.setUlReceiverNumber(requestDTO.getReceiverNum());
            snUpperLevel.setUlQuantity(requestDTO.getQuantity());
            snUpperLevel.setUlQuantity(requestDTO.getQuantity());
            snUpperLevel.setUlLotCode(requestDTO.getLotCode());
            snUpperLevel.setUlDateCode(requestDTO.getDateCode());
            snUpperLevel.setUlHeatCode(requestDTO.getHeatCode());
            snUpperLevel.setUlTraceCode(requestDTO.getTraceCode());
            snUpperLevel.setUlOperation(requestDTO.getOperationCode());
            snUpperLevel.setBusinessUnit(requestDTO.getBusinessUnit());
            snUpperLevel.setInventoryItemNumber(requestDTO.getInventoryItemNumber());
            snUpperLevel.setUlRev(new BigDecimal("1.001"));
            snUpperLevel.setRStatus("A");
            snUpperLevel.setAttachmentGrp(0);
            snUpperLevel.setDeviceApproved("F");
            snUpperLevel.setIsConfigComplete("F");
            snUpperLevel.setUidConfirmed("F");
            snUpperLevel.setLineReplaceableUnit("F");
            snUpperLevel.setCustomerReportable("F");

            Long uiConfigMtsn = snUpperLevel.getUlConfigMtsn();

            snUpperLevel.setUlConfigMtsn(memosDAO.updateMemo("SN", requestDTO.getUlComments(), requestDTO.getBusinessUnit(), (uiConfigMtsn != null) ? uiConfigMtsn : 0L));
            snUpperLevel.setDateModified(now);
            snUpperLevel.setWhoModified(requestDTO.getLoginId());
            if (bomUpperLevel != null) {
                snUpperLevel.setUlBomRev(bomUpperLevel.getUlRev());
                snUpperLevel.setUlPartRev(bomUpperLevel.getUlPartRev());
            } else {
                snUpperLevel.setUlBomRev(BigDecimal.ZERO);
                snUpperLevel.setUlPartRev(requestDTO.getPartRevision());
            }
            saveOrUpdateSnUpperAndLowerLevelSesssion(requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
        }

        if(!isNullorEmpty(requestDTO.getReceiverNum())) {
            List<String> singleBuList = new ArrayList();
            singleBuList.add(requestDTO.getBusinessUnit());
            riTransacts = receivingDAO.getRiTransactList(requestDTO.getReceiverNum(), singleBuList);
        }
        List<SerialDTO> assignedTransects = null;
        if(requestDTO.getIpsn() != null) {
            assignedTransects = getIpTransectList(requestDTO.getBusinessUnit(), requestDTO.getIpsn(), requestDTO.getWorkOrder());
        }
        responseDTO.setAssignedTransectionList(assignedTransects);
        responseDTO.setSnUpperLevelList(snUpperLevelList);
        responseDTO.setAssignedSerialNumberList(assignedSerials.getAssignedSerialNumberList());
        responseDTO.setReceiverSerialNumberList(riTransacts);
        return responseDTO;

    }

    public List<SerialDTO> getIpTransectList(String bu, Long ipsn, String workOrder) {
        List<Object[]> ipTransactionListObject = transactionDAO.getTransectionList( bu, ipsn, workOrder );
        List<SerialDTO> serialDTOList = new ArrayList<>();
        for ( Object queryObject[] : ipTransactionListObject ) {
            SerialDTO serialDTO = new SerialDTO(queryObject, null);
            serialDTOList.add( serialDTO );
        }
        return serialDTOList;
    }

    public void saveOrUpdateSnUpperAndLowerLevelSesssion(TcCreateRequestDTO requestDTO, SnUpperLevel snUpperLevel, List<SnUpperLevel> snUpperLevelList,
                                                 List<SnBomLower> bomLowerList, String workOrder, List<String> buList, boolean isFromInterface, AgentInfoDTO agentInfo) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveOrUpdateSnUpperAndLowerLevel(session, requestDTO, snUpperLevel, snUpperLevelList, bomLowerList, workOrder, buList, isFromInterface, agentInfo);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateSnUpperAndLowerLevel(Session session, TcCreateRequestDTO requestDTO, SnUpperLevel snUpperLevel, List<SnUpperLevel> snUpperLevelList,
                                                 List<SnBomLower> bomLowerList, String workOrder, List<String> buList, boolean isFromInterface, AgentInfoDTO agentInfo) throws Exception {
        boolean success = snUpperLevelDAO.saveOrUpdateSnUpperLevel(session, snUpperLevel);
        if (success && !requestDTO.isOnlyCreateSNUpper()) {
            //Create SnLowerLevel if BOMLover exist
            if (bomLowerList.size() > 0) {
                SnLowerLevel snLowerLevel = null;
                SnBomLowerExt snBomLowerExt = null;
                List<GItemMasterExt> itemMasterExtList = null;
                GItemMasterExt itemMasterExt = null;
                for (SnBomLower bomLower : bomLowerList) {
                    snLowerLevel = new SnLowerLevel();
                    BeanUtils.copyProperties(snLowerLevel, bomLower);
                    snLowerLevel.setLlsn(0);
                    snLowerLevel.setLlUlsn(snUpperLevel.getUlsn());
                    snLowerLevel.setUlRev(snUpperLevel.getUlRev());
                    snLowerLevel.setLlDesignRevision(bomLower.getLlPnRev());
                    snLowerLevel.setLlPartRevision(null); //TWJ-2031, as per JMW: The Build Revision should be blank when a Traceable Configuration is being initially created.
                    snLowerLevel.setUidConfirmed("F");
                    snLowerLevel.setAllowRevDifference("F");
                    snLowerLevel.setWhoModified(requestDTO.getLoginId());
                    snLowerLevel.setDateModified(dateUtils.getCurrentUTCDate());
                    snLowerLevel.setQaConfirmed("F");
                    if (snLowerLevel.getLlQuantity() != null && snUpperLevel.getUlQuantity() != null) {
                        snLowerLevel.setTotalQuantity(snLowerLevel.getLlQuantity().multiply(snUpperLevel.getUlQuantity()));
                    } else if (snLowerLevel.getLlQuantity() != null) {
                        snLowerLevel.setTotalQuantity(snLowerLevel.getLlQuantity());
                    } else {
                        snLowerLevel.setTotalQuantity(BigDecimal.ZERO);
                    }
                    snLowerLevel.setWorkOrder(null);

                    //TCS-1470 OR TWJ-6751
                    if ("T".equals(requestDTO.getUsePickList())) {
                        List<GWorkOrdersPickList> pickList = itemDAO.getPickListValues(session, workOrder, bomLower.getLlPartNumber(), bomLower.getLlComponentBomConfigId(), buList);
                        if (pickList != null && pickList.size() > 0) {
                            snLowerLevel.setHeatCode(pickList.get(0).getHeatCode());
                            snLowerLevel.setDateCode(pickList.get(0).getDateCode());
                            snLowerLevel.setLotCode(pickList.get(0).getBatchLotCode());
                            snLowerLevel.setReceiverNumber(pickList.get(0).getReceiverNumber());
                            snLowerLevel.setLlSerialNumber(pickList.get(0).getSerialNumber());
                        }
                    }

                    GItemMaster itemMaster = itemDAO.getItemMaster(snLowerLevel.getLlPartNumber(), buList, session);
                    if (itemMaster != null && isFromInterface && agentInfo != null && EnumTypes.MRP_TYPE.DELTEK.getValue().equals(agentInfo.getMrpType())
                            && itemMaster.getShelfLife() > 0) {
                        snLowerLevel.setTraceByShelfLife("T");
                    }

                    SnLowerLevelExt snLowerLevelExt = new SnLowerLevelExt();
                    snBomLowerExt = bomLower.getSnBomLowerExt();
                    if (snBomLowerExt != null) {
                        snLowerLevelExt.setTraceByInventoryItemNumber(snBomLowerExt.getTraceByInventoryItemNumber() != null ? snBomLowerExt.getTraceByInventoryItemNumber() : "F");
                        snLowerLevelExt.setCureStepOrder(snBomLowerExt.getCureStepOrder());
                        snLowerLevelExt.setCureSubStepOrder(snBomLowerExt.getCureSubStepOrder());
                    } else {
                        itemMasterExtList = itemDAO.getItemMasterExtList(session, snLowerLevel.getLlPartNumber(), buList);
                        if (itemMasterExtList != null && itemMasterExtList.size() >= 1) {
                            itemMasterExt = itemMasterExtList.get(0); //Expectation is you should get only 1 here.
                            snLowerLevelExt.setTraceByInventoryItemNumber(itemMasterExt.getTraceByInventoryItemNumber() != null ? itemMasterExt.getTraceByInventoryItemNumber() : "F");
                        } else {
                            snLowerLevelExt.setTraceByInventoryItemNumber("F");
                        }
                    }
                    snLowerLevel.setSnLowerLevelExt(snLowerLevelExt);
                    snLowerLevelExt.setSnLowerLevel(snLowerLevel);
                    itemDAO.saveSnLowerLevel(session, snLowerLevel);
                }
            }
            snUpperLevelList.add(snUpperLevel);
        }
    }
    
    private boolean validateTcCreate(TcCreateRequestDTO requestDTO, TcCreateResponseDTO response, SnSetupDTO snSetup, List<String> buList) throws SQLException {
        boolean isSuccessful = true;
        if(isSuccessful && !"O".equals(snSetup.getOperationValidate()) && !requestDTO.isSkipOperationCodeValidation()) {
            GOperation gOperation = operationDAO.getOperation(requestDTO.getOperationCode(), buList);
            if(gOperation == null) {
                response.setMessage("INVALID_OPERATION_CODE");
                isSuccessful = false;
            }
        }
        List<String> serialList = new ArrayList<>(); serialList = requestDTO.getSerialNumberList();
        List<String> invalidSerialList = new ArrayList<>();
        if(serialList != null){
            for(int i = 0; i < serialList.size(); i++) {
                boolean skipValidation = false;
                if(requestDTO.getSerialListToSkipValidation() != null) {
                    for(int j = 0; j < requestDTO.getSerialListToSkipValidation().size(); j++) {
                        if(requestDTO.getSerialListToSkipValidation().get(j).equals(serialList.get(i))) {
                            skipValidation = true;
                        }
                    }
                }
                if(isSuccessful && !skipValidation && !"O".equals(snSetup.getCnfgUSnValidate()) && !requestDTO.isSkipSerialPartValidation()) {
                    boolean isSerialNumberValid = snProcDAO.gSerialAssignExists(serialList.get(i), requestDTO.getPartNumber(), requestDTO.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
                    if(!isSerialNumberValid) {
                        invalidSerialList.add(serialList.get(i));
                    }
                }
            }
        }
        if(!invalidSerialList.isEmpty()) {
            response.setInvalidSerialList(invalidSerialList);
            response.setMessage("INVALID_SERIAL_NUM");
            isSuccessful = false;
        }
        return isSuccessful;
    }
    
    private void initSnUpperLevel(TcCreateRequestDTO request, SnUpperLevel snUpperLevel, String serialNumber, String substWO) {
        snUpperLevel.setWorkOrder(!isNullorEmpty(request.getWorkOrder()) ? request.getWorkOrder() : substWO);
        snUpperLevel.setUlPartNumber(request.getPartNumber());
        //snUpperLevel.setWorkOrder(request.getWorkOrder());
        snUpperLevel.setUlPartRev(request.getPartRevision());
        //snUpperLevel.setUlSerialNumber(request.getSerialNumber());
        if("".equals(serialNumber.trim())){
            serialNumber = null;
        }
        snUpperLevel.setUlSerialNumber(serialNumber);
        snUpperLevel.setUlQuantity(request.getQuantity());
        snUpperLevel.setUlReceiverNumber(request.getReceiverNum());
        snUpperLevel.setUlLotCode(request.getLotCode());
        snUpperLevel.setUlDateCode(request.getDateCode());
        snUpperLevel.setUlHeatCode(request.getHeatCode());
        snUpperLevel.setUlTraceCode(request.getTraceCode());
        snUpperLevel.setUlOperation(request.getOperationCode());
        snUpperLevel.setBusinessUnit(request.getBusinessUnit());
        snUpperLevel.setInventoryItemNumber(request.getInventoryItemNumber());
        snUpperLevel.setUlRev(new BigDecimal("1.001"));
        snUpperLevel.setRStatus("A");
        snUpperLevel.setAttachmentGrp(0);
        snUpperLevel.setDeviceApproved("F");
        snUpperLevel.setIsConfigComplete("F");
        snUpperLevel.setUidConfirmed("F");
        snUpperLevel.setLineReplaceableUnit("F");
        snUpperLevel.setCustomerReportable("F");
        
        Long uiConfigMtsn = snUpperLevel.getUlConfigMtsn();
        
        snUpperLevel.setUlConfigMtsn(memosDAO.updateMemo("SN",  request.getUlComments(), request.getBusinessUnit(),  (uiConfigMtsn != null)? uiConfigMtsn : 0L ));
//        useTaceableBOM
//        usePickList;
//        loginId;
    }
    
    public List<SnUpperLevel> getSnUpperrLevelList(String workOrder, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_UPPER_LEVEL A\n");
        sql.append(" INNER JOIN\n");
        sql.append(" ( SELECT ULSN, MAX(UL_REV) UL_REV, BUSINESS_UNIT, WORK_ORDER \n");
        sql.append(" FROM SN_UPPER_LEVEL \n");
        sql.append(" GROUP BY ULSN, BUSINESS_UNIT, WORK_ORDER ) B\n");
        sql.append(" ON A.ULSN = B.ULSN\n");
        sql.append(" AND A.UL_REV = B.UL_REV\n");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n");
        sql.append(" AND A.WORK_ORDER = B.WORK_ORDER\n");
        sql.append(" WHERE A.WORK_ORDER = :workOrder\n");
        sql.append(" AND A.BUSINESS_UNIT IN ( :businessUnitList )");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnUpperLevel.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnitList", businessUnitList);
        return query.list();
    }

    public List<SnBomUpper> getSnBomUpperrList(String workOrder, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_BOM_UPPER A\n");
        sql.append(" INNER JOIN\n");
        sql.append(" ( SELECT ULSN, MAX(UL_REV) UL_REV, BUSINESS_UNIT, WORK_ORDER \n");
        sql.append(" FROM SN_BOM_UPPER \n");
        sql.append(" GROUP BY ULSN, BUSINESS_UNIT, WORK_ORDER ) B\n");
        sql.append(" ON A.ULSN = B.ULSN\n");
        sql.append(" AND A.UL_REV = B.UL_REV\n");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n");
        sql.append(" AND A.WORK_ORDER = B.WORK_ORDER\n");
        sql.append(" WHERE A.WORK_ORDER = :workOrder\n");
        sql.append(" AND A.BUSINESS_UNIT IN ( :businessUnitList )");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnBomUpper.class);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnitList", businessUnitList);
        return query.list();
    }

    public SnUpperLevelDTO getTraceableConfigurationByInventoryItemNumberWorkOrderANDLotCode(String workOrder, String inventoryItemNumber, String lotCode, String businessUnit, List<String> businessUnitList, String rStatus) throws Exception{
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());
        sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER = :workOrder ");
        sql.append(" AND SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
        sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_LOT_CODE) = UPPER(:lotCode)) ");
        if(isNullorEmpty(rStatus)) {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        } else {
            sql.append(" AND SN_UPPER_LEVEL.R_STATUS = :rStatus ");
        }
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("workOrder", workOrder);
        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("lotCode", lotCode);
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }

        List<Object[]> queryResponse = query.list();
        SnUpperLevelDTO response = null;
        if(queryResponse != null && !queryResponse.isEmpty()){
            response = new SnUpperLevelDTO(queryResponse.get(0));
        }

        return response;
    }

    public SnUpperLevelDTO getTraceableConfigurationByTraceability(TcGetLowerRequestDTO request, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(this.getSnUpperLevelQuery());



        if (isNullorEmpty(request.getSerialNumber())) {

            if (!isNullorEmpty(request.getWorkOrder())) {
                sql.append(" AND SN_UPPER_LEVEL.WORK_ORDER = :workOrder ");
            }
            if (!isNullorEmpty(request.getInventoryItemNumber())) {
                sql.append(" AND SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER = :inventoryItemNumber ");
            }

            if (!isNullorEmpty(request.getLotCode())) {
                sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_LOT_CODE) = UPPER(:lotCode)) ");
            }
            if (!isNullorEmpty(request.getDateCode())) {
                sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_DATE_CODE) = UPPER(:dateCode)) ");
            }
            if (!isNullorEmpty(request.getTraceCode())) {
                sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_TRACE_CODE) = UPPER(:traceCode)) ");
            }
            if (!isNullorEmpty(request.getHeatCode())) {
                sql.append(" AND (UPPER(SN_UPPER_LEVEL.UL_HEAT_CODE) = UPPER(:heatCode)) ");
            }
            if (!isNullorEmpty(request.getReceiverNumber())) {
                sql.append(" AND SN_UPPER_LEVEL.UL_RECEIVER_NUMBER = :receiverNumber ");
            }
        }
        if(!isNullorEmpty(request.getSerialNumber())) {
            sql.append(" AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = :ulSerialNumber ");
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            sql.append(" AND SN_UPPER_LEVEL.UL_PART_NUMBER = :ulPartNumber ");
        }

        sql.append(" AND SN_UPPER_LEVEL.R_STATUS = 'A' ");
        sql.append(" ORDER BY SN_UPPER_LEVEL.ULSN, SN_UPPER_LEVEL.UL_REV DESC \n");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());



        if (isNullorEmpty(request.getSerialNumber())) {

            if (!isNullorEmpty(request.getWorkOrder())) {
                query.setParameter("workOrder", request.getWorkOrder());
            }
            if (!isNullorEmpty(request.getInventoryItemNumber())) {
                query.setParameter("inventoryItemNumber", request.getInventoryItemNumber());
            }
            if (!isNullorEmpty(request.getLotCode())) {
                query.setParameter("lotCode", request.getLotCode());
            }
            if (!isNullorEmpty(request.getDateCode())) {
                query.setParameter("dateCode", request.getDateCode());
            }
            if (!isNullorEmpty(request.getTraceCode())) {
                query.setParameter("traceCode", request.getTraceCode());
            }
            if (!isNullorEmpty(request.getHeatCode())) {
                query.setParameter("heatCode", request.getHeatCode());
            }
            if(!isNullorEmpty(request.getReceiverNumber())) {
                query.setParameter("receiverNumber", request.getReceiverNumber());
            }
        }
        if(!isNullorEmpty(request.getSerialNumber())) {
            query.setParameter("ulSerialNumber", request.getSerialNumber());
        }
        if(!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("ulPartNumber", request.getPartNumber());
        }

        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> queryResponse = query.list();
        SnUpperLevelDTO response = null;
        if(queryResponse != null && !queryResponse.isEmpty()){
            long firstULSN = ((BigDecimal) queryResponse.get(0)[0]).longValue();
            long lastULSN = ((BigDecimal) queryResponse.get(queryResponse.size()-1)[0]).longValue();
            if(firstULSN == lastULSN) {
                response = new SnUpperLevelDTO(queryResponse.get(0));
            }
        }

        return response;
    }

    @Transactional
    public List<DuplicateInventoryForSingleUseItemNumberResultDTO> getDuplicateInventoryForLowerTCWarning(List<String> businessUnitList, String inventoryItemNumber, String partNumber) {
        StringBuilder sql = new StringBuilder(6144);

        sql.append("SELECT SN_UPPER_LEVEL.UL_PART_NUMBER, \n");
        sql.append("       SN_UPPER_LEVEL.UL_SERIAL_NUMBER, \n");
        sql.append("       SN_UPPER_LEVEL.WORK_ORDER, \n");
        sql.append("       SN_LOWER_LEVEL.LOT_CODE, \n");
        sql.append("       SN_LOWER_LEVEL_EXT.INVENTORY_ITEM_NUMBER \n");
        sql.append("FROM SN_LOWER_LEVEL \n");
        sql.append("LEFT JOIN SN_UPPER_LEVEL \n");
        sql.append("    ON SN_UPPER_LEVEL.ULSN = SN_LOWER_LEVEL.LL_ULSN \n");
        sql.append("    AND SN_UPPER_LEVEL.UL_REV = SN_LOWER_LEVEL.UL_REV \n");
        sql.append("    AND SN_UPPER_LEVEL.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN SN_LOWER_LEVEL_EXT \n");
        sql.append("    ON SN_LOWER_LEVEL_EXT.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK \n");
        sql.append("WHERE SN_LOWER_LEVEL_EXT.INVENTORY_ITEM_NUMBER = :inventoryItemNumber \n");
        sql.append("AND SN_LOWER_LEVEL.LL_PART_NUMBER = :partNumber \n");
        sql.append("AND SN_LOWER_LEVEL.BUSINESS_UNIT IN :businessUnitList \n");
        sql.append("AND SN_UPPER_LEVEL.R_STATUS = 'A' \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("inventoryItemNumber", inventoryItemNumber);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnitList", businessUnitList);

        List<Object[]> queryResponse = query.list();

        List<DuplicateInventoryForSingleUseItemNumberResultDTO> result = new ArrayList<>();

        for(Object item[]: queryResponse) {
            DuplicateInventoryForSingleUseItemNumberResultDTO addItem = new DuplicateInventoryForSingleUseItemNumberResultDTO();
            int index = 0;
            addItem.setUlPartNumber((String) item[index++]);
            addItem.setUlSerialNumber((String) item[index++]);
            addItem.setWorkOrder((String) item[index++]);
            addItem.setLotCode((String) item[index++]);
            addItem.setInventoryItemNumber((String) item[index++]);

            result.add(addItem);
        }

        return result;
    }

    public List<SnUpperLevel> getNonCompletedOrNonApprovedTraceableConfigurationList(List<GetUpperLevelTcRequestDTO> upperLevelTcRequestDTOList) {

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.* FROM SN_UPPER_LEVEL A\n");
        sql.append(" INNER JOIN\n");
        sql.append(" ( SELECT ULSN, MAX(UL_REV) UL_REV, BUSINESS_UNIT, WORK_ORDER \n");
        sql.append(" FROM SN_UPPER_LEVEL \n");
        sql.append(" GROUP BY ULSN, BUSINESS_UNIT, WORK_ORDER ) B\n");
        sql.append(" ON A.ULSN = B.ULSN\n");
        sql.append(" AND A.UL_REV = B.UL_REV\n");
        sql.append(" AND A.BUSINESS_UNIT = B.BUSINESS_UNIT\n");
        sql.append(" AND A.WORK_ORDER = B.WORK_ORDER\n");
        sql.append(" WHERE A.R_STATUS = 'A' \n");
        sql.append(" AND (A.IS_CONFIG_COMPLETE <> 'T' \n");
        sql.append("    OR A.DEVICE_APPROVED <> 'T') \n");

        if (!upperLevelTcRequestDTOList.isEmpty()) {
            sql.append("AND ");
            for (GetUpperLevelTcRequestDTO dto : upperLevelTcRequestDTOList) {
                sql.append ("(A.ULSN = " + dto.getUlsn() + " AND " + "A.BUSINESS_UNIT = " + "\'" + dto.getBusinessUnit() + "\'" + ") OR \n");
            }
            sql.append(" (1 = 2) \n");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), SnUpperLevel.class);
        return query.list();
    }

    public List<SnUpperLevel> getUpperLevelListForUpdateFromNc(List<String> serialNumList, String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "ulSerialNumber", serialNumList));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "isConfigComplete", "F"));
        List <SnUpperLevel> response = queryList(SnUpperLevel.class, conditions);
        return response;
    }

    public List<SnLowerLevel> getLowerLevelForUpdateTcFromNc(long ulsn, BigDecimal ulRev, String serialNumber, String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", ulRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "llSerialNumber", serialNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "llPartNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List <SnLowerLevel> response = queryList(SnLowerLevel.class, conditions);
        return response;
    }
}
