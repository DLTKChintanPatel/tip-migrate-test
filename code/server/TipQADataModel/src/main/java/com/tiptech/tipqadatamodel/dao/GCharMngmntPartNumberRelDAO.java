// LINT_TAG C69B64EE78C41FDCC27EEFC4A6EF6AE280141CAB895CB557399A1BCC4E47B070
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
    public List<GCharMngmntPartNumRel> getCharManagementPartNumberRelList(long gCharManagementPkList) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "gCharManagementPk", gCharManagementPkList));
        List<GCharMngmntPartNumRel> partNumberRelList = queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
        return partNumberRelList;
    }
}
