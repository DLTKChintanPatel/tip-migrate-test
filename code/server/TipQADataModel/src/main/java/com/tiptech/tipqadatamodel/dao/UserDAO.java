package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class UserDAO extends BaseDAO {

    public List<GSkillsToEmp> getGSkillsToEmpList(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GSkillsToEmp.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("rStatus", "A"));
        List  gSkillsToEmpList =  cr.list();
        return gSkillsToEmpList;
    }
}
