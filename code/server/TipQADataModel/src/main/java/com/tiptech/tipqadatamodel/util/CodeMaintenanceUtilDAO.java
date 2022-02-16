// LINT_TAG 80492F037748E7F1B9B41928724F129BCAC92E7C0A5382E05000914D290537F7
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CodeMaintenanceUtilDAO")
@Transactional
public class CodeMaintenanceUtilDAO extends BaseDAO {
    
    @Autowired
    SessionFactory sessionFactory;
    
    public <T> T querySingleCode(Class<T> domain, String propertyName, Object propertyValue, Object businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return querySingle(domain, conditions);
    }
    
    public <T> List<T> queryCode(Class<T> domain, String propertyName, Object propertyValue, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, propertyName, propertyValue));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        
        List<T> result = queryList(domain, conditions);
        return result;
    }
    
    public <T> List<T> queryCodeWithCompositeKeyField(Class<T> domain, String propertyName, Object propertyValue, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(domain);
        cr.add(Restrictions.eq(propertyName, propertyValue));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        return cr.list();
    }
}
