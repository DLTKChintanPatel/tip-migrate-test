// LINT_TAG 1702D90941216ACE356B25ECCF948E2E5EF320EB07F2A01A7D61356F0A7123F0
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubblesHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.collections.map.HashedMap;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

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

    public GCharManagement getCharManagementRecord(String drawingNo, String drawingRev, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingNo", drawingNo));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "drawingRev", drawingRev));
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
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT\n");
        if(limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append("TOP(:maxRecordCount) \n");
        }
        sql.append("g.*\n");
        sql.append("FROM G_CHAR_MANAGEMENT g\n");
        if(!StringHelper.isNullorEmpty(partNumber)){
            sql.append("LEFT JOIN G_CHAR_MNGMNT_PART_NUM_REL gpr\n");
            sql.append("ON g.G_CHAR_MANAGEMENT_PK = gpr.G_CHAR_MANAGEMENT_PK\n");
            sql.append("WHERE\n");

            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append("gpr.PART_NUMBER LIKE :partNumber\n");
            }else{
                sql.append("gpr.PART_NUMBER = :partNumber\n");
            }
        } else {
            sql.append("WHERE 1 == 1\n");
        }
        if(!StringHelper.isNullorEmpty(drawingNo)){
            sql.append("AND\n");
            if(drawingNo.contains("%") || drawingNo.contains("_")){
                sql.append("g.DRAWING_NO LIKE :drawingNo\n");
            }else{
                sql.append("g.DRAWING_NO = :drawingNo\n");
            }
        }
        if(!StringHelper.isNullorEmpty(drawingRev)){
            sql.append("AND\n");
            if(drawingRev.contains("%") || drawingRev.contains("_")){
                sql.append("g.DRAWING_REV LIKE :drawingRev\n");
            }else{
                sql.append("g.DRAWING_REV = :drawingRev\n");
            }
        }
        sql.append("AND g.BUSINESS_UNIT = :businessUnit\n");
        sql.append("AND g.R_STATUS = :rStatus\n");
        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("AND ROWNUM < :maxRecordCount \n ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!StringHelper.isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if(!StringHelper.isNullorEmpty(drawingNo)) {
            query.setParameter("drawingNo", drawingNo);
        }
        if(!StringHelper.isNullorEmpty(drawingRev)) {
            query.setParameter("drawingRev", drawingRev);
        }
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("rStatus", rStatus);
        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }
        query.addEntity(GCharManagement.class);
        return query.list();
    }

    public List<GCharMngmntPartNumRel> getPartNumRelRecords(Session session, long gCharManagementPk) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
    }
}

