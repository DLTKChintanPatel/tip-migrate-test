// LINT_TAG 11A72463E86AB99ED266322FB8389A8C98EA78CA497AB4A1B34554396E022F44
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GCharMngmntPartNumberRelDAO")
@Transactional
public class GCharMngmntPartNumberRelDAO extends BaseDAO{
    public List<GCharMngmntPartNumRel> getCharManagementPartNumberRelList(long gCharManagementPk) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", "A"));
        List<GCharMngmntPartNumRel> partNumberRelList = queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
        return partNumberRelList;
    }
}
