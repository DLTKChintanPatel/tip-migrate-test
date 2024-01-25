// LINT_TAG 6EF1E229B2BA7FE2578D99A568581BE6A352D3C991BC7660D3FCC5420D814AF1

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.DbVersionInfo;

import java.util.ArrayList;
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

import static java.util.Objects.isNull;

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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "menuHeading", menuHeading));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "gsetupSn"));

        List<GSetup> result = queryList(GSetup.class, conditions, orders, session, 1);
        if (!isNull(result) && result.size() > 0) {
            DbVersionInfo versionInfo = new DbVersionInfo();
            result.get(0).setDbVersionInfo(versionInfo.getDatabaeVersionInfo(session));
            return result.get(0);
        }
        return null;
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
