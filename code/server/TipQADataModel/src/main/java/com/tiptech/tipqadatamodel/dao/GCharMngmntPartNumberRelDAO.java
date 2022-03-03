// LINT_TAG 57390918E01A5501F4FA49607F9DEA2B58812F8B5653E9D127B94DD2987D69F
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
        List<GCharMngmntPartNumRel> partNumberRelList = queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
        return partNumberRelList;
    }
}
