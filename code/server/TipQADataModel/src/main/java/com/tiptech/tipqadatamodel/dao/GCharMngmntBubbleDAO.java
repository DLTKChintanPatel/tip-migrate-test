// LINT_TAG 386ABA9187AB813375A6AA6A310E687A8A37713EADACB03AD4B93E53E57179D9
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
}
