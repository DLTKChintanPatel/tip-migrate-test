//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationCustomPopup;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "OperationCustomPopupDAO" )
@Transactional
public class OperationCustomPopupDAO extends BaseDAO{
    
    public GOperationCustomPopup getOperationCustomPopup(String operationCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationCustomPopup.class);

        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GOperationCustomPopup) cr.uniqueResult();
    }
}
