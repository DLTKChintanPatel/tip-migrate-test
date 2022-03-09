// LINT_TAG 1702D90941216ACE356B25ECCF948E2E5EF320EB07F2A01A7D61356F0A7123F0
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubblesHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.dto.GCharMangMentQueryDTO;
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
        Map<Long,Long> partNumberRelPkMap = new HashedMap();
        Map<Long,GCharMngmntPartNumRel> partNumExistMap = new HashedMap();
        if (savePartNumberRelList && !isNull(partNumbersToSave) && !partNumbersToSave.isEmpty()) {
            List<GCharMngmntPartNumRel> existingPartNumRel = getPartNumRelRecords(session,charManagement.getgCharManagementPk());
            for (GCharMngmntPartNumRel partNumberRel : partNumbersToSave) {
                partNumberRel.setgCharManagementPk(charManagement.getgCharManagementPk());
                if (partNumberRel.getgCharMngmntPartNumRelPk() > 0) {
                    partNumExistMap.put(partNumberRel.getgCharMngmntPartNumRelPk(), partNumberRel);
                } else {
                    long currentPk = partNumberRel.getgCharMngmntPartNumRelPk();
                    partNumberRel.setgCharMngmntPartNumRelPk(0);
                    session.saveOrUpdate(partNumberRel);
                    partNumberRelPkMap.put(currentPk, partNumberRel.getgCharMngmntPartNumRelPk());
                }
            }
            if (!isNull(existingPartNumRel) && !existingPartNumRel.isEmpty()) {
                for (GCharMngmntPartNumRel  partNumberRel : existingPartNumRel) {
                    if (partNumExistMap.containsKey(partNumberRel.getgCharMngmntPartNumRelPk())) {
                        session.detach(partNumberRel);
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
                } else if (bubble.getMappedFieldRelPk() < 0) {
                    bubble.setMappedFieldRelPk(0);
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

    public List<GCharMangMentQueryDTO> getCharManagementList(String drawingNo, String drawingRev, String partNumber, String rStatus,
                                                             String businessUnit, int limit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT\n");
        if(limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)){
            sql.append("TOP(:maxRecordCount) \n");
        }
        sql.append(" g.DRAWING_NO, ");
        sql.append("g.DRAWING_REV, ");
        sql.append("gpr.PART_NUMBER, ");
        sql.append("gpr.PART_REVISION, ");
        sql.append("g.SUPPLIER, ");
        sql.append("g.SITE_CODE, ");
        sql.append("g.CUSTOMER_NUMBER, ");
        sql.append("g.MANUFACTURER, ");
        sql.append("g.PO_NUMBER, ");
        sql.append("g.PO_LINE, ");
        sql.append("g.OPERATION_CODE, ");
        sql.append("g.STEP_ORDER, ");
        sql.append("g.STEP_ORDER_SUB, ");
        sql.append("g.PROCESS_CODE, ");
        sql.append("g.CRIT_STATUS, ");
        sql.append("g.CRIT_DESC, ");
        sql.append("g.UNITS2, ");
        sql.append("g.FIRSTARTICLE, ");
        sql.append("g.ENGINEERING, ");
        sql.append("g.LOT_BY_LOT, ");
        sql.append("g.PERIODIC_INSP, ");
        sql.append("g.APPLIES_TO_CERTIFY, ");
        sql.append("g.SOURCE_INSP, ");
        sql.append("g.IS_COMPLETE, ");
        sql.append("g.PLAN_CODE, ");
        sql.append("g.PERCENT_QTY, ");
        sql.append("g.AQL, ");
        sql.append("g.CLASSIFICATION, ");
        sql.append("g.INSPECTION_LEVEL, ");
        sql.append("g.PERIOD_TYPE, ");
        sql.append("g.FREQUENCY_TYPE, ");
        sql.append("g.FREQUENCY, ");
        sql.append("g.QUANTITY_TYPE, ");
        sql.append("g.QUANTITY, ");
        sql.append("g.DATE_EXPIRES, ");
        sql.append("g.FILE_NAME, ");
        sql.append("g.BUSINESS_UNIT, ");
        sql.append("g.DATE_MODIFIED, ");
        sql.append("g.WHO_MODIFIED, ");
        sql.append("g.REVISION, ");
        sql.append("g.R_STATUS, ");
        sql.append("g.G_CHAR_MANAGEMENT_PK, ");
        sql.append("g.DECIMAL_TOL, ");
        sql.append("g.DECIMAL_TOL_X, ");
        sql.append("g.DECIMAL_TOL_XX, ");
        sql.append("g.DECIMAL_TOL_XXX, ");
        sql.append("g.ANGLE_TOL, ");
        sql.append("g.ANGLE_TOL_X, ");
        sql.append("g.X_AXIS_SEGMENT_START, ");
        sql.append("g.X_AXIS_SEGMENT_END, ");
        sql.append("g.Y_AXIS_SEGMENT_START, ");
        sql.append("g.Y_AXIS_SEGMENT_END, ");
        sql.append("g.INSPECTION_TYPE, ");
        sql.append("g.UOM_TYPE ");
//        sql.append(",g.SENSITIVITY_LEVEL ");
        sql.append("FROM G_CHAR_MANAGEMENT g\n");
        sql.append("LEFT JOIN G_CHAR_MNGMNT_PART_NUM_REL gpr\n");
        sql.append("ON g.G_CHAR_MANAGEMENT_PK = gpr.G_CHAR_MANAGEMENT_PK\n");
        sql.append("WHERE 1 = 1\n");
        if(!StringHelper.isNullorEmpty(partNumber)){
            sql.append("AND\n");
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append("gpr.PART_NUMBER LIKE :partNumber\n");
            }else{
                sql.append("gpr.PART_NUMBER = :partNumber\n");
            }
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
        List<Object[]> list = query.list();
        List<GCharMangMentQueryDTO> results = new ArrayList<>();
        for(Object[] element: list) {
            results.add(new GCharMangMentQueryDTO(element));
        }
        return results;
    }

    public List<GCharMngmntPartNumRel> getPartNumRelRecords(Session session, long gCharManagementPk) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
    }
}

