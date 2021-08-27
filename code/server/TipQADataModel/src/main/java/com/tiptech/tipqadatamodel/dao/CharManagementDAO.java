// LINT_TAG 53E0FE67FCD3A87B892CAD32DA99DEB7843F9C4747609D4299D89EFAD2612C0D
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubblesHist;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "CharManagementDAO")
@Transactional
public class CharManagementDAO extends BaseDAO {

    public void saveOrUpdateCharManagement(GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave) {
        Session session = sessionFactory.getCurrentSession();
        saveOrUpdateCharManagement(session, charManagement, newRecord, bubblesToSave);
    }

    public void saveOrUpdateCharManagement(Session session, GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave) {
        GCharManagementHist charManagementHist = new GCharManagementHist();
        session.saveOrUpdate(charManagement);
        copyProperties(charManagement, charManagementHist);
        session.save(charManagementHist);
        if (!isNull(bubblesToSave) && !bubblesToSave.isEmpty()) {
            for (GCharMngmntBubbles bubble : bubblesToSave) {
                if (newRecord) {
                    bubble.setgCharManagementPk(charManagement.getgCharManagementPk());
                }
                saveOrUpdateBubble(session, bubble);
            }
        }
     }

     public void saveOrUpdateBubble(Session session, GCharMngmntBubbles bubble) {
         GCharMngmntBubblesHist bubbleHist = new GCharMngmntBubblesHist();
         session.saveOrUpdate(bubble);
         copyProperties(bubble, bubbleHist);
         session.save(bubbleHist);
     }

    public GCharManagement getCharManagementRecord(String drawingNo, String drawingRev, String partNumber,
                                                   String partRevision, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingNo", drawingNo));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingRev", drawingRev));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, GCharManagement.class, queryConditionList);
    }

    public GCharManagement getCharManagementRecordByPk(long gCharManagementPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return querySingle(session, GCharManagement.class, queryConditionList);
    }

    public List<GCharManagement> getCharManagementList(String drawingNo, String drawingRev, String partNumber, String rStatus,
                                                       String businessUnit, int limit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        if(!StringHelper.isNullorEmpty(drawingNo)){
            if(drawingNo.contains("%") || drawingNo.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "drawingNo", drawingNo));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingNo", drawingNo));
            }
        }
        if(!StringHelper.isNullorEmpty(drawingRev)){
            if(drawingRev.contains("%") || drawingRev.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "drawingRev", drawingRev));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingRev", drawingRev));
            }
        }
        if(!StringHelper.isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                queryConditionList.add(new QueryCondition(ConditionType.LIKE, "partNumber", partNumber));
            }else{
                queryConditionList.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
            }
        }
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "rStatus", rStatus));
        if (limit > 0) {
            return queryList(GCharManagement.class, queryConditionList, session, limit);
        } else {
            return queryList(GCharManagement.class, queryConditionList, session);
        }
    }
}

