// LINT_TAG 38B49A7AD1B1FC951999E8635E9F05BE5B3A7CD9FACD93D96480DEB7AA18C3F0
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
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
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
        Criteria cr = session.createCriteria(GtVendUse.class);
        
        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getToolNumStatus())) {
            if (req.getToolNumStatus().contains("%") || req.getToolNumStatus().contains("_")) {
                cr.add(Restrictions.like("toolNumStatus", req.getToolNumStatus()));
            } else {
                cr.add(Restrictions.eq("toolNumStatus", req.getToolNumStatus()));
            }
        }
         
        if (!StringHelper.isNullorEmpty(req.getVNumber())) {
            if (req.getVNumber().contains("%") || req.getVNumber().contains("_")) {
                cr.add(Restrictions.like("VNumber", req.getVNumber()));
            } else {
                cr.add(Restrictions.eq("VNumber", req.getVNumber()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                cr.add(Restrictions.like("poNumber", req.getPoNumber()));
            } else {
                cr.add(Restrictions.eq("poVNumber", req.getPoNumber()));
            }
        }
        if (req.getLineNumber()!=null) {
                cr.add(Restrictions.like("lineNumber", req.getLineNumber()));
            }
           if (!StringHelper.isNullorEmpty(req.getOutEmployee())) {
            if (req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")) {
                cr.add(Restrictions.like("outEmployee", req.getOutEmployee()));
            } else {
                cr.add(Restrictions.eq("outEmployee", req.getOutEmployee()));
            }
        }
        if (req.getOutDate()!=null) {
                cr.add(Restrictions.like("outDate", req.getOutDate()));
            }
        if (!StringHelper.isNullorEmpty(req.getOutLocation())) {
            if (req.getOutLocation().contains("%") || req.getOutLocation().contains("_")) {
                cr.add(Restrictions.like("outLocation", req.getOutLocation()));
            } else {
                cr.add(Restrictions.eq("outLocation", req.getOutLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getOutStockRoom())) {
            if (req.getOutStockRoom().contains("%") || req.getOutStockRoom().contains("_")) {
                cr.add(Restrictions.like("outStockRoom", req.getOutStockRoom()));
            } else {
                cr.add(Restrictions.eq("outStockRoom", req.getOutStockRoom()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInEmployee())) {
            if (req.getInEmployee().contains("%") || req.getInEmployee().contains("_")) {
                cr.add(Restrictions.like("inEmployee", req.getInEmployee()));
            } else {
                cr.add(Restrictions.eq("inEmployee", req.getInEmployee()));
            }
        }
        if (req.getInDate()!=null) {
                cr.add(Restrictions.like("inDate", req.getInDate()));
            }
        if (!StringHelper.isNullorEmpty(req.getInLocation())) {
            if (req.getInLocation().contains("%") || req.getInLocation().contains("_")) {
                cr.add(Restrictions.like("inLocation", req.getInLocation()));
            } else {
                cr.add(Restrictions.eq("inLocation", req.getInLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInStockRoom())) {
            if (req.getInStockRoom().contains("%") || req.getInStockRoom().contains("_")) {
                cr.add(Restrictions.like("inStockRoom", req.getInStockRoom()));
            } else {
                cr.add(Restrictions.eq("inStockRoom", req.getInStockRoom()));
            }
        }
        if (req.getDueDate()!=null) {
                cr.add(Restrictions.like("dueDate", req.getDueDate()));
            }
        if (req.getVendUseMtsn()!=null) {
                cr.add(Restrictions.like("vendUseMtsn", req.getVendUseMtsn()));
            }
           
        if (!StringHelper.isNullorEmpty(req.getShipperNumber())) {
            if (req.getShipperNumber().contains("%") || req.getShipperNumber().contains("_")) {
                cr.add(Restrictions.like("shipperNumber", req.getShipperNumber()));
            } else {
                cr.add(Restrictions.eq("shipperNumber", req.getShipperNumber()));
            }
           }
            
        if (req.getShipperDate()!=null) {
                cr.add(Restrictions.like("shipperDate", req.getShipperDate()));
            }
             
        if (!StringHelper.isNullorEmpty(req.getSupplierAuthDoc())) {
            if (req.getSupplierAuthDoc().contains("%") || req.getSupplierAuthDoc().contains("_")) {
                cr.add(Restrictions.like("supplierAuthDoc", req.getSupplierAuthDoc()));
            } else {
                cr.add(Restrictions.eq("supplierAuthDoc", req.getSupplierAuthDoc()));
            }
           }
        if (req.getSupplierAuthDate()!=null) {
                cr.add(Restrictions.like("supplierAuthDate", req.getSupplierAuthDate()));
            }
             if (req.getVendUseSn()!=0) {
                cr.add(Restrictions.like("custUseSn", req.getVendUseSn()));
            } 
             
        if (!StringHelper.isNullorEmpty(req.getParentToolNum())) {
            if (req.getParentToolNum().contains("%") || req.getParentToolNum().contains("_")) {
                cr.add(Restrictions.like("parentToolNum", req.getParentToolNum()));
            } else {
                cr.add(Restrictions.eq("parentToolNum", req.getParentToolNum()));
            }
           }
        if (req.getInDateCompleted()!=null) {
                cr.add(Restrictions.like("inDateCompleted", req.getInDateCompleted()));
            }
        if (!StringHelper.isNullorEmpty(req.getSiteCode())) {
            if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                cr.add(Restrictions.like("parentToolNum", req.getSiteCode()));
            } else {
                cr.add(Restrictions.eq("parentToolNum", req.getParentToolNum()));
            }
           }
        
         cr.add(Restrictions.in("businessUnit", businessUnits));
        
        //cr.add(Restrictions.eq("RStatus", "A"))
            List<GtVendUse> list =cr.list();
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
        Criteria cr = session.createCriteria(GtVendUse.class);
        //cr.add(Restrictions.eq("deptNum", DeptNum));
        cr.add(Restrictions.eq("toolNum", ToolNum));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtVendUse response = (GtVendUse) cr.uniqueResult();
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
