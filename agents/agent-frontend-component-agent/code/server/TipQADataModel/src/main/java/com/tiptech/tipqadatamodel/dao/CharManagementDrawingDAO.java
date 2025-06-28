// LINT_TAG 4B80EE49B65CB08DA0ED4E7C47032B54593371A9D28A702E906E200558B6894B
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagementDrawing;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository( value = "CharManagementDrawingDAO" )
@Transactional
public class CharManagementDrawingDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GCharManagementDrawing getCharManagementDrawing (long gCharManagementPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return querySingle(session, GCharManagementDrawing.class, queryConditionList);
    }
}
