package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GItemMasterHoldAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ItemMasterHoldDAO")
@Transactional
public class ItemMasterHoldDAO extends BaseDAO {
    
    public GItemMasterHold getItemMasterOnHold(String partNumber, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append("select * from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) ");
        sb.append("and (BUSINESS_UNIT in :businessUnits) ");
        sb.append("and (PART_IS_ON_HOLD = 'T')");
        sb.append("and HOLDSN = (select Max(HOLDSN) from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) and (BUSINESS_UNIT in :businessUnits)) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GItemMasterHold.class);
        query.setParameter("partNumber", partNumber);        
        query.setParameterList("businessUnits", businessUnits);                
      
        GItemMasterHold gItemMasterHold = (GItemMasterHold) query.uniqueResult();
        return gItemMasterHold;
    }    
    
    public List<GItemMasterHold> getItemMasterHoldList(String partNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GItemMasterHold.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.addOrder(Order.desc("holdsn"));

        List<GItemMasterHold> gAtlItem = cr.list();
        return gAtlItem;
    }
    
    public List<GItemMasterHoldAudit> getItemMasterHoldAuditList(long holdsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GItemMasterHoldAudit.class);
        cr.add(Restrictions.eq("holdsn", holdsn));
        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GItemMasterHoldAudit> gItemHoldAuditList = cr.list();
        return gItemHoldAuditList;
    }
    
    public GItemMasterHold getItemMasterHoldRecord(long holdsn, String businessUnit, long GItemMasterHoldPk){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GItemMasterHold.class);
        cr.add(Restrictions.eq("holdsn", holdsn));
        cr.add(Restrictions.eq("gItemMasterHoldPk", GItemMasterHoldPk));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        GItemMasterHold gItemHold = (GItemMasterHold) cr.uniqueResult();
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
