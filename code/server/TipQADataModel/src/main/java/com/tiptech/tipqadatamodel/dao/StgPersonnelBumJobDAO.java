package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.StgPersonnelBumJob;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository(value = "StgPersonnelBumJobDAO")
public class StgPersonnelBumJobDAO extends BaseDAO{

    public List<StgPersonnelBumJob> getStgPersonnelBumJobList(String businessUnit, String personnelId) {
        Session session = sessionFactory.openSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        String transType[] = {"A", "U", "D"};
        conditions.add(new QueryCondition(ConditionType.IN, "transType", Arrays.asList(transType)));
        List<StgPersonnelBumJob> stgPersonnelBumList = queryList(StgPersonnelBumJob.class, conditions, session);

        session.close();
        return  stgPersonnelBumList;
    }
}
