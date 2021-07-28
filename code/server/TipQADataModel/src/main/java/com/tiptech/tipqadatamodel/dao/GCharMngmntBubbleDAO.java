// LINT_TAG 3E64E90C690A8C0623C384C75A546234E658EF9FB7AD559EFAFD76CEF3F87F95
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;

@Repository(value = "GCharMngmntBubbleDAO")
@Transactional
public class GCharMngmntBubbleDAO extends BaseDAO{

    final static Logger logger = LogManager.getLogger( CharManagementDAO.class );

    public List<GCharMngmntBubbleResultDTO> getCharManagementBubbles(long gCharManagementPk, String businessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", "A"));
        List<GCharMngmntBubbles> bubbleList = queryList(GCharMngmntBubbles.class, queryConditionList, session);
        List<GCharMngmntBubbleResultDTO> result = new ArrayList<>();
        if (!isNull(bubbleList) && !bubbleList.isEmpty()) {
            bubbleList.stream().forEach(bubble -> {
                try {
                    GCharMngmntBubbleResultDTO bubbleResult = new GCharMngmntBubbleResultDTO();
                    BeanUtils.copyProperties(bubble, bubbleResult);
                    bubbleResult.setBubbleLocation(null);
                    bubbleResult.setBubbleText(null);
                    bubbleResult.setCharDimProperties(null);
                    if(!isNull(bubble.getBubbleLocation())){
                        bubbleResult.setBubbleLocationString(StringHelper.clobToString(bubble.getBubbleLocation()));
                    }
                    if(!isNull(bubble.getBubbleText())){
                        bubbleResult.setBubbleTextString(StringHelper.clobToString(bubble.getBubbleText()));
                    }
                    if(!isNull(bubble.getCharDimProperties())){
                        bubbleResult.setCharDimPropertiesString(StringHelper.clobToString(bubble.getCharDimProperties()));
                    }
                    result.add(bubbleResult);
                } catch (Exception e) {
                    logger.error("Exception occurred when preparing bubble locating string from clob.", e);
                }
            });
        }
        return result;
    }
}
