// LINT_TAG 9EA4A018F991142C2FC420BCA646C57086DB49B982D7D5565BB3B31189FFAE6C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "GCharMngmntBubbleDAO")
@Transactional
public class GCharMngmntBubbleDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger( CharManagementDAO.class );

    public List<GCharMngmntBubbles> getCharManagementBubbles(long gCharManagementPk, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", "A"));
        List<GCharMngmntBubbles> bubbleList = queryList(GCharMngmntBubbles.class, queryConditionList, session);
        return bubbleList;
    }
    public List<GCharMngmntBubbles> getCharManagementBubblesList(List<Long> gCharManagementPkList, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "gCharManagementPk", gCharManagementPkList));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", "A"));
        List<GCharMngmntBubbles> bubbleList = queryList(GCharMngmntBubbles.class, queryConditionList, session);
        return bubbleList;
    }
}
