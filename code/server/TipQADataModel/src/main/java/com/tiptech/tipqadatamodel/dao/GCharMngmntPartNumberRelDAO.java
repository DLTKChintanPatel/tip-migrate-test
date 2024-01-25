// LINT_TAG 4FC0AA3A307EDBB6F8A35827E812CEDE8C6A601AEF9B4B10783CC139CB575ADF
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
    public List<GCharMngmntPartNumRel> getCharManagementActivePartNumberRelList(List<Long> gCharManagementPkList) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "gCharManagementPk", gCharManagementPkList));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", "A"));
        List<GCharMngmntPartNumRel> partNumberRelList = queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
        return partNumberRelList;
    }
}
