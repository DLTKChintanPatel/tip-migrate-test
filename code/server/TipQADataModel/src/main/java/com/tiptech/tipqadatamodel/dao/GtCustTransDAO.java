// LINT_TAG 2F3FBE04FA7763A3F8515734535802BC0C3A0C0E730223FB4B4E47B009E153E8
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
         
           if (!StringHelper.isNullorEmpty(req.getToolNumStatus())) {
            if (req.getToolNumStatus().contains("%") || req.getToolNumStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumStatus", req.getToolNumStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumStatus", req.getToolNumStatus()));
            }
        }
           
        if (!StringHelper.isNullorEmpty(req.getCustomerNumber())) {
            if (req.getCustomerNumber().contains("%") || req.getCustomerNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "customerNumber", req.getCustomerNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "customerNumber", req.getCustomerNumber()));
            }
        }
        
          if (!StringHelper.isNullorEmpty(req.getOwningContract())) {
            if (req.getOwningContract().contains("%") || req.getOwningContract().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "owningContract", req.getOwningContract()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "owningContract", req.getOwningContract()));
            }
        }
          if (!StringHelper.isNullorEmpty(req.getContractAuthDoc())) {
            if (req.getContractAuthDoc().contains("%") || req.getContractAuthDoc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "contractAuthDoc", req.getContractAuthDoc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "contractAuthDoc", req.getContractAuthDoc()));
            }
        }
          
         if (req.getContractAuthDate()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "CritDate", req.getContractAuthDate()));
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
           
        if (!StringHelper.isNullorEmpty(req.getShipperAuthDoc())) {
            if (req.getShipperAuthDoc().contains("%") || req.getShipperAuthDoc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "shipperAuthDoc", req.getShipperAuthDoc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "shipperAuthDoc", req.getShipperAuthDoc()));
            }
        }
        
        if (req.getShipperAuthDate()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "shipperDate", req.getShipperAuthDate()));
        }
        
        if (!StringHelper.isNullorEmpty(req.getShipperDd250())) {
            if (req.getShipperDd250().contains("%") || req.getShipperDd250().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "shipperDd250", req.getShipperDd250()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "shipperDd250", req.getShipperDd250()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getShipperDd1149())) {
            if (req.getShipperDd1149().contains("%") || req.getShipperDd1149().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "shipperDd1149", req.getShipperDd1149()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "shipperDd1149", req.getShipperDd1149()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReceivingDocument())) {
            if (req.getReceivingDocument().contains("%") || req.getReceivingDocument().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "receivingDocument", req.getReceivingDocument()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "receivingDocument", req.getReceivingDocument()));
            }
        }
           
           if (req.getUidHdrsn()!=null) {
               conditions.add(new QueryCondition(ConditionType.LIKE, "uidHdrsn", req.getUidHdrsn()));
            } 
           
        if (!StringHelper.isNullorEmpty(req.getPostUid())) {
            if (req.getPostUid().contains("%") || req.getPostUid().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "postUid", req.getPostUid()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "postUid", req.getPostUid()));
            }
        }
            if (!StringHelper.isNullorEmpty(req.getOutEmployee())) {
            if (req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outEmployee", req.getOutEmployee()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outEmployee", req.getOutEmployee()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInEmployee())) {
            if (req.getInEmployee().contains("%") || req.getInEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inEmployee", req.getInEmployee()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inEmployee", req.getInEmployee()));
            }
        }
          if (req.getOutDate()!=null) {
              conditions.add(new QueryCondition(ConditionType.LIKE, "outDate", req.getOutDate()));
          }
          
          if (req.getInDate()!=null) {
              conditions.add(new QueryCondition(ConditionType.LIKE, "inDate", req.getInDate()));
          }
            
         if (req.getDueDate()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "dueDate", req.getDueDate()));
         }
         if (req.getCustUseInMtsn()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "custUseInMtsn", req.getCustUseInMtsn()));
         }
         if (req.getCustUseOutMtsn()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "custUseOutMtsn", req.getCustUseOutMtsn()));
         }
        if (req.getOutQty()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "outQty", req.getOutQty()));
        }
               
        if (!StringHelper.isNullorEmpty(req.getOutLocation())) {
            if (req.getOutLocation().contains("%") || req.getOutLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outLocation", req.getOutLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outLocation", req.getOutLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInLocation())) {
            if (req.getInLocation().contains("%") || req.getInLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inLocation", req.getInLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inLocation", req.getInLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getOutStockRoom())) {
            if (req.getOutStockRoom().contains("%") || req.getOutStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "outStockRoom", req.getOutStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "outStockRoom", req.getOutStockRoom()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getInStockRoom())) {
            if (req.getInStockRoom().contains("%") || req.getInStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "inStockRoom", req.getInStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inStockRoom", req.getInStockRoom()));
            }
        }
         
         if (!StringHelper.isNullorEmpty(req.getDeptNum())) {
            if (req.getDeptNum().contains("%") || req.getDeptNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "deptNum", req.getDeptNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "deptNum", req.getDeptNum()));
            }
        }
         
        if (req.getCustUseSn()!=0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "custUseSn", req.getCustUseSn()));
        }
         if (!StringHelper.isNullorEmpty(req.getIssuedToLocation())) {
            if (req.getIssuedToLocation().contains("%") || req.getIssuedToLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "issuedToLocation", req.getIssuedToLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "issuedToLocation", req.getIssuedToLocation()));

            }
        }
         
          if (req.getCustUseGroup()!=0) {
              conditions.add(new QueryCondition(ConditionType.LIKE, "custUseGroup", req.getCustUseGroup()));
          }
          
         if (!StringHelper.isNullorEmpty(req.getParentToolNum())) {
            if (req.getParentToolNum().contains("%") || req.getParentToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "parentToolNum", req.getParentToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "parentToolNum", req.getParentToolNum()));
            }
        }
         
         if (!StringHelper.isNullorEmpty(req.getProgramCode())) {
            if (req.getProgramCode().contains("%") || req.getProgramCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "programCode", req.getProgramCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "programCode", req.getProgramCode()));
            }
        }
         if (req.getContractDate()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "contractDate", req.getContractDate()));
         }
          if (!StringHelper.isNullorEmpty(req.getSendProgramNotification())) {
            if (req.getSendProgramNotification().contains("%") || req.getSendProgramNotification().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "sendProgramNotification", req.getSendProgramNotification()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "sendProgramNotification", req.getSendProgramNotification()));
            }
        }

            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

            //cr.add(Restrictions.eq("RStatus", "A"))
            List<GtCustTrans> list = queryList(GtCustTrans.class, conditions);
          System.out.println("list is geteting from db"+list);
        return list;


    
}
        
    public GtCustTrans getOutTransactions(String OutEmployee,List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "outEmployee", OutEmployee));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GtCustTrans response = querySingle(GtCustTrans.class, conditions);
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
