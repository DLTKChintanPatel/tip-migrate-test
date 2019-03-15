/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSerialAssignAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSerialAssignRequestDTO;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.util.ProjectAccess;

import com.tiptech.tipqadatamodel.util.StringHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import edu.emory.mathcs.backport.java.util.Collections;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GSerialAssignDAO")
@Transactional
public class GSerialAssignDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ProjectAccess projectAccess;

    final static Logger logger = LogManager.getLogger(GSerialAssignDAO.class);

    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(List<String> buList, String bu, String workOrder) {
        Session session = sessionFactory.getCurrentSession();
        return getAssignedSerialNumberForWO(buList, bu, workOrder, session);
    }
    
    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(List<String> businessUnitList, String businessUnit, String workOrder, Session session) {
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
        sql.append( "   AND (G_SERIAL_ASSIGN.SERIALNUM NOT IN\n" );
        sql.append( "                (SELECT SERIALNUM\n" );
        sql.append( "                 FROM INT_SN_TRANS_TMP\n" );
        sql.append( "                 WHERE (OPERATION LIKE '%UNASSIGN') AND (BUSINESS_UNIT = :businessUnit)))\n" );
        sql.append( " UNION\n" );
        sql.append( " SELECT INT_SN_TRANS_TMP.SERIALNUM,\n" );
        sql.append( "       INT_SN_TRANS_TMP.PART_NUMBER,\n" );
        sql.append( "       INT_SN_TRANS_TMP.BUSINESS_UNIT,\n" );
        sql.append( "       INT_SN_TRANS_TMP.STORED_UID,\n" );
        sql.append( "       INT_SN_TRANS_TMP.RAW_UID,\n" );
        sql.append( "       INT_SN_TRANS_TMP.OPERATOR,\n" );
        sql.append( "       INT_SN_TRANS_TMP.OPDATETIME,\n" );
        sql.append( "       INT_SN_TRANS_TMP.WORK_ORDER,\n" );
        sql.append( "       INT_SN_TRANS_TMP.CONCATENATED_UID,\n" );
        sql.append( "       INT_SN_TRANS_TMP.LABEL_PRINTED,\n" );
        sql.append( "       INT_SN_TRANS_TMP.CUST_SERIAL_NUMBER,\n" );
        sql.append( "       INT_SN_TRANS_TMP.PROJECT,\n" );
        sql.append( "       INT_SN_TRANS_TMP.CONTRACT,\n" );
        sql.append( "       INT_SN_TRANS_TMP.CONTRACT_LINE,\n" );
        sql.append( "       INT_SN_TRANS_TMP.ASSET_ID,\n" );
        sql.append( "       INT_SN_TRANS_TMP.CUSTOMER_NUMBER,\n" );
        sql.append( "       INT_SN_TRANS_TMP.LOCATE_CODE,\n " );
        sql.append( "       (SELECT CASE WHEN COUNT (*) > 0 THEN 'F'\n" );
        sql.append( "             ELSE 'T'\n" );
        sql.append( "             END\n" );
        sql.append( "          FROM SN_UPPER_LEVEL\n" );
        sql.append( "         WHERE     (UL_PART_NUMBER = INT_SN_TRANS_TMP.PART_NUMBER)\n" );
        sql.append( "               AND (UL_SERIAL_NUMBER = INT_SN_TRANS_TMP.SERIALNUM)\n" );
        sql.append( "               AND (BUSINESS_UNIT = INT_SN_TRANS_TMP.BUSINESS_UNIT)\n" );
        sql.append( "               AND (R_STATUS = 'A')) AS CONFIG_CREATED,\n" );
        sql.append( "       G_ITEM_MASTER.ITEM_TYPE,\n" );
        sql.append( "       G_ITEM_MASTER.PART_DESC\n" );
        sql.append( "FROM INT_SN_TRANS_TMP  INT_SN_TRANS_TMP\n" );
        sql.append( "LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER \n" );
        sql.append( "           ON     (INT_SN_TRANS_TMP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" );
        sql.append( "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n" );
        sql.append( "WHERE (INT_SN_TRANS_TMP.WORK_ORDER = :workOrder )\n" );
        sql.append( "  AND (INT_SN_TRANS_TMP.OPERATION <> 'UNASSIGN')\n" );
        sql.append( "  AND (INT_SN_TRANS_TMP.OPERATION <> ' UNASSIGN')\n" );
        sql.append( "  AND (INT_SN_TRANS_TMP.BUSINESS_UNIT = :businessUnit)\n" );
        sql.append( "  AND (   (INT_SN_TRANS_TMP.SERIALNUM IS NOT NULL)\n" );
        sql.append( "       OR (INT_SN_TRANS_TMP.SERIALNUM <> ''))\n" );
        sql.append( " ORDER BY SERIALNUM");

        logger.debug( sql.toString() );
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        List<Object[]> queryResult = query.list();
        List<AssignedSerialNumberForWorkOrderDTO> assignedSerialNumberList = new ArrayList<>();
        for(Object[] element: queryResult){
            AssignedSerialNumberForWorkOrderDTO record = new AssignedSerialNumberForWorkOrderDTO(element);
            assignedSerialNumberList.add(record);
        }

        response.setAssignedSerialNumberList(assignedSerialNumberList);
        return response;
    }

    public List<GSerialAssign> getGSerialAssignRecords(String workOrder, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSerialAssign.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("workOrder", workOrder));
        List<GSerialAssign> records = (List<GSerialAssign>) cr.list();
        gSerialAssignSort(records);
        
        return records;
    }

    public List<String> getGSerialUnassigned(String workOrder, String businessUnit, String operation, Long stepOrder, Long subStepOrder, String controlMfg ){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT SERIALNUM " +
                    " FROM G_SERIAL_ASSIGN " +
                    " WHERE     (WORK_ORDER = :workOrder) " +
                    " AND (BUSINESS_UNIT = :businessUnit) " +
                    " AND SERIALNUM NOT IN " +
                    " (SELECT SERIALNUM " +
                    " FROM SN_TRANS_HIST " +
                    " WHERE     (SN_TRANS_HIST.OPERATION = :operation) " +
                    " AND (SN_TRANS_HIST.STEP_ORDER = :stepOrder) " +
                    " AND (SN_TRANS_HIST.STEP_ORDER_SUB = :subStepOrder) " +
                    " AND (SN_TRANS_HIST.WORK_ORDER = :workOrder) " +
                    " AND (SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit) " +
                    " AND (SN_TRANS_HIST.OP_CONTROL_MANUFACTURING = :controlMfg)) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("operation", operation);
        query.setParameter("stepOrder", stepOrder);
        query.setParameter("subStepOrder", subStepOrder);
        query.setParameter("workOrder", workOrder);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("controlMfg", controlMfg);
        List<String> queryResult = query.list();
        Collections.sort(queryResult);
        return queryResult;
    }

    public List<GSerialAssign> getSerialAssignList(FindFormSerialAssignRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSerialAssign.class);
        if(!StringHelper.isNullorEmpty(req.getInternalSn())){
            if(req.getInternalSn().contains("%") || req.getInternalSn().contains("_")){
                cr.add(Restrictions.like("serialnum", req.getInternalSn()));
            }else{
                cr.add(Restrictions.eq("serialnum", req.getInternalSn()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_")){
                cr.add(Restrictions.like("partNumber", req.getPartNumber()));
            }else{
                cr.add(Restrictions.eq("partNumber", req.getPartNumber()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getWorkOrder())){
            if(req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")){
                cr.add(Restrictions.like("workOrder", req.getWorkOrder()));
            }else{
                cr.add(Restrictions.eq("workOrder", req.getWorkOrder()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getOperator())){
            if(req.getOperator().contains("%") || req.getOperator().contains("_")){
                cr.add(Restrictions.like("operator", req.getOperator()));
            }else{
                cr.add(Restrictions.eq("operator", req.getOperator()));
            }
        }
        if(req.getDateOfOperation() != null){
            cr.add(Restrictions.eq("opdatetime", req.getDateOfOperation()));
        }
        if(!StringHelper.isNullorEmpty(req.getLastOperation())){
            if(req.getLastOperation().contains("%") || req.getLastOperation().contains("_")){
                cr.add(Restrictions.like("lastOperation", req.getLastOperation()));
            }else{
                cr.add(Restrictions.eq("lastOperation", req.getLastOperation()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getCustomerSerialNumber())){
            if(req.getCustomerSerialNumber().contains("%") || req.getCustomerSerialNumber().contains("_")){
                cr.add(Restrictions.like("custSerialNumber", req.getCustomerSerialNumber()));
            }else{
                cr.add(Restrictions.eq("custSerialNumber", req.getCustomerSerialNumber()));
            }
        }
        if(req.getAssetNumber() != null){
            cr.add(Restrictions.eq("assetNumber", req.getAssetNumber()));
        }
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GSerialAssign> records =  cr.list();
        gSerialAssignSort(records);
        return records;
    }

    public List<SnTransHist> getMultSnOperationTransHist(List<String> serialNums, String workOrder, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.eq("workOrder", workOrder));
        cr.add(Restrictions.in("serialnum", serialNums));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<SnTransHist> transHistory = cr.list();

        return transHistory;
    }

    public boolean checkForDuplicateSerials(List<String> serialNums, String snUniqueOrSnPn, String partNumber, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        boolean includePart = (!StringHelper.isNullorEmpty(snUniqueOrSnPn) && "P".equals(snUniqueOrSnPn));
        sql.append("SELECT SERIALNUM " +
                    " FROM G_SERIAL_ASSIGN " +
                    " WHERE SERIALNUM = :serialNum " +
                    " AND (BUSINESS_UNIT = :businessUnit) ");
        if (includePart) {
            sql.append(" AND PART_NUMBER = :partNumber ");
        }

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if (includePart) {
            query.setParameter("partNumber", partNumber);
        }
        
        for (String serialNum: serialNums) {
            query.setParameter("serialNum", serialNum);
            List<String> queryResult = query.list();
            if (queryResult.size() > 0) {
                return true;
            }
        }

        return false;
    }
    
    public GSerialAssign getGSerialAssignRecord(String serialnum,String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GSerialAssign.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("serialnum", serialnum));
        ca.add(Restrictions.eq("partNumber", partNumber));
        GSerialAssign records = (GSerialAssign) ca.uniqueResult();
        return records;
    }
    
    public GSerialAssign getGSerialAssignRecordByPk(long GSerialAssignPk){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GSerialAssign.class);
        ca.add(Restrictions.eq("GSerialAssignPk", GSerialAssignPk));
        GSerialAssign record = (GSerialAssign) ca.uniqueResult();
        return record;
    }
    
    public void updateGSerialAssign(GSerialAssign gSerialAssign) throws Exception  {  
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            GSerialAssignAudit gSerialAssignAudit = new GSerialAssignAudit();
            BeanUtils.copyProperties(gSerialAssign, gSerialAssignAudit);
            session.saveOrUpdate(gSerialAssign);
            session.save(gSerialAssignAudit);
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
            String workOrder, String customerSerialNumber, String salesOrderNumber, Date dateOfOperationFrom, Date dateOfOperationTo, String assetIdentifier, String assetNumber, String project, String contract, Long contractLine, String customer, String lastOperation, String locationCode, String checkProjectAccess, String loginId){
        InternalCustSerialNumRelQueryResultListResponseDTO response = new InternalCustSerialNumRelQueryResultListResponseDTO();
        StringBuilder sql = new StringBuilder( 2048 );
        sql.append( "SELECT G_SERIAL_ASSIGN.*,\n" +
                    "       G_ITEM_MASTER.MODEL_NUMBER,\n" +
                    "       G_ITEM_MASTER.PROPRIETARY,\n" +
                    "       AC_IDS1.FIRSTNAME || '  ' || AC_IDS1.LASTNAME AS OPERATOR_FULLNAME\n" +
                    "  FROM G_SERIAL_ASSIGN  G_SERIAL_ASSIGN\n" +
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
            sql.append(" AND (").append(projectAccess.createProjectSQL("G_SERIAL_ASSIGN.PROJECT", loginId, businessUnit, true)).append(" )");
        }

       
        sql.append(" AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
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
        Criteria ca = session.createCriteria(GSerialAssignAudit.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("serialnum", serialnum));
        ca.add(Restrictions.eq("partNumber", partNumber));
        ca.addOrder(Order.desc("revision"));
        List<GSerialAssignAudit> records = ca.list();
        return records;
    }
}
