// LINT_TAG 73A8A0D68DBF2D0B2D8271AB3DAC3BFC50782AD1E782A47A9CB9069995A914A1
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubblesHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.collections.map.HashedMap;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;

@Repository(value = "CharManagementDAO")
@Transactional
public class CharManagementDAO extends BaseDAO {

    public void saveOrUpdateCharManagement(GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave, List<GCharMngmntPartNumRel> partNumbersToSave, Boolean savePartNumberRelList) {
        Session session = sessionFactory.getCurrentSession();
        saveOrUpdateCharManagement(session, charManagement, newRecord, bubblesToSave,partNumbersToSave,savePartNumberRelList);
    }

    public void saveOrUpdateCharManagement(Session session, GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave,
                                           List<GCharMngmntPartNumRel> partNumbersToSave, Boolean savePartNumberRelList) {
        GCharManagementHist charManagementHist = new GCharManagementHist();
        session.saveOrUpdate(charManagement);
        copyProperties(charManagement, charManagementHist);
        session.save(charManagementHist);
        Map<Integer,Integer> partNumberRelPkMap = new HashedMap();
        Map<Integer,GCharMngmntPartNumRel> partNumExistMap = new HashedMap();
        if (savePartNumberRelList && !isNull(partNumbersToSave) && !partNumbersToSave.isEmpty()) {
            for (GCharMngmntPartNumRel partNumberRel : partNumbersToSave) {
                partNumberRel.setgCharManagementPk(charManagement.getgCharManagementPk());
                if (partNumberRel.getgCharMngmntPartNumRelPk() > 0) {
                    partNumExistMap.put((int) partNumberRel.getgCharMngmntPartNumRelPk(), partNumberRel);
                } else {
                    long currentPk = partNumberRel.getgCharMngmntPartNumRelPk();
                    partNumberRel.setgCharMngmntPartNumRelPk(0);
                    session.saveOrUpdate(partNumberRel);
                    partNumberRelPkMap.put((int) currentPk, (int) partNumberRel.getgCharMngmntPartNumRelPk());
                }
            }
            List<GCharMngmntPartNumRel> existingPartNumRel = getPartNumRelRecords(session,charManagement.getgCharManagementPk());
            if (!isNull(existingPartNumRel) && !existingPartNumRel.isEmpty()) {
                for (GCharMngmntPartNumRel  partNumberRel : existingPartNumRel) {
                    if (partNumExistMap.containsKey(partNumberRel.getgCharMngmntPartNumRelPk())) {
                        session.saveOrUpdate(partNumExistMap.get(partNumberRel.getgCharMngmntPartNumRelPk()));
                    } else {
                        session.delete(partNumberRel);
                    }
                }
            }
        }
        if (!isNull(bubblesToSave) && !bubblesToSave.isEmpty()) {
            for (GCharMngmntBubbles bubble : bubblesToSave) {
                if (newRecord) {
                    bubble.setgCharManagementPk(charManagement.getgCharManagementPk());
                }
                if (partNumberRelPkMap.containsKey(bubble.getMappedFieldRelPk())) {
                    bubble.setMappedFieldRelPk(partNumberRelPkMap.get(bubble.getMappedFieldRelPk()));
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

    public List<GCharMngmntPartNumRel> getPartNumRelRecords(Session session, long gCharManagementPk) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
    }
}

