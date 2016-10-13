package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.sql.SQLException;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "BusinessUnitDAO")
@Transactional
public class BusinessUnitDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    DateUtils dateUtils;    

    public AcIdsBum getAcIdsBum(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIdsBum.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        AcIdsBum acIdsBum = (AcIdsBum) cr.uniqueResult();
        return acIdsBum;
    }

    public AcIds getAcIds(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginId));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;

    }
    
    public AcIds getLoginAlias(String alias) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginidAlias", alias));
        cr.add(Restrictions.eq("RStatus", "A"));
        AcIds acIds = (AcIds) cr.uniqueResult();
        return acIds;        
    }

    public GBusinessUnit getGBusinessUnit(String businessUnit) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GBusinessUnit gBusinessUnit = (GBusinessUnit) cr.uniqueResult();
        return gBusinessUnit;
    }
    
    public List<GBusinessUnit> getGBusinessUnitChildren(String parentUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBusinessUnit.class);
        cr.add(Restrictions.eq("parentBu", parentUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GBusinessUnit> children = cr.list();
        return children;
    }
    
    public void setLoginSuccess(String loginid, Boolean success) throws SQLException {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(AcIds.class);
        cr.add(Restrictions.eq("loginid", loginid));
        AcIds acIds = (AcIds) cr.uniqueResult();
        if (success) {
            acIds.setFailedLogins(0L);
            acIds.setLastLoggedInDate(dateUtils.getCurrentDBDate());
        } else {
            acIds.setFailedLogins(acIds.getFailedLogins() + 1);
        }
        session.update(acIds);
//        Session session = sessionFactory.getCurrentSession();
//        StringBuilder sb = new StringBuilder(200);
//
//        sb.append("update AcIds");
//        sb.append(" set lastLoggedInDate=:lastLoggedInDate, failedLogins=:failedLogins ");
//        sb.append(" where loginid=:loginid");
//
//        Query query = session.createQuery(sb.toString());
//        query.setParameter("lastLoggedInDate", dateUtils.getDateTime());
//        query.setParameter("failedLogins", 0L); // cast it to Long 
//        query.setParameter("loginid", loginid);
//        query.executeUpdate();
    }
}
