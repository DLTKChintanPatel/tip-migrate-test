// LINT_TAG 3EDC7B1D5A64570E3EEA4F6C4F38393421DE9656F1EE83F825F541D5C715A66E
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "TemperatureControlledMaterialDAO")
@Transactional
public class TemperatureControlledMaterialDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public List<ImSetup> getImSetupRevisionList(List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        List<ImSetup> response = queryList(ImSetup.class, conditions);
        response.sort((ImSetup u1, ImSetup u2) -> (u2.getRevision() - u1.getRevision()) < 0 ? -1 : 1);
        return response;
    }

    public ImSetup getImSetupByRevision(long revision, List<String> buList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        return querySingle(ImSetup.class, conditions);
    }
    
    public long getMaxImSetupRevision(String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXSN FROM IM_SETUP WHERE BUSINESS_UNIT = :bu ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXSN", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        Long max = (Long)query.uniqueResult();
        return max == null ? 0L : max;
    }

}
