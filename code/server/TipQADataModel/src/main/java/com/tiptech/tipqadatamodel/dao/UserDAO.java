package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.List;
import java.util.Calendar;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Query;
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
        cr.add(Restrictions.eq("RStatus", "A"));
        List  gSkillsToEmpList =  cr.list();
        return gSkillsToEmpList;
    }
    
    public int UpdatePassword(String loginid, String password) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        Session session = sessionFactory.getCurrentSession();
        Query query=session.createQuery("update AcIds set passwd=:passwd, passwordChgDate=:passwordChgDate where loginid=:loginid");
        query.setParameter("loginid", loginid);
        query.setParameter("passwd", password);
        query.setParameter("passwordChgDate", cal.getTime());
        int rowCount=query.executeUpdate();
        return rowCount;
    }
}
