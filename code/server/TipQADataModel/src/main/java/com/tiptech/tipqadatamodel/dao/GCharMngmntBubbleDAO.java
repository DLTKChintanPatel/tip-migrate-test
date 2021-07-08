// LINT_TAG 50A441B19B157A1F2E574C5F52630C76B9622F0B14424CE29895732FFBDED3C9
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;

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
        if (!isNull(bubbleList) && !bubbleList.isEmpty()) {
            bubbleList.stream().forEach(bubble -> {
                try {
                    if(!isNull(bubble.getBubbleLocation())){
                        bubble.setBubbleLocationString(StringHelper.clobToString(bubble.getBubbleLocation()));
//                        bubble.setBubbleLocation(null);
                    }
                } catch (Exception e) {
                    logger.error("Exception occurred when preparing bubble locating string from clob.", e);
                }
            });
        }
        return bubbleList;
    }
}
