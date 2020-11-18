// LINT_TAG 21B9AEEE052564FD6EF9E459A4DA39FD681FA5FC2C1D34BAE857D47B23B69E9E

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.DbVersionInfo;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GSetupDAO")
@Transactional
public class GSetupDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GSetup getGSetup(String menuHeading) {
        Session session = sessionFactory.getCurrentSession();
        return getGSetup(session, menuHeading);
    }
    
    public GSetup getGSetup(Session session, String menuHeading) {
        Criteria cr = session.createCriteria(GSetup.class)
                .add(Restrictions.eq("menuHeading", menuHeading))
        .addOrder(Order.desc("gsetupSn"))
        .setMaxResults(1);
        
        GSetup result = (GSetup) cr.uniqueResult();
        if (result != null) {
            DbVersionInfo versionInfo = new DbVersionInfo();
            result.setDbVersionInfo(versionInfo.getDatabaeVersionInfo(session));
        }
        return result;
    }
    
    public List<GSetup> getGSetupHist() {
        Session session = sessionFactory.getCurrentSession();
        
        DbVersionInfo versionInfo = new DbVersionInfo();
        String vi = versionInfo.getDatabaeVersionInfo(session);
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSetup> criteria = builder.createQuery(GSetup.class);
        Root<GSetup> root = criteria.from(GSetup.class);
        
        criteria.orderBy(builder.desc(root.get("gsetupSn")));
        
        List<GSetup> result = session.createQuery(criteria).getResultList();
        
        for(GSetup item : result) {
            item.setDbVersionInfo(vi);
        }
        
        return result;
    }
    
    public void saveGSetup(Session session, GSetup gSetup) {
        session.saveOrUpdate(gSetup);
    }
    
}
