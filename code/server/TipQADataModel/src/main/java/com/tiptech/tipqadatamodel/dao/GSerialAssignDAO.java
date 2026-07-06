// LINT_TAG BE68E3898BA6F591E5AB9D3105B431BF4E7843517D1264E8FDA33CB33E09073B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSerialAssignAudit;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSerialAssignRequestDTO;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberAssignmentsQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberAssignmentsQueryResultObj;
import com.tiptech.tipqadatamodel.dto.TraceElemTransactionsQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.TraceElemTransactionsQueryResponseObj;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.ProjectAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GSerialAssignDAO")
@Transactional
public class GSerialAssignDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ProjectAccess projectAccess;
    
    final static Logger logger = LogManager.getLogger(GSerialAssignDAO.class);

    public AssignedSerialNumberForWorkOrderResponseDTO getActuallyAssignedSerialNumberForWO(List<String> buList, String bu,
                                                                                            String workOrder, Long minStepSn) {
        Session session = sessionFactory.getCurrentSession();
        return getActuallyAssignedSerialNumberForWO(session, buList, bu, workOrder, minStepSn);
    }

    public AssignedSerialNumberForWorkOrderResponseDTO getActuallyAssignedSerialNumberForWO(Session session, List<String> buList,
                                                                                            String bu, String workOrder, Long minStepSn) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        StringBuilder sql = new StringBuilder(3800);
        sql.append( " SELECT G_SERIAL_ASSIGN.SERIALNUM,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PART_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.BUSINESS_UNIT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.STORED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.RAW_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPERATOR,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPDATETIME,\n" );
        sql.append( "       G_SERIAL_ASSIGN.WORK_ORDER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONCATENATED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LABEL_PRINTED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PROJECT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT_LINE,\n" );
        sql.append( "       G_SERIAL_ASSIGN.ASSET_ID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUSTOMER_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LOCATE_CODE,\n" );
        sql.append( "       (SELECT CASE WHEN COUNT (*) = 0 THEN 'F' ELSE 'T' END\n" );
        sql.append( "          FROM SN_UPPER_LEVEL\n" );
        sql.append( "         WHERE     (UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER)\n" );
        sql.append( "               AND (UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM)\n" );
        sql.append( "               AND (BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT)\n" );
        sql.append( "               AND (R_STATUS = 'A'))\n" );
        sql.append( "           AS CONFIG_CREATED,\n" );
        sql.append( "       G_ITEM_MASTER.ITEM_TYPE,\n" );
        sql.append( "       G_ITEM_MASTER.PART_DESC,\n" );
        sql.append( "       G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK \n" );
        sql.append( "FROM G_SERIAL_ASSIGN  G_SERIAL_ASSIGN\n" );
        sql.append( "LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" );
        sql.append( "           ON     (G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" );
        sql.append( "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n" );
        if (!isNull(minStepSn)) {
            appendStepRelationJoin(sql);
        }
        sql.append( " WHERE G_SERIAL_ASSIGN.WORK_ORDER = :workOrder \n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.LAST_OPERATION <> ' UNASSIGN')\n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.LAST_OPERATION <> 'UNASSIGN')\n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit)\n" );
        if (!isNull(minStepSn)) {
            appendStepRelationFilter(sql);
        }
        sql.append( " ORDER BY SERIALNUM");

        logger.debug( sql.toString() );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", buList);
        query.setParameter("businessUnit", bu);
        query.setParameter("workOrder", workOrder);
        if (!isNull(minStepSn)) {
            query.setParameter("minStepSn", minStepSn);
        }
        List<Object[]> queryResult = query.list();
        List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList = new ArrayList<>();
        for(Object[] element: queryResult){
            AssignedSerialNumberForWorkOrderDTO record = new AssignedSerialNumberForWorkOrderDTO(element, true);
            assignedSerialNumberList.add(record);
        }

        response.setAssignedSerialNumberList(assignedSerialNumberList);
        return response;
    }

    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(List<String> buList, String bu, String workOrder, boolean isFromInterface) {
        Session session = sessionFactory.getCurrentSession();
        return getAssignedSerialNumberForWO(buList, bu, workOrder, session, isFromInterface);
    }
    
    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(List<String> businessUnitList, String businessUnit, String workOrder, Session session, boolean isFromInterface) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        StringBuilder sql = new StringBuilder(3800);
        sql.append( " SELECT G_SERIAL_ASSIGN.SERIALNUM,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PART_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.BUSINESS_UNIT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.STORED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.RAW_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPERATOR,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPDATETIME,\n" );
        sql.append( "       G_SERIAL_ASSIGN.WORK_ORDER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONCATENATED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LABEL_PRINTED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PROJECT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT_LINE,\n" );
        sql.append( "       G_SERIAL_ASSIGN.ASSET_ID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUSTOMER_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LOCATE_CODE,\n" );
        sql.append( "       (SELECT CASE WHEN COUNT (*) = 0 THEN 'F' ELSE 'T' END\n" );
        sql.append( "          FROM SN_UPPER_LEVEL\n" );
        sql.append( "         WHERE     (UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER)\n" );
        sql.append( "               AND (UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM)\n" );
        sql.append( "               AND (BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT)\n" );
        sql.append( "               AND (R_STATUS = 'A'))\n" );
        sql.append( "           AS CONFIG_CREATED,\n" );
        sql.append( "       G_ITEM_MASTER.ITEM_TYPE,\n" );
        sql.append( "       G_ITEM_MASTER.PART_DESC\n" );
        sql.append( "FROM G_SERIAL_ASSIGN  G_SERIAL_ASSIGN\n" );
        sql.append( "LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" );
        sql.append( "           ON     (G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" );
        sql.append( "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n" );
        sql.append( " WHERE G_SERIAL_ASSIGN.WORK_ORDER = :workOrder \n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.LAST_OPERATION <> ' UNASSIGN')\n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.LAST_OPERATION <> 'UNASSIGN')\n" );
        sql.append( "   AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit)\n" );
        if (isFromInterface) {
            sql.append("   AND (G_SERIAL_ASSIGN.SERIALNUM NOT IN\n");
            sql.append("                (SELECT SERIALNUM\n");
            sql.append("                 FROM STG_SERIAL_ASSIGN\n");
            sql.append("                 WHERE (OPERATION LIKE '%UNASSIGN') AND (BUSINESS_UNIT = :businessUnit)))\n");
            sql.append(" UNION\n");
            sql.append(" SELECT STG_SERIAL_ASSIGN.SERIALNUM,\n");
            sql.append("       STG_SERIAL_ASSIGN.PART_NUMBER,\n");
            sql.append("       STG_SERIAL_ASSIGN.BUSINESS_UNIT,\n");
            sql.append("       STG_SERIAL_ASSIGN.STORED_UID,\n");
            sql.append("       STG_SERIAL_ASSIGN.RAW_UID,\n");
            sql.append("       STG_SERIAL_ASSIGN.OPERATOR,\n");
            sql.append("       STG_SERIAL_ASSIGN.OPDATETIME,\n");
            sql.append("       STG_SERIAL_ASSIGN.WORK_ORDER,\n");
            sql.append("       STG_SERIAL_ASSIGN.CONCATENATED_UID,\n");
            sql.append("       STG_SERIAL_ASSIGN.LABEL_PRINTED,\n");
            sql.append("       STG_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,\n");
            sql.append("       STG_SERIAL_ASSIGN.PROJECT,\n");
            sql.append("       STG_SERIAL_ASSIGN.CONTRACT,\n");
            sql.append("       STG_SERIAL_ASSIGN.CONTRACT_LINE,\n");
            sql.append("       STG_SERIAL_ASSIGN.ASSET_ID,\n");
            sql.append("       STG_SERIAL_ASSIGN.CUSTOMER_NUMBER,\n");
            sql.append("       STG_SERIAL_ASSIGN.LOCATE_CODE,\n ");
            sql.append("       (SELECT CASE WHEN COUNT (*) = 0 THEN 'F'\n");
            sql.append("             ELSE 'T'\n");
            sql.append("             END\n");
            sql.append("          FROM SN_UPPER_LEVEL\n");
            sql.append("         WHERE     (UL_PART_NUMBER = STG_SERIAL_ASSIGN.PART_NUMBER)\n");
            sql.append("               AND (UL_SERIAL_NUMBER = STG_SERIAL_ASSIGN.SERIALNUM)\n");
            sql.append("               AND (BUSINESS_UNIT = STG_SERIAL_ASSIGN.BUSINESS_UNIT)\n");
            sql.append("               AND (R_STATUS = 'A')) AS CONFIG_CREATED,\n");
            sql.append("       G_ITEM_MASTER.ITEM_TYPE,\n");
            sql.append("       G_ITEM_MASTER.PART_DESC\n");
            sql.append("FROM STG_SERIAL_ASSIGN  STG_SERIAL_ASSIGN\n");
            sql.append("LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER \n");
            sql.append("           ON     (STG_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
            sql.append("              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n");
            sql.append("WHERE (STG_SERIAL_ASSIGN.WORK_ORDER = :workOrder )\n");
            sql.append("  AND (STG_SERIAL_ASSIGN.OPERATION <> 'UNASSIGN')\n");
            sql.append("  AND (STG_SERIAL_ASSIGN.OPERATION <> ' UNASSIGN')\n");
            sql.append("  AND (STG_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit)\n");
            sql.append("  AND (   (STG_SERIAL_ASSIGN.SERIALNUM IS NOT NULL)\n");
            sql.append("       OR (STG_SERIAL_ASSIGN.SERIALNUM <> ''))\n");
        }
        sql.append( " ORDER BY SERIALNUM");

        logger.debug( sql.toString() );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        List<Object[]> queryResult = query.list();
        List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList = new ArrayList<>();
        for(Object[] element: queryResult){
            AssignedSerialNumberForWorkOrderDTO record = new AssignedSerialNumberForWorkOrderDTO(element, false);
            assignedSerialNumberList.add(record);
        }

        response.setAssignedSerialNumberList(assignedSerialNumberList);
        return response;
    }

    public List<GSerialAssign> getGSerialAssignRecords(String workOrder, String busUnit){
        return getGSerialAssignRecords(sessionFactory.getCurrentSession(), workOrder, busUnit);
    }

    public List<GSerialAssign> getGSerialAssignRecords(Session session, String workOrder, String busUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSerialAssign> criteria = builder.createQuery(GSerialAssign.class);
        Root<GSerialAssign> root = criteria.from(GSerialAssign.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GSerialAssign> records = session.createQuery(criteria).getResultList();

        gSerialAssignSort(records);

        return records;
    }
    
    public List<GSerialAssign> getGSerialAssignRecordsForWos(List<String> workOrder, String busUnit){
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSerialAssign> criteria = builder.createQuery(GSerialAssign.class);
        Root<GSerialAssign> root = criteria.from(GSerialAssign.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        //predicates.add(builder.equal(root.get("workOrder"), workOrder));
        predicates.add(builder.in(root.get("workOrder")).value(workOrder));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GSerialAssign> records = session.createQuery(criteria).getResultList();

        gSerialAssignSort(records);
        
        return records;
    }

    public List<GSerialAssign> getGSerialAssignRecords(String workOrder, String businessUnit, List<String> serialNums) {
        Session session = sessionFactory.getCurrentSession();
        return getGSerialAssignRecords(session, workOrder, businessUnit, serialNums);
    }
    
    public List<GSerialAssign> getGSerialAssignRecords(Session session, String workOrder, String businessUnit, List<String> serialNums){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        if(serialNums != null && !serialNums.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNums));
        }
        List<GSerialAssign> records = queryList(GSerialAssign.class, conditions, session);
        gSerialAssignSort(records);
        
        return records;
    }

    public List<String> getGSerialUnassigned(String workOrder, String businessUnit, String operation, Long stepOrder,
                                             Long subStepOrder, String controlMfg){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SERIALNUM " +
                    " FROM G_SERIAL_ASSIGN ");
        sql.append(" WHERE     (WORK_ORDER = :workOrder) " +
                    " AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) " +
                    " AND SERIALNUM NOT IN " +
                    " (SELECT SERIALNUM " +
                    " FROM SN_TRANS_HIST " +
                    " WHERE      (SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit) ");
        if(!isNullorEmpty(operation)) {
            sql.append(" AND (SN_TRANS_HIST.OPERATION = :operation) ");
        }
        if(!isNull(stepOrder)) {
            sql.append(" AND (SN_TRANS_HIST.STEP_ORDER = :stepOrder) ");
        }
        if(!isNull(subStepOrder)) {
            sql.append(" AND (SN_TRANS_HIST.STEP_ORDER_SUB = :subStepOrder) ");
        }
        if(!isNullorEmpty(workOrder)) {
            sql.append(" AND (SN_TRANS_HIST.WORK_ORDER = :workOrder) ");
        }
        if(!isNullorEmpty(controlMfg)) {
            sql.append(" AND (SN_TRANS_HIST.OP_CONTROL_MANUFACTURING = :controlMfg) ");
        }
        sql.append("AND SN_TRANS_HIST.SERIALNUM IS NOT null");
        sql.append(" ) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(operation)) {
            query.setParameter("operation", operation);
        }
        if(!isNull(stepOrder)) {
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(subStepOrder)) {
            query.setParameter("subStepOrder", subStepOrder);
        }
        // Bug 2722304: the WHERE clause above always references :workOrder (G_SERIAL_ASSIGN.WORK_ORDER,
        // line ~311), so it must always be bound. Binding it only when non-empty caused
        // QueryParameterException ("No argument for named parameter ':workOrder'") when workOrder
        // arrived empty/null.
        query.setParameter("workOrder", workOrder);
        if(!isNullorEmpty(controlMfg)) {
            query.setParameter("controlMfg", controlMfg);
        }
        query.setParameter("businessUnit", businessUnit);
        List<String> queryResult = query.list();
        Collections.sort(queryResult);
        return queryResult;
    }

    public List<GSerialAssign> getSerialAssignList(FindFormSerialAssignRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if(!isNullorEmpty(req.getInternalSn())){
            if(req.getInternalSn().contains("%") || req.getInternalSn().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "serialnum", req.getInternalSn()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", req.getInternalSn()));
            }
        }
        if(!isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "partNumber", req.getPartNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
            }
        }
        if(!isNullorEmpty(req.getWorkOrder())){
            if(req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "workOrder", req.getWorkOrder()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", req.getWorkOrder()));
            }
        }
        if(!isNullorEmpty(req.getOperator())){
            if(req.getOperator().contains("%") || req.getOperator().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "operator", req.getOperator()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "operator", req.getOperator()));
            }
        }
        if(req.getDateOfOperation() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "opdatetime", req.getDateOfOperation()));
        }
        if(!isNullorEmpty(req.getLastOperation())){
            if(req.getLastOperation().contains("%") || req.getLastOperation().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "lastOperation", req.getLastOperation()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "lastOperation", req.getLastOperation()));
            }
        }
        if(!isNullorEmpty(req.getCustomerSerialNumber())){
            if(req.getCustomerSerialNumber().contains("%") || req.getCustomerSerialNumber().contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE, "custSerialNumber", req.getCustomerSerialNumber()));
            }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "custSerialNumber", req.getCustomerSerialNumber()));
            }
        }
        if(req.getAssetNumber() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "assetNumber", req.getAssetNumber()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GSerialAssign> records =  queryList(GSerialAssign.class, conditions, session);
        gSerialAssignSort(records);
        return records;
    }

    public List<SnTransHist> getMultSnOperationTransHist(List<String> serialNums, String workOrder, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", workOrder));
        conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNums));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<SnTransHist> transHistory = queryList(SnTransHist.class, conditions, session);

        return transHistory;
    }
    
    public List<String> checkForDuplicateSerials(List<String> serialNums, String snUniqueOrSnPn, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        
        return checkForDuplicateSerials(session, serialNums, snUniqueOrSnPn, partNumber, businessUnit);
    }

    public List<String> checkForDuplicateSerials(Session session, List<String> serialNums, String snUniqueOrSnPn, String partNumber, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        boolean includePart = (!isNullorEmpty(snUniqueOrSnPn) && "P".equals(snUniqueOrSnPn));
        List<String> serialsWithQuote = new ArrayList<>();
        for (String serial : serialNums) {
            serialsWithQuote.add(StringHelper.stringToSQLString(serial));
        }
        sql.append("SELECT SERIALNUM \n");
        sql.append("FROM G_SERIAL_ASSIGN \n");

        sql.append("WHERE 1 = 1 AND \n");

        sql.append(getInClause("SERIALNUM", serialsWithQuote));

        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        if (includePart) {
            sql.append(" AND PART_NUMBER = :partNumber ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if (includePart) {
            query.setParameter("partNumber", partNumber);
        }
        List<String> queryResult = query.list();
        return queryResult;
    }
    
    public boolean checkForDuplicateCustSerials(List<String> serialNums, String typeUnique, String partNumber, List<String> buList){
        Session session = sessionFactory.getCurrentSession();
        return checkForDuplicateCustSerials(session, serialNums, typeUnique, partNumber, buList);
    }
    
    public boolean checkForDuplicateCustSerials(Session session, List<String> serialNums, String typeUnique, String partNumber, List<String> buList){
        StringBuilder sql = new StringBuilder(2048);
        int ssize = serialNums.size();
        
        NativeQuery query = null;
        
        switch (typeUnique) {
            case "P": // part/serial number
                sql.append("SELECT CUST_SERIAL_NUMBER \n");
                sql.append("FROM G_SERIAL_ASSIGN \n");
                sql.append("WHERE G_SERIAL_ASSIGN.BUSINESS_UNIT IN ( :buList ) \n");
                sql.append("AND G_SERIAL_ASSIGN.PART_NUMBER = :partNum \n");
                if (ssize > 1000) {
                    sql.append("AND G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER = :serialNum ");
                } else {
                    sql.append("AND G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER IN ( :serialNum ) ");
                }
                
                logger.debug(sql.toString());
                query = session.createNativeQuery(sql.toString());
                query.setParameter("partNum", partNumber);
                break;
            case "F":
                sql.append("SELECT CUST_SERIAL_NUMBER \n");
                sql.append("FROM G_SERIAL_ASSIGN \n");
                sql.append("INNER JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER \n");
                sql.append("  AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
                sql.append("WHERE G_SERIAL_ASSIGN.BUSINESS_UNIT IN ( :buList ) \n");
                sql.append("AND G_ITEM_MASTER.PART_FAMILY = :partFam \n");
                if (ssize > 1000) {
                    sql.append("AND G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER = :serialNum ");
                } else {
                    sql.append("AND G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER IN ( :serialNum ) ");
                }
                
                logger.debug(sql.toString());
                query = session.createNativeQuery(sql.toString());
                query.setParameter("partFam", partNumber);
                break;
            default:
                return false;
        }
        
        query.setParameterList("buList", buList);
        
        if(ssize > 1000) {
            for (String serialNum: serialNums) {
                query.setParameter("serialNum", serialNum);
                List<String> queryResult = query.list();
                if (queryResult.size() > 0) {
                    return true;
                }
            }
        } else {
            query.setParameterList("serialNum", serialNums);
            List<String> queryResult = query.list();
                if (queryResult.size() > 0) {
                    return true;
                }
        }
        
        return false;
    }

    public GSerialAssign getGSerialAssignRecord(String serialnum, String partNumber, String businessUnit, String snUniqueOrSnPn) {
        Session session = sessionFactory.getCurrentSession();
        return getGSerialAssignRecord(session, serialnum, partNumber, businessUnit, snUniqueOrSnPn);
    }

    public GSerialAssign getGSerialAssignRecord(Session session, String serialnum, String partNumber, String businessUnit, String snUniqueOrSnPn) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        boolean includePart = (!isNullorEmpty(snUniqueOrSnPn) && "P".equals(snUniqueOrSnPn));
        if(includePart) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        GSerialAssign records = querySingle(session, GSerialAssign.class, conditions);
        return records;
    }

    public GSerialAssign getGSerialAssignRecord(String serialnum, String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGSerialAssignRecord(session, serialnum, partNumber, businessUnit);
    }
    
    public GSerialAssign getGSerialAssignRecord(Session session, String serialnum, String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        GSerialAssign records = querySingle(session, GSerialAssign.class, conditions);
        return records;
    }

    public List<GSerialAssign> getGSerialAssignRecordsByPnAndSnList(List<String> serialNumberList, String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGSerialAssignRecordsByPnAndSnList(session, serialNumberList, partNumber, businessUnit);
    }
    
    public List<GSerialAssign> getGSerialAssignRecordsByPnAndSnList(Session session, List<String> serialNumberList, String partNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "serialnum", serialNumberList));
        return queryList(GSerialAssign.class, conditions, session);
    }
    
    public GSerialAssign getGSerialAssignRecordByPk(long GSerialAssignPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GSerialAssignPk", GSerialAssignPk));
        GSerialAssign record = querySingle(session, GSerialAssign.class, conditions);
        return record;
    }

    public List<GSerialAssign> getGSerialAssignRecordByPk(List<Long> GSerialAssignPks){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "GSerialAssignPk", GSerialAssignPks));
        List<GSerialAssign> record = queryList(GSerialAssign.class, conditions, session);
        return record;
    }
    
    public void updateGSerialAssign(GSerialAssign gSerialAssign) throws Exception  {  
        Session session = sessionFactory.getCurrentSession();
        updateGSerialAssign(session, gSerialAssign);
    }
    
    public void updateGSerialAssign(Session session, GSerialAssign gSerialAssign) throws Exception  {  
            GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
            BeanUtils.copyProperties(gSerialAssign, gSerialAssignAudit);
            session.saveOrUpdate(gSerialAssign);
            session.save(gSerialAssignAudit);
    }
    
    public void deleteGSerialAssign(GSerialAssign gSerialAssign) throws Exception  {  
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gSerialAssign);
            tx.commit();
            session.close();
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }
    
    public void addGSerialAssignAudit(GSerialAssignAudit gSerialAssignAudit) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.save(gSerialAssignAudit);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }
    
    private void gSerialAssignSort(List<GSerialAssign> records){
        Collections.sort(records, new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
                GSerialAssign o1Gsa = (GSerialAssign)o1;
                GSerialAssign o2Gsa = (GSerialAssign)o2;
                return (o1Gsa.getSerialnum().compareTo(o2Gsa.getSerialnum()));
            }
        });
    }
    
    
    public InternalCustSerialNumRelQueryResultListResponseDTO getInternalCustSerialNumRelQueryResult(List<String> buList, String businessUnit, String operator, String internalSerialNumber, String assignRevision, String partNumber, String endUsePartModelNumber, 
            String workOrder, String customerSerialNumber, String salesOrderNumber, Date dateOfOperationFrom, Date dateOfOperationTo, String assetIdentifier, String assetNumber, String project, String contract, Long contractLine, String customer, String lastOperation, String locationCode, String checkProjectAccess, String loginId, int limit) {
        InternalCustSerialNumRelQueryResultListResponseDTO response = new InternalCustSerialNumRelQueryResultListResponseDTO();
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT \n" +
                " G_SERIAL_ASSIGN.SERIALNUM,  G_SERIAL_ASSIGN.PART_NUMBER,  G_SERIAL_ASSIGN.WORK_ORDER,  G_SERIAL_ASSIGN.OPERATOR, \n" +
                "G_SERIAL_ASSIGN.OPDATETIME,  G_SERIAL_ASSIGN.ASSIGN_REVISION,  G_SERIAL_ASSIGN.LAST_OPERATION,  G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,  \n" +
                "G_SERIAL_ASSIGN.SALES_ORDER_NUM,  G_SERIAL_ASSIGN.BUSINESS_UNIT,  G_SERIAL_ASSIGN.REVISION,  G_SERIAL_ASSIGN.WHO_MODIFIED,  G_SERIAL_ASSIGN.DATE_MODIFIED,  \n" +
                "G_SERIAL_ASSIGN.STORED_UID,  G_SERIAL_ASSIGN.RAW_UID,  G_SERIAL_ASSIGN.CONCATENATED_UID,  G_SERIAL_ASSIGN.LABEL_PRINTED,  \n" +
                "G_SERIAL_ASSIGN.CONTRACT,  G_SERIAL_ASSIGN.CONTRACT_LINE,  G_SERIAL_ASSIGN.ASSET_ID,  G_SERIAL_ASSIGN.CUSTOMER_NUMBER, \n" +
                "G_SERIAL_ASSIGN.ASSET_NUMBER,  G_SERIAL_ASSIGN.LOCATE_CODE,  G_SERIAL_ASSIGN.CUST_SN_MTSN,  G_SERIAL_ASSIGN.CUST_SN_ATTACHMENT_GRP, \n" +
                "G_SERIAL_ASSIGN.IS_CUST_SN_ATTACHMENT_REVISED,  G_SERIAL_ASSIGN.IS_CUST_SN_TEXT_REVISED,  G_SERIAL_ASSIGN.PROJECT,  G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK,  \n" +
                "G_SERIAL_ASSIGN.FROM_HOST,  G_SERIAL_ASSIGN.HOST_MRP_TYPE,  G_SERIAL_ASSIGN.HOST_ORGANIZATION,  G_SERIAL_ASSIGN.HOST_LAST_IMPORT_DATE, \n" +
                    "       G_ITEM_MASTER.MODEL_NUMBER,\n" +
                    "       G_ITEM_MASTER.PROPRIETARY,\n" );
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                    sql.append("       AC_IDS1.FIRSTNAME || '  ' || AC_IDS1.LASTNAME AS OPERATOR_FULLNAME \n" );
        }
        else{
                    sql.append("       CONCAT(AC_IDS1.FIRSTNAME, '  ', AC_IDS1.LASTNAME) AS OPERATOR_FULLNAME \n" );
        }
                    sql.append("  FROM G_SERIAL_ASSIGN  G_SERIAL_ASSIGN\n" +
                    "       LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS\n" +
                    "           ON     (G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER)\n" +
                    "              AND (G_SERIAL_ASSIGN.BUSINESS_UNIT =\n" +
                    "                       G_WORK_ORDERS.BUSINESS_UNIT)\n" +
                    "       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" +
                    "           ON     (G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" +
                    "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList))\n" +
                    "       LEFT JOIN AC_IDS AC_IDS1\n" +
                    "           ON (G_SERIAL_ASSIGN.OPERATOR = AC_IDS1.LOGINID)\n" +
//                    "       LEFT JOIN SN_TRANS_CURR SN_TRANS_CURR\n" +
//                    "           ON     (G_SERIAL_ASSIGN.SERIALNUM = SN_TRANS_CURR.SERIALNUM)\n" +
//                    "              AND (G_SERIAL_ASSIGN.PART_NUMBER = SN_TRANS_CURR.PART_NUMBER)\n" +
//                    "              AND (G_SERIAL_ASSIGN.BUSINESS_UNIT =\n" +
//                    "                       SN_TRANS_CURR.BUSINESS_UNIT)\n" +
                    " WHERE     1 = 1 \n" );

        if(!isNullorEmpty(internalSerialNumber)){
            if(internalSerialNumber.contains("%") || internalSerialNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.SERIALNUM like :internalSerialNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.SERIALNUM = :internalSerialNumber) \n");
            }
        }
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.PART_NUMBER = :partNumber) \n");
            }
        }
        if(!isNullorEmpty(operator)){
            if(operator.contains("%") || operator.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.OPERATOR like :operator) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.OPERATOR = :operator) \n");
            }
        }
        if(!isNullorEmpty(customerSerialNumber)){
            if(customerSerialNumber.contains("%") || customerSerialNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER like :customerSerialNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER = :customerSerialNumber) \n");
            }
        }
        if(!isNullorEmpty(salesOrderNumber)){
            if(salesOrderNumber.contains("%") || salesOrderNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.SALES_ORDER_NUM like :salesOrderNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.SALES_ORDER_NUM = :salesOrderNumber) \n");
            }
        }
        if(!isNullorEmpty(assignRevision)){
            if(assignRevision.contains("%") || assignRevision.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.ASSIGN_REVISION like :assignRevision) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.ASSIGN_REVISION = :assignRevision) \n");
            }
        }
        if(!isNullorEmpty(assetIdentifier)){
            if(assetIdentifier.contains("%") || assetIdentifier.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_ID like :assetIdentifier) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_ID = :assetIdentifier) \n");
            }
        }
        if(!isNullorEmpty(assetNumber)){
            sql.append(" AND (G_SERIAL_ASSIGN.ASSET_NUMBER = :assetNumber) \n");
        }
        if(!isNullorEmpty(contract)){
            if(contract.contains("%") || contract.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT like :contract) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT = :contract) \n");
            }
        }   
        if(contractLine != null && contractLine > 0){
            sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT_LINE = :contractLine) \n");
        }
        if(!isNullorEmpty(customer)){
            if(customer.contains("%") || customer.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CUSTOMER_NUMBER like :customer) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CUSTOMER_NUMBER = :customer) \n");
            }
        }  
        
        if(!isNullorEmpty(locationCode)){
            if(locationCode.contains("%") || locationCode.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.LOCATE_CODE like :locationCode) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.LOCATE_CODE = :locationCode) \n");
            }
        }
        
        if(!isNullorEmpty(lastOperation)){
            if(lastOperation.contains("%") || lastOperation.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.LAST_OPERATION  like :lastOperation) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.LAST_OPERATION  = :lastOperation) \n");
            }
        }
        
        if(!isNullorEmpty(endUsePartModelNumber)){
            if(endUsePartModelNumber.contains("%") || endUsePartModelNumber.contains("_")){
                sql.append(" AND (G_ITEM_MASTER.MODEL_NUMBER  like :endUsePartModelNumber) \n");
            }
            else{
                sql.append(" AND (G_ITEM_MASTER.MODEL_NUMBER  = :endUsePartModelNumber) \n");
            }
        }
        
        if(!isNullorEmpty(workOrder)){
            if(workOrder.contains("%") || workOrder.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.WORK_ORDER  like :workOrder) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.WORK_ORDER  = :workOrder) \n");
            }
        }
        
        if(!isNullorEmpty(project)){
            if(project.contains("%") || project.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.PROJECT  like :project) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.PROJECT  = :project) \n");
            }
        }
        
         if(!isNull(dateOfOperationFrom)){
            sql.append(" AND (G_SERIAL_ASSIGN.OPDATETIME >= :dateOfOperationFrom) \n");
        }
        if(!isNull(dateOfOperationTo)){
            sql.append(" AND (G_SERIAL_ASSIGN.OPDATETIME <= :dateOfOperationTo) \n");
        }
        if("T".equals(checkProjectAccess)){
            sql.append(projectAccess.createProjectSQL("G_SERIAL_ASSIGN.PROJECT", loginId, businessUnit, false));
        }

       
        sql.append(" AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if("T".equals(checkProjectAccess)){
            query.setParameter("loginId", loginId);
        }
        query.setParameterList("buList", buList);
        if(!isNullorEmpty(internalSerialNumber)){
            query.setParameter("internalSerialNumber", internalSerialNumber);
        }
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(operator)){
            query.setParameter("operator", operator);
        }
        if(!isNullorEmpty(customerSerialNumber)){
            query.setParameter("customerSerialNumber", customerSerialNumber);
        }
        if(!isNullorEmpty(salesOrderNumber)){
            query.setParameter("salesOrderNumber", salesOrderNumber);
        }
        if(!isNullorEmpty(assignRevision)){
            query.setParameter("assignRevision", assignRevision);
        }
        if(!isNullorEmpty(assetIdentifier)){
            query.setParameter("assetIdentifier", assetIdentifier);
        }
        if(!isNullorEmpty(assetNumber)){
            query.setParameter("assetNumber", Long.valueOf(assetNumber));
        }
        if(!isNullorEmpty(contract)){
            query.setParameter("contract", contract);
        }
        if(!isNull(contractLine) && contractLine > 0){
            query.setParameter("contractLine", contractLine);
        }
        if(!isNullorEmpty(customer)){
            query.setParameter("customer", customer);
        }
        if(!isNullorEmpty(locationCode)){
            query.setParameter("locationCode", locationCode);
        }
        if(!isNullorEmpty(lastOperation)){
            query.setParameter("lastOperation", lastOperation);
        }
        if(!isNullorEmpty(endUsePartModelNumber)){
            query.setParameter("endUsePartModelNumber", endUsePartModelNumber);
        }
        if(!isNull(dateOfOperationFrom)){
            query.setParameter("dateOfOperationFrom", dateOfOperationFrom);
        }
        if(!isNull(dateOfOperationTo)){
            query.setParameter("dateOfOperationTo", dateOfOperationTo);
        }
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(project)){
            query.setParameter("project", project);
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        
        List<Object[]> qlist = query.list();
        List<InternalCustSerialNumRelQueryResponseObj> recordList = new ArrayList();
        for(Object[] element: qlist){
            InternalCustSerialNumRelQueryResponseObj record =  new InternalCustSerialNumRelQueryResponseObj(element);
            recordList.add(record);
        }
        response.setInternalCustSnRelList(recordList);
        return response;
    }
    
    public List<GSerialAssignAudit> getGSerialAssignHistory(String serialnum,String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "serialnum", serialnum));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));
        List<GSerialAssignAudit> records = queryList(GSerialAssignAudit.class, conditions, orderConditions, session);
        return records;
    }
    
    private StringBuilder getSnTransHistFields(StringBuilder sql) {
        sql.append(" SN_TRANS_HIST.SERIALNUM, ");
        sql.append(" SN_TRANS_HIST.PART_NUMBER, ");
        sql.append(" SN_TRANS_HIST.OPERATION, ");
        sql.append(" SN_TRANS_HIST.OPDATETIME, ");
        sql.append(" SN_TRANS_HIST.OPERATOR, ");
        sql.append(" SN_TRANS_HIST.DEFECTNUM, ");
        sql.append(" SN_TRANS_HIST.COMPONENT, ");
        sql.append(" SN_TRANS_HIST.DESIGNATE, ");
        sql.append(" SN_TRANS_HIST.COMPVEND, ");
        sql.append(" SN_TRANS_HIST.TRANS_HIST_MTSN, ");
        sql.append(" SN_TRANS_HIST.OPERRESP, ");
        sql.append(" SN_TRANS_HIST.QUE_TIME_HRS, ");
        sql.append(" SN_TRANS_HIST.RETEST_INSP, ");
        sql.append(" SN_TRANS_HIST.DEFECT_QTY, ");
        sql.append(" SN_TRANS_HIST.NCSN, ");
        sql.append(" SN_TRANS_HIST.SNSN, ");
        sql.append(" SN_TRANS_HIST.FAILURE_SN, ");
        sql.append(" SN_TRANS_HIST.FAILURE_GROUPING, ");
        sql.append(" SN_TRANS_HIST.FAILURE_PARENT, ");
        sql.append(" SN_TRANS_HIST.ESS_SET_NUMBER, ");
        sql.append(" SN_TRANS_HIST.ESS_SET_POSITION, ");
        sql.append(" SN_TRANS_HIST.ESS_OCCURANCE_NUM, ");
        sql.append(" SN_TRANS_HIST.ESS_SESSION_SN, ");
        sql.append(" SN_TRANS_HIST.ESS_TESTDATE, ");
        sql.append(" SN_TRANS_HIST.DPM_COUNTED, ");
        sql.append(" SN_TRANS_HIST.ATTACHMENT_GRP, ");
        sql.append(" SN_TRANS_HIST.DEFECT_POPUP_SN, ");
        sql.append(" SN_TRANS_HIST.BUSINESS_UNIT, ");
        sql.append(" SN_TRANS_HIST.PART_REV, ");
        sql.append(" SN_TRANS_HIST.R_STATUS, ");
        sql.append(" SN_TRANS_HIST.WORK_ORDER, ");
        sql.append(" SN_TRANS_HIST.PREV_WORK_ORDER, ");
        sql.append(" SN_TRANS_HIST.NCNUMBER, ");
        sql.append(" SN_TRANS_HIST.NC_LETTER, ");
        sql.append(" SN_TRANS_HIST.LINE_QTY, ");
        sql.append(" SN_TRANS_HIST.WORK_CENTER, ");
        sql.append(" SN_TRANS_HIST.DATE_CODE, ");
        sql.append(" SN_TRANS_HIST.ACCEPTED, ");
        sql.append(" SN_TRANS_HIST.DATE_CODE_QUANTITY, ");
        sql.append(" SN_TRANS_HIST.LOT_CODE, ");
        sql.append(" SN_TRANS_HIST.REVISION, ");
        sql.append(" SN_TRANS_HIST.WHO_MODIFIED, ");
        sql.append(" SN_TRANS_HIST.DATE_MODIFIED, ");
        sql.append(" SN_TRANS_HIST.IS_TEXT_REVISED, ");
        sql.append(" SN_TRANS_HIST.IS_ATTACHMENT_REVISED, ");
        sql.append(" SN_TRANS_HIST.SN_POPUP_TYPE, ");
        sql.append(" SN_TRANS_HIST.CUSTOM_POP_REVISION, ");
        sql.append(" SN_TRANS_HIST.STORED_UID, ");
        sql.append(" SN_TRANS_HIST.RAW_UID, ");
        sql.append(" SN_TRANS_HIST.CONCATENATED_UID, ");
        sql.append(" SN_TRANS_HIST.STEP_ORDER, ");
        sql.append(" SN_TRANS_HIST.HEAT_CODE, ");
        sql.append(" SN_TRANS_HIST.SITE_CODE, ");
        sql.append(" SN_TRANS_HIST.FROM_HOST, ");
        sql.append(" SN_TRANS_HIST.HOST_MRP_TYPE, ");
        sql.append(" SN_TRANS_HIST.HOST_ORGANIZATION, ");
        sql.append(" SN_TRANS_HIST.HOST_LAST_IMPORT_DATE, ");
        sql.append(" SN_TRANS_HIST.TRACE_CODE, ");
        sql.append(" SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER, ");
        sql.append(" SN_TRANS_HIST.LOCATE_CODE, ");
        sql.append(" SN_TRANS_HIST.FACTORY_CODE, ");
        sql.append(" SN_TRANS_HIST.NEXT_OPERATION, ");
        sql.append(" SN_TRANS_HIST.INSPECT_PART_REVISION, ");
        sql.append(" SN_TRANS_HIST.STEP_ORDER_SUB, ");
        sql.append(" SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER_SUB, ");
        sql.append(" SN_TRANS_HIST.REWORK_STEP, ");
        sql.append(" SN_TRANS_HIST.UID_CONFIRMED, ");
        sql.append(" SN_TRANS_HIST.DATE_UID_CONFIRMED, ");
        sql.append(" SN_TRANS_HIST.WHO_UID_CONFIRMED, ");
        sql.append(" SN_TRANS_HIST.OP_CONTROL_INSPECTION, ");
        sql.append(" SN_TRANS_HIST.OP_CONTROL_MANUFACTURING, ");
        sql.append(" SN_TRANS_HIST.OP_CONTROL_OSP, ");
        sql.append(" SN_TRANS_HIST.SN_TRANS_HIST_PK, ");
        sql.append(" SN_TRANS_HIST.OPCODE_REVISION, ");
        sql.append(" SN_TRANS_HIST.OVERRIDE_BY, ");
        sql.append(" SN_TRANS_HIST.OVERRIDE_MTSN, ");
        sql.append(" SN_TRANS_HIST.OVERRIDE_ATTACHMENT_GRP, ");
        sql.append(" SN_TRANS_HIST.WORK_SHIFT ");
        
        return sql;
    }
    
    public TraceElemTransactionsQueryResponseDTO getTraceElemTransactionsQueryResult(String businessUnit, List<String> businessUnitList, String serialnum, String dateCode, String lotCode, String heatCode, String traceCode, String partNumber, String operator, String operation, Long stepOrder, Long subStepOrder,
                                    String opControlInsp, String opControlManuf, String opControlOsp, String nextOperationCode, Long nextOpStepOrder, Long nextOpSubStepOrder, Long snsn, Date opDatetimeFrom, Date opDatetimeTo, Long defectQty, String designate, String component, String supplier, String siteCode,
                                    String workOrder, String prevWorkOrder, String partRev, String inspectPartRev, String workCenter, String factoryCode, String locateCode, String priority, String workOrderStatus, String project, String routeTempUsed, Long routeTempRev, String planner, Date dateReleasedFrom, Date dateReleasedTo,
                                    Date schedCompDateFrom, Date schedCompDateTo, String rStatus, String toolNumber, String ncNumber, String operatorResp, Long queueHours, String loginId, String checkProjectAccess, String workShift, String engineering, String manufacturing, String phantom, String groupNumber, String nextWorkCenter ){
        
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder( 2048 );
        List<String> itemTypes = new ArrayList<>();
        if(isNullorEmpty(engineering) || "T".equals(engineering)){
            itemTypes.add("E");
        }
        if(isNullorEmpty(manufacturing) || "T".equals(manufacturing)){
            itemTypes.add("M");
        }
        if(isNullorEmpty(phantom) || "T".equals(phantom)){
            itemTypes.add("P");
        }
        sql.append("SELECT DISTINCT \n");
        getSnTransHistFields(sql);
        sql.append(",\n");
        sql.append( "         G_WORK_ORDERS.PROJECT,\n" +
                    "         G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED,\n" +
                    "         G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED,\n" +
                    "         G_WORK_ORDERS.PLANNER,\n" +
                    "         G_WORK_ORDERS.JOBDATE,\n" +
                    "         G_WORK_ORDERS.SCH_COMPLETE_DATE,\n" +
                    "         G_WORK_ORDERS.WORK_ORDER_STATUS,\n" +
                    "         G_ITEM_MASTER.ITEM_TYPE,\n" +
                    "         (SELECT NCNUMBER\n" +
                    "            FROM NONCONFORM\n" +
                    "           WHERE     SN_TRANS_HIST.NCSN = NONCONFORM.NCSN\n" +
                    "                 AND (NONCONFORM.BUSINESS_UNIT IN (:businessUnitList)))\n" +
                    "             AS GEN_NCNUMBER,\n" +
                    "         (SELECT PRIORITY\n" +
                    "            FROM SFE_PRIORITY\n" +
                    "           WHERE     SN_TRANS_HIST.WORK_ORDER = SFE_PRIORITY.WORK_ORDER\n" +
                    "                 AND (SFE_PRIORITY.BUSINESS_UNIT IN (:businessUnitList)))\n" +
                    "             AS PRIORITY, \n" +
                    "       SFE_WORK_ORDER_GROUPS.GROUP_NUMBER,\n" +
                    "       WOS.STEP_SN, \n"+
                    "       SN_TRANS_HIST.NEXT_WORK_CENTER \n" +
                    "       FROM SN_TRANS_HIST SN_TRANS_HIST\n");

        if(!isNullorEmpty(toolNumber)){
            sql.append("  LEFT JOIN SN_TRANS_HIST_TOOLS SN_TRANS_HIST_TOOLS\n" +
                        "             ON     (SN_TRANS_HIST.SNSN = SN_TRANS_HIST_TOOLS.SNSN)\n" +
                        "                AND (SN_TRANS_HIST.BUSINESS_UNIT =\n" +
                        "                         SN_TRANS_HIST_TOOLS.BUSINESS_UNIT) \n");
        }
        sql.append(" LEFT JOIN G_WORK_ORDERS G_WORK_ORDERS\n" +
                    "             ON     (SN_TRANS_HIST.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER)\n" +
                    "                AND (G_WORK_ORDERS.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" +
                    "            ON SN_TRANS_HIST.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER\n" +
                "                   AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n");
        sql.append("    LEFT JOIN G_WORK_ORDER_OPERATION_STEPS WOS "+getNolockString()
                + "          ON SN_TRANS_HIST.WORK_ORDER = WOS.WORK_ORDER\n"
                + "          AND SN_TRANS_HIST.OPERATION = WOS.OPERATION_CODE\n"
                + "          AND SN_TRANS_HIST.STEP_ORDER = WOS.STEP_ORDER\n"
                + "          AND SN_TRANS_HIST.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB\n"
                + "          LEFT JOIN SFE_WORK_ORDER_GROUPS\n"
                + "          ON  (SFE_WORK_ORDER_GROUPS.SNSN = (\n"
                + "                  SELECT MIN(STEP_SN)\n"
                + "                  FROM G_WORK_ORDER_OPERATION_STEPS WOS_B "+getNolockString()
                + "                  WHERE WOS.WORK_ORDER = WOS_B.WORK_ORDER\n"
                + "                  AND WOS.OPERATION_CODE = WOS_B.OPERATION_CODE\n"
                + "                  AND WOS.STEP_ORDER = WOS_B.STEP_ORDER\n"
                + "                  AND WOS.STEP_ORDER_SUB = WOS_B.STEP_ORDER_SUB\n"
                + "                   AND WOS.BUSINESS_UNIT = WOS_B.BUSINESS_UNIT\n"
                + "                  ))\n"
                + "          AND(SN_TRANS_HIST.BATCH_NUMBER = SFE_WORK_ORDER_GROUPS.BATCH_NUMBER)\n"
                + "          AND(SN_TRANS_HIST.BUSINESS_UNIT = SFE_WORK_ORDER_GROUPS.BUSINESS_UNIT)\n");
        sql.append(" WHERE  1 = 1 \n");
        if(!isNullorEmpty(serialnum)){
            if(serialnum.contains("%") || serialnum.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.SERIALNUM like :serialnum) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.SERIALNUM = :serialnum) \n");
            }
        }
        if(!isNullorEmpty(dateCode)){
            if(dateCode.contains("%") || dateCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.DATE_CODE like :dateCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.DATE_CODE = :dateCode) \n");
            }
        }
        if(!isNullorEmpty(lotCode)){
            if(lotCode.contains("%") || lotCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.LOT_CODE like :lotCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.LOT_CODE = :lotCode) \n");
            }
        }
        if(!isNullorEmpty(heatCode)){
            if(heatCode.contains("%") || heatCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.HEAT_CODE like :heatCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.HEAT_CODE = :heatCode) \n");
            }
        }
        if(!isNullorEmpty(traceCode)){
            if(traceCode.contains("%") || traceCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.TRACE_CODE like :traceCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.TRACE_CODE = :traceCode) \n");
            }
        }
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.PART_NUMBER = :partNumber) \n");
            }
        }
        if(!isNullorEmpty(operator)){
            if(operator.contains("%") || operator.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.OPERATOR like :operator) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.OPERATOR = :operator) \n");
            }
        }
        if(!isNullorEmpty(operation)){
            if(operation.contains("%") || workOrder.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.OPERATION like :operation) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.OPERATION = :operation) \n");
            }
        }   
        if(stepOrder != null && stepOrder > 0){
            sql.append(" AND (SN_TRANS_HIST.STEP_ORDER = :stepOrder) \n");
        }
        if(subStepOrder != null && subStepOrder > 0){
            sql.append(" AND (SN_TRANS_HIST.STEP_ORDER_SUB = :subStepOrder) \n");
        }
        if(!isNullorEmpty(opControlInsp)){
            sql.append(" AND (SN_TRANS_HIST.OP_CONTROL_INSPECTION = :opControlInsp) \n");
        }
        if(!isNullorEmpty(opControlManuf)){
            sql.append(" AND (SN_TRANS_HIST.OP_CONTROL_MANUFACTURING = :opControlManuf) \n");
        }
        if(!isNullorEmpty(opControlOsp)){
            sql.append(" AND (SN_TRANS_HIST.OP_CONTROL_OSP = :opControlOsp) \n");
        }
        if(!itemTypes.isEmpty()) {
            sql.append(" AND (G_ITEM_MASTER.ITEM_TYPE IN :itemTypes) \n");
        }
        if(!isNullorEmpty(nextOperationCode)){
            sql.append(" AND (SN_TRANS_HIST.NEXT_OPERATION = :nextOperationCode) \n");
        }
        if(nextOpStepOrder != null && nextOpStepOrder > 0){
            sql.append(" AND (SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER = :nextOpStepOrder) \n");
        }
        if(nextOpSubStepOrder != null && nextOpSubStepOrder > 0){
            sql.append(" AND (SN_TRANS_HIST.NEXT_OPERATION_STEP_ORDER_SUB = :nextOpSubStepOrder) \n");
        }
        if(snsn != null && snsn > 0){
            sql.append(" AND (SN_TRANS_HIST.SNSN = :snsn) \n");
        }
        if(defectQty != null && defectQty > 0){
            sql.append(" AND (SN_TRANS_HIST.DEFECT_QTY = :defectQty) \n");
        }
        if(!isNullorEmpty(designate)){
            if(designate.contains("%") || designate.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.DESIGNATE like :designate) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.DESIGNATE = :designate) \n");
            }
        }
        if(!isNullorEmpty(component)){
            if(component.contains("%") || component.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.COMPONENT like :component) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.COMPONENT = :component) \n");
            }
        }
         if(!isNullorEmpty(operatorResp)){
            if(operatorResp.contains("%") || operatorResp.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.OPERRESP like :operatorResp) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.OPERRESP = :operatorResp) \n");
            }
        }
        if(!isNullorEmpty(supplier)){
            if(supplier.contains("%") || supplier.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.COMPVEND like :supplier) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.COMPVEND = :supplier) \n");
            }
        }
        if(!isNullorEmpty(siteCode)){
            if(siteCode.contains("%") || siteCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.SITE_CODE like :siteCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.SITE_CODE = :siteCode) \n");
            }
        }
        if(!isNullorEmpty(workOrder)){
            if(workOrder.contains("%") || workOrder.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.WORK_ORDER like :workOrder) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.WORK_ORDER = :workOrder) \n");
            }
        }
        if(!isNullorEmpty(prevWorkOrder)){
            if(prevWorkOrder.contains("%") || prevWorkOrder.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.PREV_WORK_ORDER like :prevWorkOrder) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.PREV_WORK_ORDER = :prevWorkOrder) \n");
            }
        }
        if(!isNullorEmpty(partRev)){
            if(partRev.contains("%") || partRev.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.PART_REV like :partRev) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.PART_REV = :partRev) \n");
            }
        }
        if(!isNullorEmpty(inspectPartRev)){
            if(inspectPartRev.contains("%") || inspectPartRev.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.INSPECT_PART_REVISION like :inspectPartRev) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.INSPECT_PART_REVISION = :inspectPartRev) \n");
            }
        }
        if(!isNullorEmpty(workCenter)){
            if(workCenter.contains("%") || workCenter.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.WORK_CENTER like :workCenter) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.WORK_CENTER = :workCenter) \n");
            }
        }
        if(!isNullorEmpty(factoryCode)){
            if(factoryCode.contains("%") || factoryCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.FACTORY_CODE like :factoryCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.FACTORY_CODE = :factoryCode) \n");
            }
        }
        if(!isNullorEmpty(locateCode)){
            if(locateCode.contains("%") || locateCode.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.LOCATE_CODE like :locateCode) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.LOCATE_CODE = :locateCode) \n");
            }
        }
        if(!isNullorEmpty(priority)){
            sql.append(" AND (G_WORK_ORDERS.WORK_ORDER IN\n" +
                        "                  (SELECT WORK_ORDER\n" +
                        "                     FROM SFE_PRIORITY\n" +
                        "                    WHERE     (SFE_PRIORITY.PRIORITY = :priority)\n" +
                        "                          AND (SFE_PRIORITY.BUSINESS_UNIT = 'ORA'))) \n");
        }
        if(!isNullorEmpty(workOrderStatus)){
            sql.append(" AND (G_WORK_ORDERS.WORK_ORDER_STATUS = :workOrderStatus) \n");
        }
        if(!isNullorEmpty(project)){
            if(project.contains("%") || project.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.PROJECT like :project) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.PROJECT = :project) \n");
            }
        }
        if(!isNullorEmpty(routeTempUsed)){
            if(routeTempUsed.contains("%") || routeTempUsed.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED like :routeTempUsed) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_CODE_USED = :routeTempUsed) \n");
            }
        }
        if(!isNull(routeTempRev) && routeTempRev > 0){
           sql.append(" AND (G_WORK_ORDERS.TEMPLATE_ROUTE_REV_USED = :routeTempRev) \n");
        }
        if(!isNullorEmpty(planner)){
            if(planner.contains("%") || planner.contains("_")){
                sql.append(" AND (G_WORK_ORDERS.PLANNER like :planner) \n");
            }
            else{
                sql.append(" AND (G_WORK_ORDERS.PLANNER = :planner) \n");
            }
        }
        if(!isNull(opDatetimeFrom)){
            sql.append(" AND (SN_TRANS_HIST.OPDATETIME >= :opDatetimeFrom) \n");
        }
        if(!isNull(opDatetimeTo)){
            sql.append(" AND (SN_TRANS_HIST.OPDATETIME <= :opDatetimeTo) \n");
        }
        if(!isNull(dateReleasedFrom)){
            sql.append(" AND (G_WORK_ORDERS.JOBDATE >= :dateReleasedFrom) \n");
        }
        if(!isNull(dateReleasedTo)){
            sql.append(" AND (G_WORK_ORDERS.JOBDATE <= :dateReleasedTo) \n");
        }
        if(!isNull(schedCompDateFrom)){
            sql.append(" AND (G_WORK_ORDERS.SCH_COMPLETE_DATE >= :schedCompDateFrom) \n");
        }
        if(!isNull(schedCompDateTo)){
            sql.append(" AND (G_WORK_ORDERS.SCH_COMPLETE_DATE <= :schedCompDateTo) \n");
        }
        if(!isNullorEmpty(toolNumber)){
            if(toolNumber.contains("%") || toolNumber.contains("_")){
                sql.append(" AND (SN_TRANS_HIST_TOOLS.TOOL_NUM like :toolNumber) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST_TOOLS.TOOL_NUM = :toolNumber) \n");
            }
        }
        if(!isNull(queueHours) && queueHours > 0){
           sql.append(" AND (SN_TRANS_HIST.QUE_TIME_HRS = :queueHours) \n");
        }

        if(!isNullorEmpty(workShift)){
            if(workShift.contains("%") || workShift.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.WORK_SHIFT like :workShift) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.WORK_SHIFT = :workShift) \n");
            }
        }

        if("T".equals(checkProjectAccess)){
            sql.append(projectAccess.createProjectSQL("G_WORK_ORDERS.PROJECT", loginId, businessUnit, false));
        }
        sql.append(" AND (SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit) \n");
        if(!isNullorEmpty(rStatus)) {
            sql.append(" AND (SN_TRANS_HIST.R_STATUS = :rStatus) \n");
        }

        if(!isNullorEmpty(groupNumber)){
            if(groupNumber.contains("%") || groupNumber.contains("_")){
                sql.append(" AND (SFE_WORK_ORDER_GROUPS.GROUP_NUMBER like :groupNumber) \n");
            }
            else{
                sql.append(" AND (SFE_WORK_ORDER_GROUPS.GROUP_NUMBER = :groupNumber) \n");
            }
        }
        if(!isNullorEmpty(ncNumber)){
            if(ncNumber.contains("%") || ncNumber.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.NCNUMBER like :ncNumber) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.NCNUMBER = :ncNumber) \n");
            }
        }
        if(!isNullorEmpty(nextWorkCenter)){
            if(nextWorkCenter.contains("%") || nextWorkCenter.contains("_")){
                sql.append(" AND (SN_TRANS_HIST.NEXT_WORK_CENTER like :nextWorkCenter) \n");
            }
            else{
                sql.append(" AND (SN_TRANS_HIST.NEXT_WORK_CENTER = :nextWorkCenter) \n");
            }
        }
        sql.append("ORDER BY SN_TRANS_HIST.SERIALNUM,\n" +
                    "         SN_TRANS_HIST.PART_NUMBER,\n" +
                    "         SN_TRANS_HIST.OPDATETIME \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if("T".equals(checkProjectAccess)){
            query.setParameter("loginId", loginId);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(serialnum)){
            query.setParameter("serialnum", serialnum);
        }
        if(!isNullorEmpty(heatCode)){
            query.setParameter("heatCode", heatCode);
        }
        if(!isNullorEmpty(dateCode)){
            query.setParameter("dateCode", dateCode);
        }
        if(!isNullorEmpty(lotCode)){
            query.setParameter("lotCode", lotCode);
        }
        if(!isNullorEmpty(traceCode)){
            query.setParameter("traceCode", traceCode);
        }
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(operator)){
            query.setParameter("operator", operator);
        }
        if(!isNullorEmpty(operation)){
            query.setParameter("operation", operation);
        }
        if(!isNull(stepOrder) && stepOrder >0){
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(subStepOrder) && subStepOrder>0){
            query.setParameter("subStepOrder", subStepOrder);
        }
        if(!itemTypes.isEmpty()) {
            query.setParameterList("itemTypes", itemTypes);
        }
        if(!isNullorEmpty(opControlInsp)){
            query.setParameter("opControlInsp", opControlInsp);
        }
        if(!isNullorEmpty(opControlManuf)){
            query.setParameter("opControlManuf", opControlManuf);
        }
        if(!isNullorEmpty(opControlOsp)){
            query.setParameter("opControlOsp", opControlOsp);
        }     
        if(!isNullorEmpty(nextOperationCode)){
            query.setParameter("nextOperationCode", nextOperationCode);
        } 
        if(!isNull(nextOpStepOrder) && nextOpStepOrder > 0){
            query.setParameter("nextOpStepOrder", nextOpStepOrder);
        } 
        if(!isNull(nextOpSubStepOrder) && nextOpSubStepOrder > 0){
            query.setParameter("nextOpSubStepOrder", nextOpSubStepOrder);
        } 
        if(!isNull(snsn) && snsn > 0){
            query.setParameter("snsn", snsn);
        }
        if(!isNull(defectQty) && defectQty > 0){
            query.setParameter("defectQty", defectQty);
        }
        if(!isNullorEmpty(designate)){
            query.setParameter("designate", designate);
        }
        if(!isNullorEmpty(component)){
            query.setParameter("component", component);
        }
        if(!isNullorEmpty(operatorResp)){
            query.setParameter("operatorResp", operatorResp);
        }
        if(!isNullorEmpty(workCenter)){
            query.setParameter("workCenter", workCenter);
        }
        if(!isNullorEmpty(supplier)){
            query.setParameter("supplier", supplier);
        }
        if(!isNullorEmpty(siteCode)){
            query.setParameter("siteCode", siteCode);
        }
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(prevWorkOrder)){
            query.setParameter("prevWorkOrder", prevWorkOrder);
        }
        if(!isNullorEmpty(partRev)){
            query.setParameter("partRev", partRev);
        }
        if(!isNullorEmpty(inspectPartRev)){
            query.setParameter("inspectPartRev", inspectPartRev);
        }
        if(!isNullorEmpty(workCenter)){
            query.setParameter("workCenter", workCenter);
        }
        if(!isNullorEmpty(factoryCode)){
            query.setParameter("factoryCode", factoryCode);
        }
        if(!isNullorEmpty(locateCode)){
            query.setParameter("locateCode", locateCode);
        }
        if(!isNullorEmpty(priority)){
            query.setParameter("priority", priority);
        }
        if(!isNullorEmpty(workOrderStatus)){
            query.setParameter("workOrderStatus", workOrderStatus);
        }
        if(!isNullorEmpty(project)){
            query.setParameter("project", project);
        }
        if(!isNullorEmpty(routeTempUsed)){
            query.setParameter("routeTempUsed", routeTempUsed);
        }
        if(!isNull(routeTempRev) && routeTempRev > 0){
            query.setParameter("routeTempRev", routeTempRev);
        }
        if(!isNullorEmpty(planner)){
            query.setParameter("planner", planner);
        }
        if(!isNullorEmpty(toolNumber)){
            query.setParameter("toolNumber", toolNumber);
        }
        if(!isNull(opDatetimeFrom)){
            query.setParameter("opDatetimeFrom", opDatetimeFrom);
        }
        if(!isNull(opDatetimeTo)){
            query.setParameter("opDatetimeTo", opDatetimeTo);
        }
        if(!isNull(dateReleasedFrom)){
            query.setParameter("dateReleasedFrom", dateReleasedFrom);
        }
        if(!isNull(dateReleasedTo)){
            query.setParameter("dateReleasedTo", dateReleasedTo);
        }
        if(!isNull(schedCompDateFrom)){
            query.setParameter("schedCompDateFrom", schedCompDateFrom);
        }
        if(!isNull(schedCompDateTo)){
            query.setParameter("schedCompDateTo", schedCompDateTo);
        }
        if(!isNull(queueHours) && queueHours > 0){
            query.setParameter("queueHours", queueHours);
        }
        if(!isNullorEmpty(workShift)){
            query.setParameter("workShift", workShift);
        }
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
        if(!isNullorEmpty(groupNumber)) {
            query.setParameter("groupNumber", groupNumber);
        }
        if(!isNullorEmpty(ncNumber)) {
            query.setParameter("ncNumber", ncNumber);
        }
        if(!isNullorEmpty(nextWorkCenter)){
            query.setParameter("nextWorkCenter", nextWorkCenter);
        }

        List<Object[]> qlist = query.list();
        TraceElemTransactionsQueryResponseDTO response = new TraceElemTransactionsQueryResponseDTO();
        List<TraceElemTransactionsQueryResponseObj> traceElementTransactionsList = new ArrayList();
        for(Object[] element: qlist){
            TraceElemTransactionsQueryResponseObj record =  new TraceElemTransactionsQueryResponseObj(element);
            traceElementTransactionsList.add(record);
        }
        response.setTraceElementTransactionsList(traceElementTransactionsList);
        return response;
    }
    
    public SerialNumberAssignmentsQueryResultListResponseDTO getSerialNumberAssignmentsQueryResult(List<String> buList, String businessUnit, String operator, String internalSerialNumber, String assignRevision, String partNumber, String endUsePartModelNumber, 
            String workOrder, String customerSerialNumber, String salesOrderNumber, Date dateOfOperationFrom, Date dateOfOperationTo, String assetIdentifier, String assetNumber, String project, String contract, Long contractLine, String customer, String lastOperation, String locationCode, String checkProjectAccess, String loginId, Long stepOrder, Long subStepOrder, String itemTypeE, String itemTypeM, String itemTypeP){
        SerialNumberAssignmentsQueryResultListResponseDTO response = new SerialNumberAssignmentsQueryResultListResponseDTO();
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT \n" +
                " G_SERIAL_ASSIGN.SERIALNUM,  G_SERIAL_ASSIGN.PART_NUMBER,  G_SERIAL_ASSIGN.WORK_ORDER,  G_SERIAL_ASSIGN.OPERATOR, \n" +
                " G_SERIAL_ASSIGN.OPDATETIME,  G_SERIAL_ASSIGN.ASSIGN_REVISION,  G_SERIAL_ASSIGN.LAST_OPERATION,  G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,  \n" +
                " G_SERIAL_ASSIGN.SALES_ORDER_NUM,  G_SERIAL_ASSIGN.BUSINESS_UNIT,  G_SERIAL_ASSIGN.REVISION,  G_SERIAL_ASSIGN.WHO_MODIFIED,  G_SERIAL_ASSIGN.DATE_MODIFIED,  \n" +
                " G_SERIAL_ASSIGN.STORED_UID,  G_SERIAL_ASSIGN.RAW_UID,  G_SERIAL_ASSIGN.CONCATENATED_UID,  G_SERIAL_ASSIGN.LABEL_PRINTED,  \n" +
                " G_SERIAL_ASSIGN.CONTRACT,  G_SERIAL_ASSIGN.CONTRACT_LINE,  G_SERIAL_ASSIGN.ASSET_ID,  G_SERIAL_ASSIGN.CUSTOMER_NUMBER, \n" +
                " G_SERIAL_ASSIGN.ASSET_NUMBER,  G_SERIAL_ASSIGN.LOCATE_CODE,  G_SERIAL_ASSIGN.CUST_SN_MTSN,  G_SERIAL_ASSIGN.CUST_SN_ATTACHMENT_GRP, \n" +
                " G_SERIAL_ASSIGN.IS_CUST_SN_ATTACHMENT_REVISED,  G_SERIAL_ASSIGN.IS_CUST_SN_TEXT_REVISED,  G_SERIAL_ASSIGN.PROJECT,  G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK,  \n" +
                " G_SERIAL_ASSIGN.FROM_HOST,  G_SERIAL_ASSIGN.HOST_MRP_TYPE,  G_SERIAL_ASSIGN.HOST_ORGANIZATION,  G_SERIAL_ASSIGN.HOST_LAST_IMPORT_DATE, \n" +
//                    "         'F' AS CONFIG_CREATED,\n" +
                    "         (SELECT MODEL_NUMBER\n" +
                    "            FROM G_ITEM_MASTER\n" +
                    "           WHERE     G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER\n" +
                    "                 AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)))\n" +
                    "             AS MODEL_NUMBER,\n" +
                    "         (SELECT ITEM_TYPE\n" +
                    "            FROM G_ITEM_MASTER\n" +
                    "           WHERE     G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER\n" +
                    "                 AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)))\n" +
                    "             AS ITEM_TYPE,\n" );
                if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                    sql.append( "         (SELECT LAST_OPERATION\n" );
                }
                else{
                    sql.append( "         (SELECT TOP 1 LAST_OPERATION\n" );
                }
                   
                    sql.append("            FROM SN_TRANS_CURR\n" +
                    "           WHERE     G_SERIAL_ASSIGN.SERIALNUM = SN_TRANS_CURR.SERIALNUM\n" +
                    "                 AND G_SERIAL_ASSIGN.PART_NUMBER = SN_TRANS_CURR.PART_NUMBER\n" +
                    "                 AND G_SERIAL_ASSIGN.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER\n" +
                    "                 AND (SN_TRANS_CURR.LAST_OPERATION <> 'ASSIGN')\n" +
                    "                 AND (SN_TRANS_CURR.LAST_OPERATION <> 'UNASSIGN')\n" +
                    "                 AND (SN_TRANS_CURR.LAST_OPERATION <> 'REASSIGN')\n" +
                    "                 AND (SN_TRANS_CURR.LAST_OPERATION <> 'CUST SN')\n" +
                    "                 AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                    sql.append( "  AND (ROWNUM <= 1)\n");
                }

                   
                   sql.append( "           )  AS LAST_OP\n" +
                    "    FROM G_SERIAL_ASSIGN G_SERIAL_ASSIGN\n" +
                    "   WHERE     1 = 1\n" );
        
        if(!isNullorEmpty(internalSerialNumber)){
            if(internalSerialNumber.contains("%") || internalSerialNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.SERIALNUM like :internalSerialNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.SERIALNUM = :internalSerialNumber) \n");
            }
        }
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.PART_NUMBER = :partNumber) \n");
            }
        }
        if(!isNullorEmpty(operator)){
            if(operator.contains("%") || operator.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.OPERATOR like :operator) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.OPERATOR = :operator) \n");
            }
        }
        if(!isNullorEmpty(customerSerialNumber)){
            if(customerSerialNumber.contains("%") || customerSerialNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER like :customerSerialNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER = :customerSerialNumber) \n");
            }
        }
//        if(!isNullorEmpty(salesOrderNumber)){
//            if(salesOrderNumber.contains("%") || salesOrderNumber.contains("_")){
//                sql.append(" AND (G_SERIAL_ASSIGN.SALES_ORDER_NUM like :salesOrderNumber) \n");
//            }
//            else{
//                sql.append(" AND (G_SERIAL_ASSIGN.SALES_ORDER_NUM = :salesOrderNumber) \n");
//            }
//        }
        if(!isNullorEmpty(assignRevision)){
            if(assignRevision.contains("%") || assignRevision.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.ASSIGN_REVISION like :assignRevision) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.ASSIGN_REVISION = :assignRevision) \n");
            }
        }
        if(!isNullorEmpty(assetIdentifier)){
            if(assetIdentifier.contains("%") || assetIdentifier.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_ID like :assetIdentifier) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_ID = :assetIdentifier) \n");
            }
        }
        if(!isNullorEmpty(assetNumber)){
            if(assetNumber.contains("%") || assetNumber.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_NUMBER like :assetNumber) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.ASSET_NUMBER = :assetNumber) \n");
            }
        }
        if(!isNullorEmpty(contract)){
            if(contract.contains("%") || contract.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT like :contract) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT = :contract) \n");
            }
        }   
        if(contractLine != null && contractLine > 0){
            sql.append(" AND (G_SERIAL_ASSIGN.CONTRACT_LINE = :contractLine) \n");
        }
        if(!isNullorEmpty(customer)){
            if(customer.contains("%") || customer.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.CUSTOMER_NUMBER like :customer) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.CUSTOMER_NUMBER = :customer) \n");
            }
        }  
        
        if(!isNullorEmpty(locationCode)){
            if(locationCode.contains("%") || locationCode.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.LOCATE_CODE like :locationCode) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.LOCATE_CODE = :locationCode) \n");
            }
        }
        
        if(!isNullorEmpty(lastOperation)){
            sql.append("  AND G_SERIAL_ASSIGN.PART_NUMBER IN\n" +
                "                 (SELECT SN_TRANS_CURR.PART_NUMBER\n" +
                "                    FROM SN_TRANS_CURR\n" +
                "                   WHERE     SN_TRANS_CURR.PART_NUMBER =\n" +
                "                                 G_SERIAL_ASSIGN.PART_NUMBER\n" +
                "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n");
                if(lastOperation.contains("%") || lastOperation.contains("_")){
                    sql.append("  AND (SN_TRANS_CURR.LAST_OPERATION like :lastOperation))\n" );
                }
                else{
                    sql.append(" AND (SN_TRANS_CURR.LAST_OPERATION = :lastOperation)) \n");
                }
                
                sql.append("  AND G_SERIAL_ASSIGN.SERIALNUM IN\n" +
                "                 (SELECT SN_TRANS_CURR.SERIALNUM\n" +
                "                    FROM SN_TRANS_CURR\n" +
                "                   WHERE     SN_TRANS_CURR.SERIALNUM =\n" +
                "                                 G_SERIAL_ASSIGN.SERIALNUM\n" +
                "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                if(lastOperation.contains("%") || lastOperation.contains("_")){
                    sql.append("  AND (SN_TRANS_CURR.LAST_OPERATION like :lastOperation)) \n" );
                }
                else{
                    sql.append(" AND (SN_TRANS_CURR.LAST_OPERATION = :lastOperation)) \n");
                }

                sql.append("  AND G_SERIAL_ASSIGN.WORK_ORDER IN\n" +
                "                 (SELECT SN_TRANS_CURR.WORK_ORDER\n" +
                "                    FROM SN_TRANS_CURR\n" +
                "                   WHERE     SN_TRANS_CURR.WORK_ORDER =\n" +
                "                                 G_SERIAL_ASSIGN.WORK_ORDER\n" +
                "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                
                if(lastOperation.contains("%") || lastOperation.contains("_")){
                    sql.append("  AND (SN_TRANS_CURR.LAST_OPERATION like :lastOperation)) \n" );
                }
                else{
                    sql.append(" AND (SN_TRANS_CURR.LAST_OPERATION = :lastOperation)) \n");
                }
        }
        
        if(!isNull(stepOrder) && stepOrder > 0){
                sql.append("    AND G_SERIAL_ASSIGN.PART_NUMBER IN\n" +
                        "                 (SELECT SN_TRANS_CURR.PART_NUMBER\n" +
                        "                    FROM SN_TRANS_CURR\n" +
                        "                   WHERE     SN_TRANS_CURR.PART_NUMBER =\n" +
                        "                                 G_SERIAL_ASSIGN.PART_NUMBER\n" +
                        "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList)) \n");

                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER = :stepOrder )) \n" ); 
                
                sql.append("           AND G_SERIAL_ASSIGN.SERIALNUM IN\n" +
                            "                 (SELECT SN_TRANS_CURR.SERIALNUM\n" +
                            "                    FROM SN_TRANS_CURR\n" +
                            "                   WHERE     SN_TRANS_CURR.SERIALNUM =\n" +
                            "                                 G_SERIAL_ASSIGN.SERIALNUM\n" +
                            "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                
                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER = :stepOrder )) \n" ); 

                sql.append("  AND G_SERIAL_ASSIGN.WORK_ORDER IN\n" +
                            "                 (SELECT SN_TRANS_CURR.WORK_ORDER\n" +
                            "                    FROM SN_TRANS_CURR\n" +
                            "                   WHERE     SN_TRANS_CURR.WORK_ORDER =\n" +
                            "                                 G_SERIAL_ASSIGN.WORK_ORDER\n" +
                            "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                
                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER = :stepOrder )) \n" ); 
        }
        
        if(!isNull(subStepOrder) && subStepOrder > 0){
            sql.append("    AND G_SERIAL_ASSIGN.PART_NUMBER IN\n" +
                        "                 (SELECT SN_TRANS_CURR.PART_NUMBER\n" +
                        "                    FROM SN_TRANS_CURR\n" +
                        "                   WHERE     SN_TRANS_CURR.PART_NUMBER =\n" +
                        "                                 G_SERIAL_ASSIGN.PART_NUMBER\n" +
                        "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList)) \n");

                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER_SUB = :subStepOrder )) \n" ); 
                
                sql.append("    AND G_SERIAL_ASSIGN.SERIALNUM IN\n" +
                            "                 (SELECT SN_TRANS_CURR.SERIALNUM\n" +
                            "                    FROM SN_TRANS_CURR\n" +
                            "                   WHERE     SN_TRANS_CURR.SERIALNUM =\n" +
                            "                                 G_SERIAL_ASSIGN.SERIALNUM\n" +
                            "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                
                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER_SUB = :subStepOrder )) \n" ); 

                sql.append("  AND G_SERIAL_ASSIGN.WORK_ORDER IN\n" +
                            "                 (SELECT SN_TRANS_CURR.WORK_ORDER\n" +
                            "                    FROM SN_TRANS_CURR\n" +
                            "                   WHERE     SN_TRANS_CURR.WORK_ORDER =\n" +
                            "                                 G_SERIAL_ASSIGN.WORK_ORDER\n" +
                            "                         AND (SN_TRANS_CURR.BUSINESS_UNIT IN (:buList))\n" );
                
                sql.append("  AND (SN_TRANS_CURR.STEP_ORDER_SUB = :subStepOrder )) \n" ); 
        }

        List<String> itemTypes = new ArrayList<>();
        if (!isNullorEmpty(itemTypeE) && "T".equals(itemTypeE)) {
            itemTypes.add("E");
        }
        if (!isNullorEmpty(itemTypeM) && "T".equals(itemTypeM)) {
            itemTypes.add("M");
        }
        if (!isNullorEmpty(itemTypeP) && "T".equals(itemTypeP)) {
            itemTypes.add("P");
        }

        if(!itemTypes.isEmpty()){
            sql.append("            AND G_SERIAL_ASSIGN.PART_NUMBER IN\n" +
                    "                 (SELECT G_ITEM_MASTER.PART_NUMBER\n" +
                    "                    FROM G_ITEM_MASTER\n" +
                    "                   WHERE     G_ITEM_MASTER.PART_NUMBER =\n" +
                    "                                 G_SERIAL_ASSIGN.PART_NUMBER\n" +
                    "                         AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnit, 'NULL')) \n");

            sql.append(" AND (G_ITEM_MASTER.ITEM_TYPE IN (:itemTypes))) \n" );
        }
        
        if(!isNullorEmpty(endUsePartModelNumber)){
            sql.append("            AND G_SERIAL_ASSIGN.PART_NUMBER IN\n" +
                        "                 (SELECT G_ITEM_MASTER.PART_NUMBER\n" +
                        "                    FROM G_ITEM_MASTER\n" +
                        "                   WHERE     G_ITEM_MASTER.PART_NUMBER =\n" +
                        "                                 G_SERIAL_ASSIGN.PART_NUMBER\n" +
                        "                         AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnit, 'NULL')) \n");

            sql.append(" AND (G_ITEM_MASTER.MODEL_NUMBER = :endUsePartModelNumber)) \n" ); 
        }
        
        if(!isNullorEmpty(workOrder)){
            if(workOrder.contains("%") || workOrder.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.WORK_ORDER  like :workOrder) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.WORK_ORDER  = :workOrder) \n");
            }
        }
        
        if(!isNullorEmpty(project)){
            if(project.contains("%") || project.contains("_")){
                sql.append(" AND (G_SERIAL_ASSIGN.PROJECT  like :project) \n");
            }
            else{
                sql.append(" AND (G_SERIAL_ASSIGN.PROJECT  = :project) \n");
            }
        }
        
        if(!isNull(dateOfOperationFrom)){
            sql.append(" AND (G_SERIAL_ASSIGN.OPDATETIME >= :dateOfOperationFrom) \n");
        }
        if(!isNull(dateOfOperationTo)){
            sql.append(" AND (G_SERIAL_ASSIGN.OPDATETIME < :dateOfOperationTo) \n");
        }
   
        if("T".equals(checkProjectAccess)){
            sql.append(projectAccess.createProjectSQL("G_SERIAL_ASSIGN.PROJECT", loginId, businessUnit, true));
        }

       
        sql.append(" AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) \n");
        
        logger.debug(sql.toString());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("buList", buList);
        if(!itemTypes.isEmpty()) {
            query.setParameterList("itemTypes", itemTypes);
        }
        if(!isNullorEmpty(internalSerialNumber)){
            query.setParameter("internalSerialNumber", internalSerialNumber);
        }
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(operator)){
            query.setParameter("operator", operator);
        }
        if(!isNullorEmpty(customerSerialNumber)){
            query.setParameter("customerSerialNumber", customerSerialNumber);
        }
        if(!isNullorEmpty(assignRevision)){
            query.setParameter("assignRevision", assignRevision);
        }
        if(!isNullorEmpty(assetIdentifier)){
            query.setParameter("assetIdentifier", assetIdentifier);
        }
        if(!isNullorEmpty(assetNumber)){
            query.setParameter("assetNumber", assetNumber);
        }
        if(!isNullorEmpty(contract)){
            query.setParameter("contract", contract);
        }
        if(!isNull(contractLine) && contractLine > 0){
            query.setParameter("contractLine", contractLine);
        }
        if(!isNullorEmpty(customer)){
            query.setParameter("customer", customer);
        }
        if(!isNullorEmpty(locationCode)){
            query.setParameter("locationCode", locationCode);
        }
        if(!isNullorEmpty(lastOperation)){
            query.setParameter("lastOperation", lastOperation);
        }
        if(!isNullorEmpty(endUsePartModelNumber)){
            query.setParameter("endUsePartModelNumber", endUsePartModelNumber);
        }
        if(!isNull(dateOfOperationFrom)){
            query.setParameter("dateOfOperationFrom", dateOfOperationFrom);
        }
        if(!isNull(dateOfOperationTo)){
            query.setParameter("dateOfOperationTo", dateOfOperationTo);
        }
        if(!isNullorEmpty(workOrder)){
            query.setParameter("workOrder", workOrder);
        }
        if(!isNullorEmpty(project)){
            query.setParameter("project", project);
        }
        
        if(!isNull(stepOrder)){
            query.setParameter("stepOrder", stepOrder);
        }
        if(!isNull(subStepOrder)){
            query.setParameter("subStepOrder", subStepOrder);
        }
        
        List<Object[]> qlist = query.list();
         List<SerialNumberAssignmentsQueryResultObj> serialNumberAssignmentList = new ArrayList();
        for(Object[] element: qlist){
            SerialNumberAssignmentsQueryResultObj record =  new SerialNumberAssignmentsQueryResultObj(element);
            serialNumberAssignmentList.add(record);
        }
        response.setSerialNumberAssignmentList(serialNumberAssignmentList);
        return response;
    }
    
    public void updateGSerialAssignSnTransAndSnTransHist(GSerialAssign gSerialAssign, SnTransCurr snTransCurr, List<SnTransHist> snTransHistList, String sn, String pn, String wo, String operator) throws Exception  {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.update(gSerialAssign);
            GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
            BeanUtils.copyProperties(gSerialAssign, gSerialAssignAudit);
            session.save(gSerialAssignAudit);
            if (snTransCurr != null) {
                session.update(snTransCurr);
                for(SnTransHist snTransHist: snTransHistList){
                    snTransHist.setSerialnum(sn);
                    snTransHist.setPartNumber(pn);
                    snTransHist.setPrevWorkOrder(snTransHist.getWorkOrder());
                    snTransHist.setWorkOrder(wo);
                    snTransHist.setOperator(operator);
                    session.update(snTransHist);
                }
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }                
    }

    public List<GSerialAssign> getSerialAssignRecordForWo(MaterialAllocationWorkOrderDTO workOrder, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSerialAssign> criteria = builder.createQuery(GSerialAssign.class);
        Root<GSerialAssign> root = criteria.from(GSerialAssign.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder.getWorkOrder()));
        predicates.add(builder.equal(root.get("partNumber"), workOrder.getPartNumber()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GSerialAssign> records = session.createQuery(criteria).getResultList();

        return records;
    }

    public List<GSerialAssign> getSerialNumbersByStep (Long minStepSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNumbersByStep(session, minStepSn, businessUnit);
    }

    public List<GSerialAssign> getSerialNumbersByStep (Session session, Long minStepSn, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append( " SELECT G_SERIAL_ASSIGN.SERIALNUM,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PART_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.WORK_ORDER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPERATOR,\n" );
        sql.append( "       G_SERIAL_ASSIGN.OPDATETIME,\n" );
        sql.append( "       G_SERIAL_ASSIGN.ASSIGN_REVISION,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LAST_OPERATION,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.SALES_ORDER_NUM,\n" );
        sql.append( "       G_SERIAL_ASSIGN.BUSINESS_UNIT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.REVISION,\n" );
        sql.append( "       G_SERIAL_ASSIGN.WHO_MODIFIED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.DATE_MODIFIED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.STORED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.RAW_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONCATENATED_UID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LABEL_PRINTED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CONTRACT_LINE,\n" );
        sql.append( "       G_SERIAL_ASSIGN.ASSET_ID,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUSTOMER_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.ASSET_NUMBER,\n" );
        sql.append( "       G_SERIAL_ASSIGN.LOCATE_CODE,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUST_SN_MTSN,\n" );
        sql.append( "       G_SERIAL_ASSIGN.CUST_SN_ATTACHMENT_GRP,\n" );
        sql.append( "       G_SERIAL_ASSIGN.IS_CUST_SN_ATTACHMENT_REVISED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.IS_CUST_SN_TEXT_REVISED,\n" );
        sql.append( "       G_SERIAL_ASSIGN.PROJECT,\n" );
        sql.append( "       G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK,\n" );
        sql.append( "       G_SERIAL_ASSIGN.FROM_HOST,\n" );
        sql.append( "       G_SERIAL_ASSIGN.HOST_MRP_TYPE,\n" );
        sql.append( "       G_SERIAL_ASSIGN.HOST_ORGANIZATION,\n" );
        sql.append( "       G_SERIAL_ASSIGN.HOST_LAST_IMPORT_DATE\n" );
        sql.append(" FROM G_SERIAL_ASSIGN G_SERIAL_ASSIGN \n");
        sql.append(" INNER JOIN G_WO_OP_STEP_SERIAL_REL G_WO_OP_STEP_SERIAL_REL \n");
        sql.append("        ON G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK = G_WO_OP_STEP_SERIAL_REL.G_SERIAL_ASSIGN_PK\n");
        sql.append(" WHERE G_WO_OP_STEP_SERIAL_REL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("        AND G_WO_OP_STEP_SERIAL_REL.OP_MIN_STEP_SN = :minStepSn \n");
        sql.append("        AND G_WO_OP_STEP_SERIAL_REL.R_STATUS = 'A' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("minStepSn", minStepSn);

        query.addEntity(GSerialAssign.class);
        List<GSerialAssign> result = query.list();

        gSerialAssignSort(result);

        return result;
    }

    private void appendStepRelationJoin(StringBuilder sql) {
        sql.append( "INNER JOIN G_WO_OP_STEP_SERIAL_REL G_WO_OP_STEP_SERIAL_REL\n" );
        sql.append( "           ON     (G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK = G_WO_OP_STEP_SERIAL_REL.G_SERIAL_ASSIGN_PK)\n" );
    }

    private void appendStepRelationFilter(StringBuilder sql) {
        sql.append( "   AND (G_WO_OP_STEP_SERIAL_REL.OP_MIN_STEP_SN = :minStepSn)\n" );
        sql.append( "   AND (G_WO_OP_STEP_SERIAL_REL.BUSINESS_UNIT = :businessUnit)\n" );
        sql.append("    AND (G_WO_OP_STEP_SERIAL_REL.R_STATUS = 'A') \n");
    }


    public List<String> getSerialListByStep(long minStepSn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(2048);
        sql.append( " SELECT G_SERIAL_ASSIGN.SERIALNUM \n" );
        sql.append(" FROM G_WO_OP_STEP_SERIAL_REL \n");
        sql.append(" INNER JOIN G_SERIAL_ASSIGN ON G_SERIAL_ASSIGN.G_SERIAL_ASSIGN_PK = G_WO_OP_STEP_SERIAL_REL.G_SERIAL_ASSIGN_PK \n");

        sql.append(" WHERE G_WO_OP_STEP_SERIAL_REL.BUSINESS_UNIT = :businessUnit \n");
        sql.append("        AND G_WO_OP_STEP_SERIAL_REL.OP_MIN_STEP_SN = :minStepSn \n");
        sql.append("        AND G_WO_OP_STEP_SERIAL_REL.R_STATUS = 'A' \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("minStepSn", minStepSn);

        List<String> result = query.list();

        return result;
    }
}
