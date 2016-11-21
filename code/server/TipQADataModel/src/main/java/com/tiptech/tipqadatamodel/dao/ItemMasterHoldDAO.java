package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ItemMasterHoldDAO")
@Transactional
public class ItemMasterHoldDAO extends BaseDAO {
    
    public GItemMasterHold getItemMasterOnHold(String partNumber, String businessUnit, String masterBusinessUnit ) {

        StringBuilder sb = new StringBuilder(1024);
        sb.append("select * from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) ");
        sb.append("and (BUSINESS_UNIT in (:CBU, :MBU)) ");
        sb.append("and (PART_IS_ON_HOLD = 'T')");
        sb.append("and HOLDSN = (Select Max(HOLDSN) from G_ITEM_MASTER_HOLD ");
        sb.append("where (PART_NUMBER = :partNumber) and (BUSINESS_UNIT in (:CBU, :MBU))) ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GItemMasterHold.class);
        query.setParameter("partNumber", partNumber);        
        query.setParameter("CBU", businessUnit);
        if ((masterBusinessUnit == null) || ("".equals(masterBusinessUnit))) {
            query.setParameter("MBU", "");
        } else {
            query.setParameter("MBU", masterBusinessUnit);
        }                    
      
        GItemMasterHold gItemMasterHold = (GItemMasterHold) query.uniqueResult();
        return gItemMasterHold;
    }    
}
