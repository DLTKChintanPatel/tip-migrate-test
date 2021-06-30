// LINT_TAG F593CE523FED56F29ED5F120B38FF227CE19F459142B15B95BBD7F8D6D66034F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtRepair;
import com.tiptech.tipqadatamodel.domain.GtRepairExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtRepairRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtRepairDAO")
@Transactional
public class GtRepairDAO extends BaseDAO{
     @Autowired
    private SessionFactory sessionFactory;

    public List<GtRepair> getToolRepair(List<String> businessUnits, GtRepairRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairHrs())) {
            if (req.getRepairHrs().contains("%") || req.getRepairHrs().contains("_")) {
                cr.add(Restrictions.like("repairHrs", req.getRepairHrs()));
            } else {
                cr.add(Restrictions.eq("repairHrs", req.getRepairHrs()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                cr.add(Restrictions.like("repairCode", req.getRepairCode()));
            } else {
                cr.add(Restrictions.eq("repairCode", req.getRepairCode()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLoginid())) {
            if (req.getLoginid().contains("%") || req.getLoginid().contains("_")) {
                cr.add(Restrictions.like("loginid", req.getLoginid()));
            } else {
                cr.add(Restrictions.eq("loginid", req.getLoginid()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getRepairedBy())) {
            if (req.getRepairedBy().contains("%") || req.getRepairedBy().contains("_")) {
                cr.add(Restrictions.like("repairedBy", req.getRepairedBy()));
            } else {
                cr.add(Restrictions.eq("repairedBy", req.getRepairedBy()));
            }
        }
        
        if (req.getRepairSn()!=0) {
                cr.add(Restrictions.like("repairSn", req.getRepairSn()));
            }

        if (req.getNcsn()!= null) {
            cr.add(Restrictions.like("ncsn", req.getNcsn()));
        }

        if (req.getRepairStartDate()!= null) {
            cr.add(Restrictions.eq("repairStartDate", req.getRepairStartDate()));
        }

        if (req.getRepairEndDate()!= null) {
            cr.add(Restrictions.eq("repairEndDate", req.getRepairEndDate()));
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        
         if (!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                cr.add(Restrictions.like("workOrder", req.getWorkOrder()));
            } else {
                cr.add(Restrictions.eq("workOrder", req.getWorkOrder()));
            }
        }
          if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        
          if (!StringHelper.isNullorEmpty(req.getPurchaseOrder())) {
            if (req.getPurchaseOrder().contains("%") || req.getPurchaseOrder().contains("_")) {
                cr.add(Restrictions.like("purchaseOrder", req.getPurchaseOrder()));
            } else {
                cr.add(Restrictions.eq("purchaseOrder", req.getPurchaseOrder()));
            }
        }

          if (!StringHelper.isNullorEmpty(req.getNcRequired())) {
            if (req.getNcRequired().contains("%") || req.getNcRequired().contains("_")) {
                cr.add(Restrictions.like("ncRequired", req.getNcRequired()));
            } else {
                cr.add(Restrictions.eq("ncRequired", req.getNcRequired()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getReplaceAction())) {
            cr.add(Restrictions.eq("replaceAction", req.getReplaceAction()));
        }
            
        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            cr.add(Restrictions.eq("RStatus", req.getRStatus()));
        }
        
           
        
        List<GtRepair> list = cr.list();
        return list;

    }

    public List<GtRepair> getToolRepairList(List<String> businessUnits, GtRepairRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT GTR.TOOL_NUM, \n");
        sql.append(" GTR.REPAIR_START_DATE, \n");
        sql.append(" GTR.REPAIR_HRS, \n");
        sql.append(" GTR.REPAIR_END_DATE, \n");
        sql.append(" GTR.REPAIR_COST, \n");
        sql.append(" GTR.REPAIR_CODE, \n");
        sql.append(" GTR.LOGINID, \n");
        sql.append(" GTR.REPAIR_MTSN, \n");
        sql.append(" GTR.NCSN, \n");
        sql.append(" GTR.REPAIRED_BY, \n");
        sql.append(" GTR.REPAIR_SN, \n");
        sql.append(" GTR.BUSINESS_UNIT, \n");
        sql.append(" GTR.WORK_ORDER, \n");
        sql.append(" GTR.ATTACHMENT_GRP, \n");
        sql.append(" GTR.GTYPE, \n");
        sql.append(" GTR.REPLACE_BY_TOOL_NUM, \n");
        sql.append(" GTR.PURCHASE_ORDER, \n");
        sql.append(" GTR.NC_REQUIRED, \n");
        sql.append(" GTR.REPLACE_ACTION, \n");
        sql.append(" GTR.GT_REPAIR_PK, \n");
        sql.append(" GTR.R_STATUS, \n");
        sql.append(" GTM.CATEGORY \n");
        sql.append("FROM GT_REPAIR GTR \n");
        sql.append("LEFT JOIN GT_MASTER GTM \n");
        sql.append("    ON (GTR.TOOL_NUM = GTM.TOOL_NUM) \n");
        sql.append("    AND (GTR.BUSINESS_UNIT = GTM.BUSINESS_UNIT) \n");
        sql.append("WHERE 1=1 \n");
        sql.append("AND GTR.BUSINESS_UNIT IN :businessUnits \n");

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                sql.append(" AND (GTR.TOOL_NUM LIKE :toolNum) \n" );
            } else {
                sql.append(" AND (GTR.TOOL_NUM = :toolNum) \n"  );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            if (req.getWorkOrder().contains("%") || req.getWorkOrder().contains("_")) {
                sql.append(" AND (GTR.WORK_ORDER LIKE :workOrder) \n" );
            } else {
                sql.append(" AND (GTR.WORK_ORDER = :workOrder) \n"  );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairHrs())) {
            if (req.getRepairHrs().contains("%") || req.getRepairHrs().contains("_")) {
                sql.append(" AND (GTR.REPAIR_HRS LIKE :repairHrs) \n" );
            } else {
                sql.append(" AND (GTR.REPAIR_HRS = :repairHrs) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            if (req.getRepairCode().contains("%") || req.getRepairCode().contains("_")) {
                sql.append(" AND (GTR.REPAIR_CODE LIKE :repairCode) \n" );
            } else {
                sql.append(" AND (GTR.REPAIR_CODE = :repairCode) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLoginid())) {
            if (req.getLoginid().contains("%") || req.getLoginid().contains("_")) {
                sql.append(" AND (GTR.LOGINID LIKE :loginid) \n" );
            } else {
                sql.append(" AND (GTR.LOGINID = :loginid) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairedBy())) {
            if (req.getRepairedBy().contains("%") || req.getRepairedBy().contains("_")) {
                sql.append(" AND (GTR.REPAIRED_BY LIKE :repairedBy) \n" );
            } else {
                sql.append(" AND (GTR.REPAIRED_BY = :repairedBy) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryCode())) {
            if (req.getCategoryCode().contains("%") || req.getCategoryCode().contains("_")) {
                sql.append(" AND (GTM.CATEGORY LIKE :categoryCode) \n" );
            } else {
                sql.append(" AND (GTM.CATEGORY = :categoryCode) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPurchaseOrder())) {
            if (req.getPurchaseOrder().contains("%") || req.getPurchaseOrder().contains("_")) {
                sql.append(" AND (GTR.PURCHASE_ORDER LIKE :purchaseOrder) \n" );
            } else {
                sql.append(" AND (GTR.PURCHASE_ORDER = :purchaseOrder) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReplaceByToolNum())) {
            if (req.getReplaceByToolNum().contains("%") || req.getReplaceByToolNum().contains("_")) {
                sql.append(" AND (GTR.REPLACE_BY_TOOL_NUM LIKE :replacedByToolNum) \n" );
            } else {
                sql.append(" AND (GTR.REPLACE_BY_TOOL_NUM = :replacedByToolNum) \n" );
            }
        }
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                sql.append(" AND (GTR.GTYPE LIKE :gtype) \n" );
            } else {
                sql.append(" AND (GTR.GTYPE = :gtype) \n" );
            }
        }

        if (req.getRepairStartDate()!= null) {
            sql.append(" AND (GTR.REPAIR_START_DATE = :repairStartDate) \n" );
        }
        if (req.getRepairEndDate()!= null) {
            sql.append(" AND (GTR.REPAIR_END_DATE = :repairEndDate) \n" );
        }
        if (req.getRepairCost()!= null) {
            sql.append(" AND (GTR.REPAIR_COST = :repairCost) \n" );
        }
        if (req.getNcsn()!= null) {
            sql.append(" AND (GTR.NCSN = :ncsn) \n" );
        }

        if (!StringHelper.isNullorEmpty(req.getNcRequired())) {
            sql.append(" AND (GTR.NC_REQUIRED = :ncRequired) \n" );
        }
        if (!StringHelper.isNullorEmpty(req.getReplaceAction())) {
            sql.append(" AND (GTR.REPLACE_ACTION = :replaceAction) \n" );
        }
        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            sql.append(" AND (GTR.R_STATUS = :rStatus) \n" );
        }

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnits", businessUnits);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }
        if (!StringHelper.isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());
        }
        if (!StringHelper.isNullorEmpty(req.getRepairHrs())) {
            query.setParameter("repairHrs", req.getRepairHrs());
        }
        if (!StringHelper.isNullorEmpty(req.getRepairCode())) {
            query.setParameter("repairCode", req.getRepairCode());
        }
        if (!StringHelper.isNullorEmpty(req.getLoginid())) {
            query.setParameter("loginid", req.getLoginid());
        }
        if (!StringHelper.isNullorEmpty(req.getRepairedBy())) {
            query.setParameter("repairedBy", req.getRepairedBy());
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryCode())) {
            query.setParameter("categoryCode", req.getCategoryCode());
        }
        if (!StringHelper.isNullorEmpty(req.getPurchaseOrder())) {
            query.setParameter("purchaseOrder", req.getPurchaseOrder());
        }
        if (!StringHelper.isNullorEmpty(req.getReplaceByToolNum())) {
            query.setParameter("replacedByToolNum", req.getReplaceByToolNum());
        }
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            query.setParameter("gtype", req.getGtype());
        }
        if (req.getRepairStartDate()!= null) {
            query.setParameter("repairStartDate", req.getRepairStartDate());
        }
        if (req.getRepairEndDate()!= null) {
            query.setParameter("repairEndDate", req.getRepairEndDate());
        }
        if (req.getRepairCost()!= null) {
            query.setParameter("repairCost", req.getRepairCost());
        }
        if (req.getNcsn()!= null) {
            query.setParameter("ncsn", req.getNcsn());
        }
        if (!StringHelper.isNullorEmpty(req.getNcRequired())) {
            query.setParameter("ncRequired", req.getNcRequired());
        }
        if (!StringHelper.isNullorEmpty(req.getReplaceAction())) {
            query.setParameter("replaceAction", req.getReplaceAction());
        }
        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            query.setParameter("rStatus", req.getRStatus());
        }

        List<Object[]> qlist = query.list();
        List<GtRepair> result = new ArrayList<>();
        for ( Object item[] : qlist ) {
            GtRepair gtRepair = new GtRepair(item);
            result.add(gtRepair);
        }

        return result;
    }
    
    public GtRepair getToolRepair(String toolNum, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }
    
    public GtRepair getToolRepair(long repairSn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("repairSn", repairSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }
    
    public GtRepairExt getToolExt(long repairSn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepairExt.class);
        cr.add(Restrictions.eq("repairSn", repairSn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepairExt response = (GtRepairExt) cr.uniqueResult();
        return response;
    }
    
    /*public GtRepair duplicateToolRepair(String toolCriticalityCode, List<String> businessUnits) {
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtRepair.class);
        cr.add(Restrictions.eq("toolCriticalityCode", toolCriticalityCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtRepair response = (GtRepair) cr.uniqueResult();
        return response;
    }*/

    public long saveOrUpdateToolRepair(GtRepair gtRepair, Boolean isIsNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextIdNonconform = null;
        if(gtRepair.getRepairSn()== 0 && isIsNew){
            zNextIdNonconform = getNext("GT_REPAIR", gtRepair.getBusinessUnit(), "REPAIR_SN");
            gtRepair.setRepairSn(zNextIdNonconform.getNextId());
        }
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isIsNew) {
                session.save(gtRepair);
            } else {
                session.update(gtRepair);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return gtRepair.getRepairSn();
    }

    public void deleteAssetCriticalityCode(GtRepair repair) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(repair);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    
    
    
    
}
