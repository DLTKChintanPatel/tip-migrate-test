// LINT_TAG 686A72EEDC38CA12E2C055BA5A3DD94CCDBDB7FD1613EB065DE1CFAB52EFF622
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GItemMasterHoldAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ItemMasterHoldDAO")
@Transactional
public class ItemMasterHoldDAO extends BaseDAO {
    
    public GItemMasterHold getItemMasterOnHold(String partNumber, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("select G_ITEM_MASTER_HOLD.* from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) ");
        sb.append("and (BUSINESS_UNIT in :businessUnits) ");
        sb.append("and (PART_IS_ON_HOLD = 'T')");
        sb.append("and HOLDSN = (select Max(HOLDSN) from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) and (BUSINESS_UNIT in :businessUnits)) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(GItemMasterHold.class);
        query.setParameter("partNumber", partNumber);        
        query.setParameterList("businessUnits", businessUnits);                
      
        GItemMasterHold gItemMasterHold = (GItemMasterHold) query.uniqueResult();
        return gItemMasterHold;
    }    
    
    public List<GItemMasterHold> getItemMasterHoldList(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "holdsn"));
        List<GItemMasterHold> gAtlItem = queryList(GItemMasterHold.class, conditions, orders, session);
        return gAtlItem;
    }
    
    public List<GItemMasterHoldAudit> getItemMasterHoldAuditList(long holdsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "holdsn", holdsn));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        List<GItemMasterHoldAudit> gItemHoldAuditList = queryList(GItemMasterHoldAudit.class, conditions, session);
        return gItemHoldAuditList;
    }
    
    public GItemMasterHold getItemMasterHoldRecord(long holdsn, String businessUnit, long GItemMasterHoldPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "holdsn", holdsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "gItemMasterHoldPk", GItemMasterHoldPk));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GItemMasterHold gItemHold = querySingle(session, GItemMasterHold.class, conditions);
        return gItemHold;
    }
    
    public void saveOrUpdateItemMasterHold(GItemMasterHold gItemMasterHold, boolean isRecordNew) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            GItemMasterHoldAudit audit = new GItemMasterHoldAudit();
            
            if (isRecordNew) {
                ZNextId transactNext = getNext("G_ITEM_MASTER_HOLD", gItemMasterHold.getBusinessUnit(), "HOLDSN");
                gItemMasterHold.setHoldsn(transactNext.getNextId());
                session.save(gItemMasterHold);
                BeanUtils.copyProperties(gItemMasterHold, audit);
            } else {
                session.update(gItemMasterHold);
                BeanUtils.copyProperties(gItemMasterHold, audit);
            }
            session.save(audit);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
}
