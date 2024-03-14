// LINT_TAG 7DCD86CA487A5EC38C4D9353AEEC729766554C942020FA69C92F2D923BA36DDA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtVendUse;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtVendUseRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author CSD5595
 */
@Repository(value="GtVendUseDAO")
@Transactional
public class GtVendUseDAO extends BaseDAO{

    @Autowired
    private SessionFactory   sessionFactory;
;

    public List<GtVendUse> getVendUse(List<String> businessUnits, GtVendUseRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getToolNumStatus())) {
            if (req.getToolNumStatus().contains("%") || req.getToolNumStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumStatus", req.getToolNumStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumStatus", req.getToolNumStatus()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getVNumber())) {
            if (req.getVNumber().contains("%") || req.getVNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "VNumber", req.getVNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", req.getVNumber()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "poNumber", req.getPoNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "poVNumber", req.getPoNumber()));
            }
        }
        if (req.getLineNumber()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "lineNumber", req.getLineNumber()));
            }
           if (!StringHelper.isNullorEmpty(req.getOutEmployee())) {
            if (req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outEmployee", req.getOutEmployee()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outEmployee", req.getOutEmployee()));
            }
        }
        if (req.getOutDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "outDate", req.getOutDate()));
            }
        if (!StringHelper.isNullorEmpty(req.getOutLocation())) {
            if (req.getOutLocation().contains("%") || req.getOutLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outLocation", req.getOutLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outLocation", req.getOutLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getOutStockRoom())) {
            if (req.getOutStockRoom().contains("%") || req.getOutStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outStockRoom", req.getOutStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outStockRoom", req.getOutStockRoom()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInEmployee())) {
            if (req.getInEmployee().contains("%") || req.getInEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inEmployee", req.getInEmployee()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inEmployee", req.getInEmployee()));
            }
        }
        if (req.getInDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "inDate", req.getInDate()));
            }
        if (!StringHelper.isNullorEmpty(req.getInLocation())) {
            if (req.getInLocation().contains("%") || req.getInLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inLocation", req.getInLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inLocation", req.getInLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInStockRoom())) {
            if (req.getInStockRoom().contains("%") || req.getInStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inStockRoom", req.getInStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inStockRoom", req.getInStockRoom()));
            }
        }
        if (req.getDueDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "dueDate", req.getDueDate()));
            }
        if (req.getVendUseMtsn()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "vendUseMtsn", req.getVendUseMtsn()));
            }

        if (!StringHelper.isNullorEmpty(req.getShipperNumber())) {
            if (req.getShipperNumber().contains("%") || req.getShipperNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "shipperNumber", req.getShipperNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "shipperNumber", req.getShipperNumber()));
            }
           }

        if (req.getShipperDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "shipperDate", req.getShipperDate()));
            }

        if (!StringHelper.isNullorEmpty(req.getSupplierAuthDoc())) {
            if (req.getSupplierAuthDoc().contains("%") || req.getSupplierAuthDoc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "supplierAuthDoc", req.getSupplierAuthDoc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "supplierAuthDoc", req.getSupplierAuthDoc()));
            }
           }
        if (req.getSupplierAuthDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "supplierAuthDate", req.getSupplierAuthDate()));
            }
             if (req.getVendUseSn()!=0) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "custUseSn", req.getVendUseSn()));
            }

        if (!StringHelper.isNullorEmpty(req.getParentToolNum())) {
            if (req.getParentToolNum().contains("%") || req.getParentToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "parentToolNum", req.getParentToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "parentToolNum", req.getParentToolNum()));
            }
           }
        if (req.getInDateCompleted()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "inDateCompleted", req.getInDateCompleted()));
            }
        if (!StringHelper.isNullorEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "parentToolNum", req.getSiteCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "parentToolNum", req.getParentToolNum()));
            }
           }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

            List<GtVendUse> list = queryList(GtVendUse.class, conditions, session);
          System.out.println("list is geteting from db"+list);
        return list;

    }

    public GtVendUse getVendUse(String toolNum, List<String> buList, String toolNumStatus) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtVendUse> criteria = builder.createQuery(GtVendUse.class);
        Root<GtVendUse> root = criteria.from(GtVendUse.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("toolNum"), toolNum));
        predicates.add(builder.equal(root.get("toolNumStatus"), toolNumStatus));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtVendUse> rlist = session.createQuery(criteria).getResultList();
        GtVendUse retval = null;
        if (!rlist.isEmpty()) {
            retval = rlist.get(0);
        }
        return retval;
    }

     public GtVendUse getVendUse(String ToolNum,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", ToolNum));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GtVendUse response = querySingle(session, GtVendUse.class, conditions);
        return response;
    }

     public void saveOrUpdateVendUse(GtVendUse gtVendUse, boolean isNewRecord) throws Exception {
        ZNextId zNextId = null;
        if (gtVendUse.getVendUseSn()== 0) {
            zNextId = getNext("GT_VEND_USE", gtVendUse.getBusinessUnit(), "VEND_USE_SN");
            gtVendUse.setVendUseSn(zNextId.getNextId());
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtVendUse);
            } else {
                session.update(gtVendUse);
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
    }

    public GtVendUse getVendUseByPk(long gtVendUsePk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtVendUse.class, gtVendUsePk);
    }

}
