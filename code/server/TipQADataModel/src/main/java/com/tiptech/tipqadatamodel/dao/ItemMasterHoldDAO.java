package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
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

        List<GItemMasterHold> gAtlItem = cr.list();
        return gAtlItem;
    }
}
