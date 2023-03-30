// LINT_TAG B25B22576D5D20C6B6C081518F175AAAEBD164FD8641C7BE9E53596F58C5B27D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtToolUseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransUseInfoObj;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author CSD5595
 */
@Repository(value = "GtToolUseDAO")
@Transactional
public class GtToolUseDAO extends BaseDAO{
    
       public List<GtToolUse> getInTransactions (List<String> businessUnits, GtToolUseRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolUse.class);
        
        if (!isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
          
       if (!isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        
        if (!isNullorEmpty(req.getToolNumStatus())) {
            if (req.getToolNumStatus().contains("%") || req.getToolNumStatus().contains("_")) {
                cr.add(Restrictions.like("toolNumStatus", req.getToolNumStatus()));
            } else {
                cr.add(Restrictions.eq("toolNumStatus", req.getToolNumStatus()));
            }
        }
         
        if (!isNullorEmpty(req.getOutEmployee())) {
            if (req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")) {
                cr.add(Restrictions.like("outEmployee", req.getOutEmployee()));
            } else {
                cr.add(Restrictions.eq("outEmployee", req.getOutEmployee()));
            }
        }
        if (!isNullorEmpty(req.getInEmployee())) {
            if (req.getInEmployee().contains("%") || req.getInEmployee().contains("_")) {
                cr.add(Restrictions.like("inEmployee", req.getInEmployee()));
            } else {
                cr.add(Restrictions.eq("inEmployee", req.getInEmployee()));
            }
        }
        if (req.getOutDate()!=null) {
                cr.add(Restrictions.like("outDate", req.getOutDate()));
            }
         if (req.getInDate()!=null) {
                cr.add(Restrictions.like("inDate", req.getInDate()));
            }
         if (req.getDueDate()!=null) {
                cr.add(Restrictions.like("dueDate", req.getDueDate()));
            }
         if (req.getToolUseInMtsn()!=null) {
                cr.add(Restrictions.like("toolUseInMtsn", req.getToolUseInMtsn()));
            } 
         if (req.getToolUseOutMtsn()!=null) {
                cr.add(Restrictions.like("toolUseOutMtsn", req.getToolUseOutMtsn()));
            } 
         if (!isNullorEmpty(req.getWorkOrder())) {
            if (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                cr.add(Restrictions.like("workOrder", req.getWorkOrder()));
            } else {
                cr.add(Restrictions.eq("workOrder", req.getWorkOrder()));
            }
        }
        if (req.getOutQty()!=null) {
                cr.add(Restrictions.like("outQty", req.getOutQty()));
            } 
         if (!isNullorEmpty(req.getOutLocation())) {
            if (req.getOutLocation().contains("%") || req.getOutLocation().contains("_")) {
                cr.add(Restrictions.like("outLocation", req.getOutLocation()));
            } else {
                cr.add(Restrictions.eq("outLocation", req.getOutLocation()));
            }
        }
        if (!isNullorEmpty(req.getInLocation())) {
            if (req.getInLocation().contains("%") || req.getInLocation().contains("_")) {
                cr.add(Restrictions.like("inLocation", req.getInLocation()));
            } else {
                cr.add(Restrictions.eq("inLocation", req.getInLocation()));
            }
        }
         if (!isNullorEmpty(req.getOutStockRoom())) {
            if (req.getOutStockRoom().contains("%") || req.getOutStockRoom().contains("_")) {
                cr.add(Restrictions.like("outStockRoom", req.getOutStockRoom()));
            } else {
                cr.add(Restrictions.eq("outStockRoom", req.getOutStockRoom()));
            }
        }
        if (!isNullorEmpty(req.getInStockRoom())) {
            if (req.getInStockRoom().contains("%") || req.getInStockRoom().contains("_")) {
                cr.add(Restrictions.like("inStockRoom", req.getInStockRoom()));
            } else {
                cr.add(Restrictions.eq("inStockRoom", req.getInStockRoom()));
            }
        }
        if (!isNullorEmpty(req.getProject())) {
            if (req.getProject().contains("%") || req.getProject().contains("_")) {
                cr.add(Restrictions.like("project", req.getProject()));
            } else {
                cr.add(Restrictions.eq("project", req.getProject()));
            }
        }
         if (!isNullorEmpty(req.getDeptNum())) {
            if (req.getDeptNum().contains("%") || req.getDeptNum().contains("_")) {
                cr.add(Restrictions.like("deptNum", req.getDeptNum()));
            } else {
                cr.add(Restrictions.eq("deptNum", req.getDeptNum()));
            }
        }
        if (req.getToolUseSn()!=0) {
                cr.add(Restrictions.like("toolUseSn", req.getToolUseSn()));
            }
        
          if (!isNullorEmpty(req.getIssuedToLocation())) {
            if (req.getIssuedToLocation().contains("%") || req.getIssuedToLocation().contains("_")) {
                cr.add(Restrictions.like("issuedToLocation", req.getIssuedToLocation()));
            } else {
                cr.add(Restrictions.eq("issuedToLocation", req.getIssuedToLocation()));
            }
        }
         if (req.getToolUseGroup()!=0) {
                cr.add(Restrictions.like("toolUseGroup", req.getToolUseGroup()));
            }
         
          if (!isNullorEmpty(req.getParentToolNum())) {
            if (req.getParentToolNum().contains("%") || req.getParentToolNum().contains("_")) {
                cr.add(Restrictions.like("parentToolNum", req.getParentToolNum()));
            } else {
                cr.add(Restrictions.eq("parentToolNum", req.getParentToolNum()));
            }
        }
         if (!isNullorEmpty(req.getFactoryCode())) {
            if (req.getFactoryCode().contains("%") || req.getFactoryCode().contains("_")) {
                cr.add(Restrictions.like("factoryCode", req.getFactoryCode()));
            } else {
                cr.add(Restrictions.eq("factoryCode", req.getFactoryCode()));
            }
        }
         if (!isNullorEmpty(req.getWorkCenter())) {
            if (req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")) {
                cr.add(Restrictions.like("workCenter", req.getWorkCenter()));
            } else {
                cr.add(Restrictions.eq("workCenter", req.getWorkCenter()));
            }
        }
          if (!isNullorEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                cr.add(Restrictions.like("programCode", req.getProgramCode()));
            } else {
                cr.add(Restrictions.eq("programCode", req.getProgramCode()));
            }
        }
         if (!isNullorEmpty(req.getContract())) {
            if (req.getContract().contains("%") || req.getContract().contains("_")) {
                cr.add(Restrictions.like("contract", req.getContract()));
            } else {
                cr.add(Restrictions.eq("contract", req.getContract()));
            }
        }
          if (!isNullorEmpty(req.getGtStatusCode())) {
            if (req.getGtStatusCode().contains("%") || req.getGtStatusCode().contains("_")) {
                cr.add(Restrictions.like("gtStatusCode", req.getGtStatusCode()));
            } else {
                cr.add(Restrictions.eq("gtStatusCode", req.getGtStatusCode()));
            }
        }
        
        
           cr.add(Restrictions.in("businessUnit", businessUnits));
        
        //cr.add(Restrictions.eq("RStatus", "A"))
        List<GtToolUse> list =cr.list();
          System.out.println("list is geteting from db"+list);
        return list;
    
    }
    public GtToolUse getInTransactions(String ToolNum,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolUse.class);
        cr.add(Restrictions.eq("toolNum", ToolNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtToolUse response = (GtToolUse) cr.uniqueResult();
        return response;
    }
       
    public GtToolUse getGtToolUse(String toolNum, String gType, String toolNumStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtToolUse> criteria = builder.createQuery(GtToolUse.class);
        Root<GtToolUse> root = criteria.from(GtToolUse.class);
        
        criteria.select(root).where(
            builder.equal(root.get("toolNum"), toolNum),
            builder.equal(root.get("gtype"), gType),
            builder.equal(root.get("toolNumStatus"), toolNumStatus),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        GtToolUse gtToolUse = session.createQuery(criteria).uniqueResult();
        return gtToolUse;
    } 
    
    public GtToolUse getGtToolUse(long gtToolUsePk){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtToolUse> criteria = builder.createQuery(GtToolUse.class);
        Root<GtToolUse> root = criteria.from(GtToolUse.class);
        
        criteria.select(root).where(
            builder.equal(root.get("gtToolUsePk"), gtToolUsePk)
        );
        GtToolUse gtToolUse = session.createQuery(criteria).uniqueResult();
        return gtToolUse;
    }
         
    public void saveOrUpdateInTransactions(GtToolUse gtToolUse, boolean isNewRecord) throws Exception {
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtToolUse);
            } else {
                session.update(gtToolUse);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            e.printStackTrace();
            throw e;
        }
    }
    
    public void saveOrUpdateToolUseAndMaster(GtToolUse gtToolUse, GtMaster gtMaster) throws Exception {
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.update(gtToolUse);
            session.update(gtMaster);
            GtMasterHist gtMasterHist = new GtMasterHist();
            PropertyHelper.copyProperties(gtMaster, gtMasterHist);
            session.save(gtMasterHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public boolean checkGtStatusUsageMode(String toolNum, String businessUnit, List<String> businessUnitList) throws SQLException {
        boolean canUse = true;
        Date currentDate = dateUtils.getCurrentUTCDate();
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT GT_STATUS.PREVENT_MOD_USAGE, GT_MASTER.TOOL_NUM FROM GT_MASTER GT_MASTER \n");
        sql.append(" LEFT JOIN GT_STATUS GT_STATUS ON (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE) AND (GT_STATUS.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" WHERE ((GT_MASTER.TOOL_NUM = :toolNum ) \n");
        sql.append(" AND ((GT_MASTER.CAL_DUE_DATE is not null AND GT_MASTER.CAL_DUE_DATE < :currentDate ) OR (GT_STATUS.PREVENT_MOD_USAGE = 'T'))");
        sql.append(" AND (GT_MASTER.BUSINESS_UNIT = :businessUnit ))");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("toolNum", toolNum);
        query.setParameter("currentDate", currentDate);
        List<Object[]> queryResult = query.list();
        
        if(queryResult != null && queryResult.size() > 0) {
            canUse = false;
        }
        
        return canUse;
    }
         
    public boolean saveOrUpdateRecordToolUsages(GtMasterUsage gtMasterUsage, GtMaster gtMaster) {
        Transaction tx = null;
        Boolean isSuccess = false;
        GtMasterHist gtMasterHist = new GtMasterHist();
        
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            PropertyHelper.copyProperties(gtMaster, gtMasterHist);
            session.saveOrUpdate(gtMasterUsage);
            session.saveOrUpdate(gtMaster);
            session.saveOrUpdate(gtMasterHist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            throw e; 
        } finally {
            session.close();
        }
        
        return isSuccess;
    }

    public boolean saveOrUpdateAssetUsageRecord(GtMasterUsage gtMasterUsage) {
        Transaction tx = null;
        Boolean isSuccess = false;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gtMasterUsage);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }

        return isSuccess;
    }
    
    
    
    public long getGtToolUsePk(String toolNum, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(3000);
        
        sql.append(" select GT_TOOL_USE_PK ");
        sql.append(" FROM GT_TOOL_USE   ");
        sql.append(" WHERE BUSINESS_UNIT IN (:businessUnitList)  ");
        sql.append(" AND TOOL_NUM = (:toolNum)  ");
        sql.append(" AND TOOL_NUM_STATUS = 'O'; ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(toolNum)){
            query.setParameter("toolNum", toolNum);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        long queryResponse = ((Number)query.uniqueResult()).longValue();
        return queryResponse;
    }
    
    public void saveOrUpdateIssuedToUpdate(GtToolUse gtToolUse, GtToolUse gtToolUseNew, GtMaster gtMaster, GtMasterHist oldGtMaster) throws Exception{
        Transaction tx = null;
        
        ZNextId zNextIdStepSn = null;
        zNextIdStepSn = getNext("GT_TOOL_USE", gtToolUseNew.getBusinessUnit(), "TOOL_USE_SN");
        gtToolUseNew.setToolUseSn(zNextIdStepSn.getNextId());
        
        zNextIdStepSn = null;
        zNextIdStepSn = getNext("GT_TOOL_USE", gtToolUseNew.getBusinessUnit(), "TOOL_USE_GROUP");
        gtToolUseNew.setToolUseGroup(zNextIdStepSn.getNextId());
        
        Session session = sessionFactory.openSession();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            session.update(gtToolUse);
            session.save(gtToolUseNew);
            session.save(oldGtMaster);
            session.update(gtMaster);
            GtMasterHist gtMasterHist = new GtMasterHist();
            PropertyHelper.copyProperties(gtMaster, gtMasterHist);
            session.save(gtMasterHist);
            tx.commit();
            session.close();
        } catch (Exception e){
            if(tx != null){
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<GtTransUseInfoObj> getGtToolUseForTranferIn(String toolNum,String businessUnit, String inToolType, String inStockRoom , List<String> businessUnitList, String requestingEmployee, String locationCode){
        StringBuilder sql = new StringBuilder(3000);
        sql.append("SELECT GT_TRANS_USE.TOOL_NUM, ");
        sql.append("GT_TRANS_USE.GTYPE, ");
        sql.append("GT_TRANS_USE.TOOL_NUM_STATUS, ");
        sql.append("GT_TRANS_USE.OUT_EMPLOYEE, ");
        sql.append("GT_TRANS_USE.OUT_DATE, ");
        sql.append("GT_TRANS_USE.OUT_LOCATION, ");
        sql.append("GT_TRANS_USE.OUT_STOCK_ROOM, ");
        sql.append("GT_TRANS_USE.OUT_QTY, ");
        sql.append("GT_TRANS_USE.TRANS_USE_OUT_MTSN, ");
        sql.append("GT_TRANS_USE.IN_EMPLOYEE, ");
        sql.append("GT_TRANS_USE.IN_DATE, ");
        sql.append("GT_TRANS_USE.IN_LOCATION, ");
        sql.append("GT_TRANS_USE.IN_STOCK_ROOM, ");
        sql.append("GT_TRANS_USE.IN_QTY, ");
        sql.append("GT_TRANS_USE.TRANS_USE_IN_MTSN, ");
        sql.append("GT_TRANS_USE.TRANS_USE_SN, ");
        sql.append("GT_TRANS_USE.TOOL_USE_GROUP, ");
        sql.append("GT_TRANS_USE.BUSINESS_UNIT, ");
        sql.append("GT_TRANS_USE.OUT_TOOL_TYPE, ");
        sql.append("GT_TRANS_USE.IN_TOOL_TYPE, ");
        sql.append("GT_TRANS_USE.PARENT_TOOL_NUM, ");
        sql.append("GT_TRANS_USE.GT_TRANS_USE_PK, ");
        sql.append("GT_TRANS_USE.GT_STATUS_CODE, ");
        sql.append("GT_TRANS_USE.IN_PRIMARY_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.IN_SECONDARY_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.IN_ALTERNATE_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.IN_PRIMARY_GT_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.IN_SECONDARY_GT_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.IN_ALTERNATE_GT_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_PRIMARY_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_SECONDARY_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_ALTERNATE_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_PRIMARY_GT_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_SECONDARY_GT_LOC_CONTACT, ");
        sql.append("GT_TRANS_USE.OUT_ALTERNATE_GT_LOC_CONTACT, ");
        sql.append("       GT_MASTER.TOOL_NUM_DESC,\n");
        sql.append("       GT_MASTER.PART_NUMBER,\n" );
        sql.append("       GT_MASTER.PART_REVISION,\n" +
                "       GT_MASTER.CAL_DUE_DATE,\n" +
                "       GT_MASTER.UNIT_OF_MEASURE,\n" +
                "       GT_MASTER.LOCATION,\n" +
                "       GT_MASTER.LAST_CAL_DATE,\n" +
                "       GT_MASTER.TEST_STATION_NUM,\n" +
                "       (SELECT PART_DESC\n" +
                "          FROM G_ITEM_MASTER\n" +
                "         WHERE     PART_NUMBER = GT_MASTER.PART_NUMBER\n" +
                "               AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:buList)))\n" +
                "           AS PART_DESC,\n" +
                "       (SELECT FIRSTNAME\n" +
                "          FROM AC_IDS\n" +
                "         WHERE LOGINID = GT_TRANS_USE.OUT_EMPLOYEE)\n" +
                "           AS FIRSTNAME,\n" +
                "       (SELECT LASTNAME\n" +
                "          FROM AC_IDS\n" +
                "         WHERE LOGINID = GT_TRANS_USE.OUT_EMPLOYEE)\n" +
                "           AS LASTNAME,\n" +
                "       (SELECT DEPT_NUM\n" +
                "          FROM AC_IDS_BUM\n" +
                "         WHERE LOGINID = GT_TRANS_USE.OUT_EMPLOYEE AND BUSINESS_UNIT = :businessUnit)\n" +
                "           AS DEPTNUM,\n" +
                "       (SELECT COUNT (*)\n" +
                "          FROM gt_prevent_maintenance\n" +
                "         WHERE     tool_num = gt_master.tool_num\n" +
                "               AND pm_type = 'Interval'\n" +
                "               AND BUSINESS_UNIT = :businessUnit)\n" +
                "           AS PM_Interval_count,\n" +
                "        GT_MASTER.LOCATION_CODE \n" +
                "  FROM GT_MASTER  GT_MASTER\n" +
                "       LEFT JOIN GT_TRANS_USE GT_TRANS_USE\n" +
                "           ON     (GT_MASTER.TOOL_NUM = GT_TRANS_USE.TOOL_NUM)\n" +
                "              AND (GT_MASTER.BUSINESS_UNIT = GT_TRANS_USE.BUSINESS_UNIT)\n" +
                " WHERE     (GT_TRANS_USE.IN_TOOL_TYPE = :inToolType)\n" +
                "       AND (GT_TRANS_USE.IN_STOCK_ROOM = :inStockRoom)\n" +
                "       AND GT_TRANS_USE.BUSINESS_UNIT = :businessUnit \n" +
                "       AND (GT_TRANS_USE.TOOL_NUM_STATUS = 'O')\n" +
                "       AND GT_MASTER.R_STATUS = 'A' " );
                if(!isNullorEmpty(requestingEmployee)){
                    if(requestingEmployee.contains("%") || requestingEmployee.contains("_")){
                        sql.append(" AND GT_TRANS_USE.OUT_EMPLOYEE like :requestingEmployee ");
                    }
                    else{
                        sql.append(" AND GT_TRANS_USE.OUT_EMPLOYEE = :requestingEmployee ");
                    }
                }
                if(!isNullorEmpty(toolNum)){
                    if(toolNum.contains("%") || toolNum.contains("_")){
                        sql.append(" AND GT_TRANS_USE.TOOL_NUM like :toolNum ");
                    }
                    else{
                        sql.append(" AND GT_TRANS_USE.TOOL_NUM = :toolNum ");
                    }
                }
                sql.append(" ORDER BY GT_TRANS_USE.TOOL_NUM ASC \n");
                
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!isNullorEmpty(toolNum)){
            query.setParameter("toolNum", toolNum);
        }
        if(!isNullorEmpty(requestingEmployee)){
            query.setParameter("requestingEmployee", requestingEmployee);
        }
        if(!isNullorEmpty(locationCode)){
            query.setParameter("locationCode", locationCode);
        }
        query.setParameterList("buList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("inToolType", inToolType);
        query.setParameter("inStockRoom", inStockRoom);

        List<Object[]> queryResult = query.list();
        List<GtTransUseInfoObj> transactionList = new ArrayList<>();
        for(Object[] element : queryResult){
            GtTransUseInfoObj record = new GtTransUseInfoObj(element);
            transactionList.add(record);
        }
        
        return transactionList;
    }
}

