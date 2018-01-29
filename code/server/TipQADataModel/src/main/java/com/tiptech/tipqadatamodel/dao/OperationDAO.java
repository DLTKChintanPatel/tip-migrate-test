package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "OperationDAO")
@Transactional
public class OperationDAO extends BaseDAO {

    public GOperation getOperation(String operationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("RStatus", "A"));

        return (GOperation) cr.uniqueResult();
    }
    
}
