/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.AssignedSerialNumberForWorkOrderResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormSerialAssignRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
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


    public AssignedSerialNumberForWorkOrderResponseDTO getAssignedSerialNumberForWO(List<String> businessUnitList, String businessUnit, String workOrder) {
        AssignedSerialNumberForWorkOrderResponseDTO response = new AssignedSerialNumberForWorkOrderResponseDTO();
        StringBuilder sql = new StringBuilder(2048);

//        StringBuilder oracleQuery = new StringBuilder(1024);
//            oracleQuery.append(" (SELECT DECODE (COUNT (*), 0, 'F', 'T')\n" +
//                    "          FROM SN_UPPER_LEVEL\n" +
//                    "         WHERE     (UL_PART_NUMBER = INT_SN_TRANS_TMP.PART_NUMBER)\n" +
//                    "               AND (UL_SERIAL_NUMBER = INT_SN_TRANS_TMP.SERIALNUM)\n" +
//                    "               AND (BUSINESS_UNIT = INT_SN_TRANS_TMP.BUSINESS_UNIT)\n" +
//                    "               AND (R_STATUS = 'A')) ");
//        StringBuilder sqlQuery = new StringBuilder(1024);
//            sqlQuery.append(" (SELECT CASE WHEN COUNT (*) > 0 THEN 'F'\n" +
//                    "					ELSE 'T'\n" +
//                    "					END\n" +
//                    "          FROM SN_UPPER_LEVEL\n" +
//                    "         WHERE     (UL_PART_NUMBER = INT_SN_TRANS_TMP.PART_NUMBER)\n" +
//                    "               AND (UL_SERIAL_NUMBER = INT_SN_TRANS_TMP.SERIALNUM)\n" +
//                    "               AND (BUSINESS_UNIT = INT_SN_TRANS_TMP.BUSINESS_UNIT)\n" +
//                    "               AND (R_STATUS = 'A')) ");

        sql.append(" SELECT G_SERIAL_ASSIGN.SERIALNUM,\n" +
                    "       G_SERIAL_ASSIGN.PART_NUMBER,\n" +
                    "       G_SERIAL_ASSIGN.BUSINESS_UNIT,\n" +
                    "       G_SERIAL_ASSIGN.STORED_UID,\n" +
                    "       G_SERIAL_ASSIGN.RAW_UID,\n" +
                    "       G_SERIAL_ASSIGN.OPERATOR,\n" +
                    "       G_SERIAL_ASSIGN.OPDATETIME,\n" +
                    "       G_SERIAL_ASSIGN.WORK_ORDER,\n" +
                    "       G_SERIAL_ASSIGN.CONCATENATED_UID,\n" +
                    "       G_SERIAL_ASSIGN.LABEL_PRINTED,\n" +
                    "       G_SERIAL_ASSIGN.CUST_SERIAL_NUMBER,\n" +
                    "       G_SERIAL_ASSIGN.PROJECT,\n" +
                    "       G_SERIAL_ASSIGN.CONTRACT,\n" +
                    "       G_SERIAL_ASSIGN.CONTRACT_LINE,\n" +
                    "       G_SERIAL_ASSIGN.ASSET_ID,\n" +
                    "       G_SERIAL_ASSIGN.CUSTOMER_NUMBER,\n" +
                    "       G_SERIAL_ASSIGN.LOCATE_CODE,\n");

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append( " (SELECT DECODE (COUNT (*), 0, 'F', 'T')\n" +
                        "          FROM SN_UPPER_LEVEL\n" +
                        "         WHERE     (UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER)\n" +
                        "               AND (UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM)\n" +
                        "               AND (BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT)\n" +
                        "               AND (R_STATUS = 'A')) ");
        } else {
            sql.append(" (SELECT CASE WHEN COUNT (*) > 0 THEN 'F' ELSE 'T' END\n" +
                        "          FROM SN_UPPER_LEVEL\n" +
                        "         WHERE     (UL_PART_NUMBER = G_SERIAL_ASSIGN.PART_NUMBER)\n" +
                        "               AND (UL_SERIAL_NUMBER = G_SERIAL_ASSIGN.SERIALNUM)\n" +
                        "               AND (BUSINESS_UNIT = G_SERIAL_ASSIGN.BUSINESS_UNIT)\n" +
                        "               AND (R_STATUS = 'A')) ");
        }

        sql.append("        AS CONFIG_CREATED,\n" +
                    "       G_ITEM_MASTER.ITEM_TYPE,\n" +
                    "       G_ITEM_MASTER.PART_DESC\n" +
                    "  FROM G_SERIAL_ASSIGN  G_SERIAL_ASSIGN\n" +
                    "       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" +
                    "           ON     (G_SERIAL_ASSIGN.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" +
                    "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    " WHERE     G_SERIAL_ASSIGN.WORK_ORDER = :workOrder \n" +
                    "       AND (G_SERIAL_ASSIGN.LAST_OPERATION <> ' UNASSIGN')\n" +
                    "       AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit)\n" +
                    "       AND (G_SERIAL_ASSIGN.SERIALNUM NOT IN\n" +
                    "                (SELECT SERIALNUM\n" +
                    "                   FROM INT_SN_TRANS_TMP\n" +
                    "                  WHERE (OPERATION = 'UNASSIGN') AND (BUSINESS_UNIT = :businessUnit)))\n" +
                    " UNION\n" +
                    " SELECT INT_SN_TRANS_TMP.SERIALNUM,\n" +
                    "       INT_SN_TRANS_TMP.PART_NUMBER,\n" +
                    "       INT_SN_TRANS_TMP.BUSINESS_UNIT,\n" +
                    "       INT_SN_TRANS_TMP.STORED_UID,\n" +
                    "       INT_SN_TRANS_TMP.RAW_UID,\n" +
                    "       INT_SN_TRANS_TMP.OPERATOR,\n" +
                    "       INT_SN_TRANS_TMP.OPDATETIME,\n" +
                    "       INT_SN_TRANS_TMP.WORK_ORDER,\n" +
                    "       INT_SN_TRANS_TMP.CONCATENATED_UID,\n" +
                    "       INT_SN_TRANS_TMP.LABEL_PRINTED,\n" +
                    "       INT_SN_TRANS_TMP.CUST_SERIAL_NUMBER,\n" +
                    "       INT_SN_TRANS_TMP.PROJECT,\n" +
                    "       INT_SN_TRANS_TMP.CONTRACT,\n" +
                    "       INT_SN_TRANS_TMP.CONTRACT_LINE,\n" +
                    "       INT_SN_TRANS_TMP.ASSET_ID,\n" +
                    "       INT_SN_TRANS_TMP.CUSTOMER_NUMBER,\n" +
                    "       INT_SN_TRANS_TMP.LOCATE_CODE,\n " );

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" (SELECT DECODE (COUNT (*), 0, 'F', 'T')\n" +
                    "          FROM SN_UPPER_LEVEL\n" +
                    "         WHERE     (UL_PART_NUMBER = INT_SN_TRANS_TMP.PART_NUMBER)\n" +
                    "               AND (UL_SERIAL_NUMBER = INT_SN_TRANS_TMP.SERIALNUM)\n" +
                    "               AND (BUSINESS_UNIT = INT_SN_TRANS_TMP.BUSINESS_UNIT)\n" +
                    "               AND (R_STATUS = 'A')) ");
        }
        else{
            sql.append(" (SELECT CASE WHEN COUNT (*) > 0 THEN 'F' ELSE 'T' END\n" +
                    "          FROM SN_UPPER_LEVEL\n" +
                    "         WHERE     (UL_PART_NUMBER = INT_SN_TRANS_TMP.PART_NUMBER)\n" +
                    "               AND (UL_SERIAL_NUMBER = INT_SN_TRANS_TMP.SERIALNUM)\n" +
                    "               AND (BUSINESS_UNIT = INT_SN_TRANS_TMP.BUSINESS_UNIT)\n" +
                    "               AND (R_STATUS = 'A')) ");
        }

        sql.append("           AS CONFIG_CREATED,\n" +
                    "       G_ITEM_MASTER.ITEM_TYPE,\n" +
                    "       G_ITEM_MASTER.PART_DESC\n" +
                    "  FROM INT_SN_TRANS_TMP  INT_SN_TRANS_TMP\n" +
                    "       LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n" +
                    "           ON     (INT_SN_TRANS_TMP.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" +
                    "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n" +
                    " WHERE     (INT_SN_TRANS_TMP.WORK_ORDER = :workOrder )\n" +
                    "       AND (INT_SN_TRANS_TMP.OPERATION <> 'UNASSIGN')\n" +
                    "       AND (INT_SN_TRANS_TMP.OPERATION <> ' UNASSIGN')\n" +
                    "       AND (INT_SN_TRANS_TMP.BUSINESS_UNIT = :businessUnit)\n" +
                    "       AND (   (INT_SN_TRANS_TMP.SERIALNUM IS NOT NULL)\n" +
                    "            OR (INT_SN_TRANS_TMP.SERIALNUM <> ''))\n" +
                    " ORDER BY SERIALNUM");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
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
        Criteria ca = session.createCriteria(GSerialAssign.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("workOrder", workOrder));
        List<GSerialAssign> records = (List<GSerialAssign>) ca.list();
        return records;
    }

    public List<String> getGSerailUnassigned(String workOrder, String businessUnit, String operation, Long stepOrder, Long subStepOrder, String controlMfg ){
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
}
