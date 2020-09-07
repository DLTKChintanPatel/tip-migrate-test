// LINT_TAG A665CE6EAB114C6E6E29AFC30453136ED38D7E6E92AE60FCDBDAB81E9BE92AFA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCustTrans;
import com.tiptech.tipqadatamodel.domain.GtCustTransResDTO;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtCustTransRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.Query;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

@Repository(value = "GtCustTransDAO")
@Transactional
public class GtCustTransDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
        public List<GtCustTrans> getOutTransactions (List<String> businessUnits, GtCustTransRequestDTO req) {

        Session session=sessionFactory.getCurrentSession();
            System.out.println("session is creted "+session);
       
            Criteria cr = session.createCriteria(GtCustTrans.class);
     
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
         
           if (!StringHelper.isNullorEmpty(req.getToolNumStatus())) {
            if (req.getToolNumStatus().contains("%") || req.getToolNumStatus().contains("_")) {
                cr.add(Restrictions.like("toolNumStatus", req.getToolNumStatus()));
            } else {
                cr.add(Restrictions.eq("toolNumStatus", req.getToolNumStatus()));
            }
        }
           
        if (!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            if (req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
                cr.add(Restrictions.like("customerNumber", req.getCustomerNumber()));
            } else {
                cr.add(Restrictions.eq("customerNumber", req.getCustomerNumber()));
            }
        }
        
          if (!StringHelper.isNullorEmpty(req.getOwningContract())) {
            if (req.getOwningContract().contains("%") || req.getOwningContract().contains("_")) {
                cr.add(Restrictions.like("owningContract", req.getOwningContract()));
            } else {
                cr.add(Restrictions.eq("owningContract", req.getOwningContract()));
            }
        }
          if (!StringHelper.isNullorEmpty(req.getContractAuthDoc())) {
            if (req.getContractAuthDoc().contains("%") || req.getContractAuthDoc().contains("_")) {
                cr.add(Restrictions.like("contractAuthDoc", req.getContractAuthDoc()));
            } else {
                cr.add(Restrictions.eq("contractAuthDoc", req.getContractAuthDoc()));
            }
        }
          
         if (req.getContractAuthDate()!=null) {
                cr.add(Restrictions.like("CritDate", req.getContractAuthDate()));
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
           
        if (!StringHelper.isNullorEmpty(req.getShipperAuthDoc())) {
            if (req.getShipperAuthDoc().contains("%") || req.getShipperAuthDoc().contains("_")) {
                cr.add(Restrictions.like("shipperAuthDoc", req.getShipperAuthDoc()));
            } else {
                cr.add(Restrictions.eq("shipperAuthDoc", req.getShipperAuthDoc()));
            }
        }
        
        if (req.getShipperAuthDate()!=null) {
                cr.add(Restrictions.like("shipperDate", req.getShipperAuthDate()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getShipperDd250())) {
            if (req.getShipperDd250().contains("%") || req.getShipperDd250().contains("_")) {
                cr.add(Restrictions.like("shipperDd250", req.getShipperDd250()));
            } else {
                cr.add(Restrictions.eq("shipperDd250", req.getShipperDd250()));
            }
        }
        
           if (!StringHelper.isNullorEmpty(req.getShipperDd1149())) {
            if (req.getShipperDd1149().contains("%") || req.getShipperDd1149().contains("_")) {
                cr.add(Restrictions.like("shipperDd1149", req.getShipperDd1149()));
            } else {
                cr.add(Restrictions.eq("shipperDd1149", req.getShipperDd1149()));
            }
        }
           if (!StringHelper.isNullorEmpty(req.getReceivingDocument())) {
            if (req.getReceivingDocument().contains("%") || req.getReceivingDocument().contains("_")) {
                cr.add(Restrictions.like("receivingDocument", req.getReceivingDocument()));
            } else {
                cr.add(Restrictions.eq("receivingDocument", req.getReceivingDocument()));
            }
        }
           
           if (req.getUidHdrsn()!=null) {
                cr.add(Restrictions.like("uidHdrsn", req.getUidHdrsn()));
            } 
           
        if (!StringHelper.isNullorEmpty(req.getPostUid())) {
            if (req.getPostUid().contains("%") || req.getPostUid().contains("_")) {
                cr.add(Restrictions.like("postUid", req.getPostUid()));
            } else {
                cr.add(Restrictions.eq("postUid", req.getPostUid()));
            }
        }
            if (!StringHelper.isNullorEmpty(req.getOutEmployee())) {
            if (req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")) {
                cr.add(Restrictions.like("outEmployee", req.getOutEmployee()));
            } else {
                cr.add(Restrictions.eq("outEmployee", req.getOutEmployee()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInEmployee())) {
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
         if (req.getCustUseInMtsn()!=null) {
                cr.add(Restrictions.like("custUseInMtsn", req.getCustUseInMtsn()));
            }
         if (req.getCustUseOutMtsn()!=null) {
                cr.add(Restrictions.like("custUseOutMtsn", req.getCustUseOutMtsn()));
            }
        if (req.getOutQty()!=null) {
                cr.add(Restrictions.like("outQty", req.getOutQty()));
            }
               
        if (!StringHelper.isNullorEmpty(req.getOutLocation())) {
            if (req.getOutLocation().contains("%") || req.getOutLocation().contains("_")) {
                cr.add(Restrictions.like("outLocation", req.getOutLocation()));
            } else {
                cr.add(Restrictions.eq("outLocation", req.getOutLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInLocation())) {
            if (req.getInLocation().contains("%") || req.getInLocation().contains("_")) {
                cr.add(Restrictions.like("inLocation", req.getInLocation()));
            } else {
                cr.add(Restrictions.eq("inLocation", req.getInLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getOutStockRoom())) {
            if (req.getOutStockRoom().contains("%") || req.getOutStockRoom().contains("_")) {
                cr.add(Restrictions.like("outStockRoom", req.getOutStockRoom()));
            } else {
                cr.add(Restrictions.eq("outStockRoom", req.getOutStockRoom()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getInStockRoom())) {
            if (req.getInStockRoom().contains("%") || req.getInStockRoom().contains("_")) {
                cr.add(Restrictions.like("inStockRoom", req.getInStockRoom()));
            } else {
                cr.add(Restrictions.eq("inStockRoom", req.getInStockRoom()));
            }
        }
         
         if (!StringHelper.isNullorEmpty(req.getDeptNum())) {
            if (req.getDeptNum().contains("%") || req.getDeptNum().contains("_")) {
                cr.add(Restrictions.like("deptNum", req.getDeptNum()));
            } else {
                cr.add(Restrictions.eq("deptNum", req.getDeptNum()));
            }
        }
         
        if (req.getCustUseSn()!=0) {
                cr.add(Restrictions.like("custUseSn", req.getCustUseSn()));
            } 
         if (!StringHelper.isNullorEmpty(req.getIssuedToLocation())) {
            if (req.getIssuedToLocation().contains("%") || req.getIssuedToLocation().contains("_")) {
                cr.add(Restrictions.like("issuedToLocation", req.getIssuedToLocation()));
            } else {
                cr.add(Restrictions.eq("issuedToLocation", req.getIssuedToLocation()));
            }
        }
         
          if (req.getCustUseGroup()!=0) {
                cr.add(Restrictions.like("custUseGroup", req.getCustUseGroup()));
            } 
          
         if (!StringHelper.isNullorEmpty(req.getParentToolNum())) {
            if (req.getParentToolNum().contains("%") || req.getParentToolNum().contains("_")) {
                cr.add(Restrictions.like("parentToolNum", req.getParentToolNum()));
            } else {
                cr.add(Restrictions.eq("parentToolNum", req.getParentToolNum()));
            }
        }
         
         if (!StringHelper.isNullorEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                cr.add(Restrictions.like("programCode", req.getProgramCode()));
            } else {
                cr.add(Restrictions.eq("programCode", req.getProgramCode()));
            }
        }
         if (req.getContractDate()!=null) {
                cr.add(Restrictions.like("contractDate", req.getContractDate()));
            }
          if (!StringHelper.isNullorEmpty(req.getSendProgramNotification())) {
            if (req.getSendProgramNotification().contains("%") || req.getSendProgramNotification().contains("_")) {
                cr.add(Restrictions.like("sendProgramNotification", req.getSendProgramNotification()));
            } else {
                cr.add(Restrictions.eq("sendProgramNotification", req.getSendProgramNotification()));
            }
        }
          
     cr.add(Restrictions.in("businessUnit", businessUnits));
        
        //cr.add(Restrictions.eq("RStatus", "A"))
            List<GtCustTrans> list =cr.list();
          System.out.println("list is geteting from db"+list);
        return list;


    
}
        
    public GtCustTrans getOutTransactions(String OutEmployee,List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCustTrans.class);
        //cr.add(Restrictions.eq("deptNum", DeptNum));
        cr.add(Restrictions.eq("outEmployee", OutEmployee));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GtCustTrans response = (GtCustTrans) cr.uniqueResult();
        return response;
    }
    
        
        public List<GtCustTransResDTO> getGtCustTransList(GtCustTransRequestDTO req,List<String> businessUnits){
        Session session = sessionFactory.openSession();
        List<GtCustTransResDTO> responseList=new ArrayList<GtCustTransResDTO>();
        StringBuilder custTransQuery = new StringBuilder(); 
         custTransQuery.append("Select master,trans from GtMaster master,GtCustTrans trans where master.toolNum=trans.toolNum ");
        if(!StringHelper.isNullorEmpty(req.getToolNum())){
            custTransQuery .append(" and master.toolNum=:toolNum");
        }
            Query query=session.createQuery(custTransQuery.toString());
            //NativeQuery query = session.createNativeQuery(custTransQuery.toString());
        if(!StringHelper.isNullorEmpty(req.getToolNum())){
            query.setParameter("toolNum", req.getToolNum());
        }
        
        List<Object[]> custTransList=query.getResultList();
        
        if(custTransList!=null  && custTransList.size() > 0){
            for(Object[] ob:custTransList){
                GtCustTransResDTO resDto=new GtCustTransResDTO(); 
                GtMaster master=(GtMaster)ob[0];                   
                GtCustTrans trans=(GtCustTrans)ob[1];
                PropertyHelper.copyProperties(master, resDto);
                PropertyHelper.copyProperties(trans, resDto);
                responseList.add(resDto);
            }
        }
      return responseList;
  }  
        
    public void saveOrUpdateOutTransactions(GtCustTrans gtCustTrans, boolean isNewRecord) throws Exception {
        if(gtCustTrans.getGtCustTransPk() == 0 ){
            ZNextId zNextIdSn = null;
            if (gtCustTrans.getCustUseSn() == 0) {
                zNextIdSn = getNext("GT_CUST_TRANS", gtCustTrans.getBusinessUnit(), "CUST_USE_SN");
                gtCustTrans.setCustUseSn(zNextIdSn.getNextId());
            }
            ZNextId zNextIdGroupSn = null;
            if (gtCustTrans.getCustUseGroup() == 0) {
                zNextIdGroupSn = getNext("GT_CUST_TRANS", gtCustTrans.getBusinessUnit(), "CUST_USE_GROUP");
                gtCustTrans.setCustUseGroup(zNextIdGroupSn.getNextId());
            }
        }
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtCustTrans);
            } else {
                session.update(gtCustTrans);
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
       
    public GtCustTrans getCustTransByPk(long gtCustTransPk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtCustTrans.class, gtCustTransPk);
    }

    public GtCustTrans getCustTrans(String toolNum, List<String> buList, String toolNumStatus) {

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtCustTrans> criteria = builder.createQuery(GtCustTrans.class);
        Root<GtCustTrans> root = criteria.from(GtCustTrans.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("toolNum"), toolNum));
        predicates.add(builder.equal(root.get("toolNumStatus"), toolNumStatus));
        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GtCustTrans> rlist = session.createQuery(criteria).getResultList();
        GtCustTrans retval = null;
        if (!rlist.isEmpty()) {
            retval = rlist.get(0);
        }
        return retval;
    }
}
