// LINT_TAG BA393CCBBEA38F729985C246B71304FC899EDC969E2778AEE339622ABE3E313E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnBomLower;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository(value = "SnBomLowerDAO")
@Transactional
public class SnBomLowerDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public SnBomLower getSnBomLowerByPartNumber(String llPartNumber, String businessUnit) {
        SnBomLower snBomLower = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnBomLower.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("llPartNumber", llPartNumber));
        List<SnBomLower> snBomLowerList = cr.list();
        if ((snBomLowerList.size() > 0)) {
            snBomLower = snBomLowerList.get(0);
        }
        return snBomLower;
    }
}
