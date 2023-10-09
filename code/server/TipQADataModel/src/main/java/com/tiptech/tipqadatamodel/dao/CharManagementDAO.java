// LINT_TAG D5290E9AD224A46E4F867837218AC9B87E6ECBFD63357CCAEFF8A4D3B98138E9
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharManagementHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubblesHist;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCharMangMentQueryDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Repository(value = "CharManagementDAO")
@Transactional
public class CharManagementDAO extends BaseDAO {

    public String saveOrUpdateCharManagement(GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave, List<GCharMngmntPartNumRel> partNumbersToSave, Boolean savePartNumberRelList, boolean isDeleting) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateCharManagement(session, charManagement, newRecord, bubblesToSave,partNumbersToSave,savePartNumberRelList, isDeleting);
    }
    public String saveOrUpdateCharManagement( Session session,GCharManagement charManagement,boolean newRecord, List<GCharMngmntBubbles> bubblesToSave,List<GCharMngmntPartNumRel> partNumbersToSave,Boolean savePartNumberRelList) throws Exception{
        return saveOrUpdateCharManagement(session, charManagement, newRecord, bubblesToSave,partNumbersToSave,savePartNumberRelList, true);
    }

    public String saveOrUpdateCharManagement(Session session, GCharManagement charManagement, boolean newRecord, List<GCharMngmntBubbles> bubblesToSave,
                                           List<GCharMngmntPartNumRel> partNumbersToSave, Boolean savePartNumberRelList, boolean isDeleting) throws Exception {
        String message = null;
        GCharManagementHist charManagementHist = new GCharManagementHist();
        session.saveOrUpdate(charManagement);
        copyProperties(charManagement, charManagementHist);
        session.save(charManagementHist);
        Map<Long,Long> partNumberRelPkMap = new HashMap<>();
        Map<Long,GCharMngmntPartNumRel> partNumExistMap = new HashMap<>();
        if (savePartNumberRelList && !isNull(partNumbersToSave)) {
            List<GCharMngmntPartNumRel> existingPartNumRel = getPartNumRelRecords(session,charManagement.getgCharManagementPk());
            for (GCharMngmntPartNumRel partNumberRel : partNumbersToSave) {
                partNumberRel.setgCharManagementPk(charManagement.getgCharManagementPk());
                if (partNumberRel.getgCharMngmntPartNumRelPk() > 0) {
                    partNumExistMap.put(partNumberRel.getgCharMngmntPartNumRelPk(), partNumberRel);
                } else {
                    GCharMngmntPartNumRel previouslyDeletedRecord = existingPartNumRel.stream()
                            .filter(element -> element.getgCharManagementPk() == partNumberRel.getgCharManagementPk()
                                    && element.getBusinessUnit().equals(partNumberRel.getBusinessUnit())
                                    && element.getPartNumber().equals(partNumberRel.getPartNumber())
                                    && ((isNull(element.getPartRevision()) && isNull(partNumberRel.getPartRevision()))
                                    || (!isNull(element.getPartRevision()) && element.getPartRevision().equals(partNumberRel.getPartRevision())))
                                    && "I".equals(element.getrStatus()))
                            .findFirst()
                            .orElse(null);
                    long currentPk = partNumberRel.getgCharMngmntPartNumRelPk();
                    if (!isNull(previouslyDeletedRecord)) {
                        message = "PREVIOUS_PART_NUM_ASSOCIATION_WILL_BE_USED";
                        partNumberRel.setgCharMngmntPartNumRelPk(previouslyDeletedRecord.getgCharMngmntPartNumRelPk());
                        partNumExistMap.put(previouslyDeletedRecord.getgCharMngmntPartNumRelPk(), partNumberRel);
                    } else {
                        partNumberRel.setgCharMngmntPartNumRelPk(0);
                        partNumberRel.setrStatus("A");
                        session.saveOrUpdate(partNumberRel);
                        partNumberRelPkMap.put(currentPk, partNumberRel.getgCharMngmntPartNumRelPk());
                    }
                }
            }
            if (!isNull(existingPartNumRel) && !existingPartNumRel.isEmpty()) {
                for (GCharMngmntPartNumRel  partNumberRel : existingPartNumRel) {
                    if (partNumExistMap.containsKey(partNumberRel.getgCharMngmntPartNumRelPk())) {
                        session.detach(partNumberRel);
                        partNumExistMap.get(partNumberRel.getgCharMngmntPartNumRelPk()).setrStatus("A");
                        session.saveOrUpdate(partNumExistMap.get(partNumberRel.getgCharMngmntPartNumRelPk()));
                    } else {
                        if(isDeleting) {
                            partNumberRel.setrStatus("I");
                            session.saveOrUpdate(partNumberRel);
                        }
                    }
                }
            }
        }
        if (!isNull(bubblesToSave) && !bubblesToSave.isEmpty()) {
            Map<Long, GCharMngmntBubbles> bubblesMap = new HashMap<>();
            List<GCharMngmntBubbles> uniqueBubbles = new ArrayList<>();
            for(GCharMngmntBubbles bubble : bubblesToSave) {
                if(bubble.getgCharMngmntBubblesPk() == 0) {
                    uniqueBubbles.add(bubble);
                } else {
                    bubblesMap.put(bubble.getgCharMngmntBubblesPk(), bubble);
                }
            }
            uniqueBubbles.addAll(bubblesMap.values());
            for (GCharMngmntBubbles bubble : uniqueBubbles) {
                if (newRecord) {
                    bubble.setgCharManagementPk(charManagement.getgCharManagementPk());
                }
                if (partNumberRelPkMap.containsKey(bubble.getMappedFieldRelPk())) {
                    bubble.setMappedFieldRelPk(partNumberRelPkMap.get(bubble.getMappedFieldRelPk()));
                } else if (bubble.getMappedFieldRelPk() < 0) {
                    bubble.setMappedFieldRelPk(0);
                }
                updateBubbleAdditionalProperties(bubble,partNumberRelPkMap);
                saveOrUpdateBubble(session, bubble);
            }
        }
        return message;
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

    public List<GCharMangMentQueryDTO> getCharManagementList(CharManagementQueryRequestDTO request, int limit, boolean checkCriteria) throws Exception {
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
        sql.append("g.UOM_TYPE, ");
        sql.append("g.SENSITIVITY_LEVEL, ");
        sql.append("gpr.G_CHAR_MNGMNT_PART_NUM_REL_PK, ");
        sql.append("gpr.R_STATUS as gprRstatus\n");
        if(checkCriteria) {
            sql.append(",gcb.CRIT_RECORD_LIST ");
        }
        sql.append("FROM G_CHAR_MANAGEMENT g\n");
        sql.append("LEFT JOIN G_CHAR_MNGMNT_PART_NUM_REL gpr\n");
        sql.append("ON g.G_CHAR_MANAGEMENT_PK = gpr.G_CHAR_MANAGEMENT_PK\n");
        sql.append("AND gpr.R_STATUS = :rStatus\n");
        if (checkCriteria) {
            sql.append("LEFT JOIN G_CHAR_MNGMNT_BUBBLES gcb\n");
            sql.append("ON g.G_CHAR_MANAGEMENT_PK = gcb.G_CHAR_MANAGEMENT_PK\n");
        }
        sql.append("WHERE 1 = 1\n");
        if(!StringHelper.isNullorEmpty(request.getPartNumber())){
            sql.append("AND\n");
            String partNumber = request.getPartNumber();
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append("gpr.PART_NUMBER LIKE :partNumber\n");
            }else{
                sql.append("gpr.PART_NUMBER = :partNumber\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getDrawingNo())){
            String drawingNo = request.getDrawingNo();
            sql.append("AND\n");
            if(drawingNo.contains("%") || drawingNo.contains("_")){
                sql.append("g.DRAWING_NO LIKE :drawingNo\n");
            }else{
                sql.append("g.DRAWING_NO = :drawingNo\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getDrawingRev())){
            String drawingRev = request.getDrawingRev();
            sql.append("AND\n");
            if(drawingRev.contains("%") || drawingRev.contains("_")){
                sql.append("g.DRAWING_REV LIKE :drawingRev\n");
            }else{
                sql.append("g.DRAWING_REV = :drawingRev\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getPartRevision())){
            String partRevision = request.getPartRevision();
            sql.append("AND\n");
            if(partRevision.contains("%") || partRevision.contains("_")){
                sql.append("gpr.PART_REVISION LIKE :partRevision\n");
            }else{
                sql.append("gpr.PART_REVISION = :partRevision\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getSupplier())){
            String supplier = request.getSupplier();
            sql.append("AND\n");
            if(supplier.contains("%") || supplier.contains("_")){
                sql.append("g.SUPPLIER LIKE :supplier\n");
            }else{
                sql.append("g.SUPPLIER = :supplier\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getSiteCode())){
            String siteCode = request.getSiteCode();
            sql.append("AND\n");
            if(siteCode.contains("%") || siteCode.contains("_")){
                sql.append("g.SITE_CODE LIKE :siteCode\n");
            }else{
                sql.append("g.SITE_CODE = :siteCode\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())){
            String customerNumber = request.getCustomerNumber();
            sql.append("AND\n");
            if(customerNumber.contains("%") || customerNumber.contains("_")){
                sql.append("g.CUSTOMER_NUMBER LIKE :customerNumber\n");
            }else{
                sql.append("g.CUSTOMER_NUMBER = :customerNumber\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturer())){
            String manufacturer = request.getManufacturer();
            sql.append("AND\n");
            if(manufacturer.contains("%") || manufacturer.contains("_")){
                sql.append("g.MANUFACTURER LIKE :manufacturer\n");
            }else{
                sql.append("g.MANUFACTURER = :manufacturer\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getPoNumber())){
            String poNumber = request.getPoNumber();
            sql.append("AND\n");
            if(poNumber.contains("%") || poNumber.contains("_")){
                sql.append("g.PO_NUMBER LIKE :poNumber\n");
            }else{
                sql.append("g.PO_NUMBER = :poNumber\n");
            }
        }
        if(!isNull(request.getPoLine())){
            sql.append("AND\n");
            sql.append("g.PO_LINE = :poLine\n");
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            String operationCode = request.getOperationCode();
            sql.append("AND\n");
            if(operationCode.contains("%") || operationCode.contains("_")){
                sql.append("g.OPERATION_CODE LIKE :operationCode\n");
            }else{
                sql.append("g.OPERATION_CODE = :operationCode\n");
            }
        }
        if(!isNull(request.getStepOrder())){
            sql.append("AND\n");
            sql.append("g.STEP_ORDER = :stepOrder\n");
        }
        if(!StringHelper.isNullorEmpty(request.getProcessCode())){
            String processCode = request.getProcessCode();
            sql.append("AND\n");
            if(processCode.contains("%") || processCode.contains("_")){
                sql.append("g.PROCESS_CODE LIKE :processCode\n");
            }else{
                sql.append("g.PROCESS_CODE = :processCode\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCritStatus())){
            String critStatus = request.getCritStatus();
            sql.append("AND\n");
            if(critStatus.contains("%") || critStatus.contains("_")){
                sql.append("g.CRIT_STATUS LIKE :critStatus\n");
            }else{
                sql.append("g.CRIT_STATUS = :critStatus\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCritDesc())){
            String critDesc = request.getCritDesc();
            sql.append("AND\n");
            if(critDesc.contains("%") || critDesc.contains("_")){
                sql.append("g.CRIT_DESC LIKE :critDesc\n");
            }else{
                sql.append("g.CRIT_DESC = :critDesc\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getUomType()) && "A".equals(request.getUomType()) == false){
            String uomType = request.getUomType();
            sql.append("AND\n");
            if(uomType.contains("%") || uomType.contains("_")){
                sql.append("g.UOM_TYPE LIKE :uomType\n");
            }else{
                sql.append("g.UOM_TYPE = :uomType\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getUnits2())){
            String units2 = request.getUnits2();
            sql.append("AND\n");
            if(units2.contains("%") || units2.contains("_")){
                sql.append("g.UNITS2 LIKE :units2\n");
            }else{
                sql.append("g.UNITS2 = :units2\n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getIsComplete())){
            String isComplete = request.getIsComplete();
            sql.append("AND\n");
            if(isComplete.contains("%") || isComplete.contains("_")){
                sql.append("g.IS_COMPLETE LIKE :isComplete\n");
            }else{
                sql.append("g.IS_COMPLETE = :isComplete\n");
            }
        }
        if(!isNull(request.getStepOrderSub())){
            sql.append("AND\n");
            sql.append("g.STEP_ORDER_SUB = :stepOrderSub\n");
        }

        sql.append("AND g.BUSINESS_UNIT = :businessUnit\n");
        if ("A".equals(request.getrStatus())) {
            sql.append("AND g.R_STATUS = :rStatus\n");
        } else {
            sql.append("AND (g.R_STATUS = :rStatus OR gpr.R_STATUS =:rStatus)\n");
        }
        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("AND ROWNUM < :maxRecordCount \n ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if(!StringHelper.isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if(!StringHelper.isNullorEmpty(request.getDrawingNo())) {
            query.setParameter("drawingNo", request.getDrawingNo());
        }
        if(!StringHelper.isNullorEmpty(request.getDrawingRev())) {
            query.setParameter("drawingRev", request.getDrawingRev());
        }
        if(!StringHelper.isNullorEmpty(request.getPartRevision())) {
            query.setParameter("partRevision", request.getPartRevision());
        }
        if(!StringHelper.isNullorEmpty(request.getSupplier())) {
            query.setParameter("supplier", request.getSupplier());
        }
        if(!StringHelper.isNullorEmpty(request.getSiteCode())) {
            query.setParameter("siteCode", request.getSiteCode());
        }
        if(!StringHelper.isNullorEmpty(request.getCustomerNumber())) {
            query.setParameter("customerNumber", request.getCustomerNumber());
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturer())) {
            query.setParameter("manufacturer", request.getManufacturer());
        }
        if(!StringHelper.isNullorEmpty(request.getPoNumber())) {
            query.setParameter("poNumber", request.getPoNumber());
        }
        if(!isNull(request.getPoLine())) {
            query.setParameter("poLine", request.getPoLine());
        }
        if(!StringHelper.isNullorEmpty(request.getOperationCode())) {
            query.setParameter("operationCode", request.getOperationCode());
        }
        if(!isNull(request.getStepOrder())) {
            query.setParameter("stepOrder", request.getStepOrder());
        }
        if(!StringHelper.isNullorEmpty(request.getProcessCode())) {
            query.setParameter("processCode", request.getProcessCode());
        }
        if(!StringHelper.isNullorEmpty(request.getCritStatus())) {
            query.setParameter("critStatus", request.getCritStatus());
        }
        if(!StringHelper.isNullorEmpty(request.getCritDesc())) {
            query.setParameter("critDesc", request.getCritDesc());
        }
        if(!StringHelper.isNullorEmpty(request.getUomType()) && "A".equals(request.getUomType()) == false) {
            query.setParameter("uomType", request.getUomType());
        }
        if(!StringHelper.isNullorEmpty(request.getUnits2())) {
            query.setParameter("units2", request.getUnits2());
        }
        if(!StringHelper.isNullorEmpty(request.getIsComplete())) {
            query.setParameter("isComplete", request.getIsComplete());
        }
        if(!isNull(request.getStepOrderSub())) {
            query.setParameter("stepOrderSub", request.getStepOrderSub());
        }

        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("rStatus", request.getrStatus());
        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }
        List<Object[]> list = query.list();
        List<GCharMangMentQueryDTO> results = new ArrayList<>();
        for(Object[] element: list) {
            results.add(new GCharMangMentQueryDTO(element, checkCriteria));
        }
        return results;
    }

    public List<GCharMngmntPartNumRel> getPartNumRelRecords(Session session, long gCharManagementPk) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "gCharManagementPk", gCharManagementPk));
        return queryList(GCharMngmntPartNumRel.class, queryConditionList, session);
    }

    public void updateBubbleAdditionalProperties(GCharMngmntBubbles bubble,Map<Long,Long> partNumberRelPkMap) throws Exception {

        JsonNode bubbleAdditionalProperties = JsonHelper.stringToJSON(bubble.getBubbleAdditionalProperties());
        String selectedPartNumberPkListFieldName = "selectedPartNumberPkList";
        String deselectedPartNumberPkListFieldName = "deselectedPartNumberPkList";
        Map<String, List<Long>> updatedBubbleProperties = new HashMap<>();
        boolean update = isBubbleAdditionalPropertiesUpdatedForPartNumPk(bubbleAdditionalProperties,
                selectedPartNumberPkListFieldName,partNumberRelPkMap,updatedBubbleProperties);
        update = update | isBubbleAdditionalPropertiesUpdatedForPartNumPk(bubbleAdditionalProperties,
                deselectedPartNumberPkListFieldName,partNumberRelPkMap,updatedBubbleProperties);

        if(update) {
            bubble.setBubbleAdditionalProperties(new ObjectMapper().writeValueAsString(updatedBubbleProperties));
        }
    }

    public boolean isBubbleAdditionalPropertiesUpdatedForPartNumPk(JsonNode bubbleAdditionalProperties,
                                                                  String selectDeSelectPartNumberPkListFieldName,Map<Long,Long> partNumberRelPkMap,Map<String, List<Long>> updatedBubbleProperties) throws Exception {
        List<Long> selectDeselectPartNumbers = new ArrayList<>();
        boolean update = false;

        if(bubbleAdditionalProperties.has(selectDeSelectPartNumberPkListFieldName)) {
            JsonNode selectDeselectPartNumberPkList = JsonHelper.stringToJSON(
                    String.valueOf(bubbleAdditionalProperties.get(selectDeSelectPartNumberPkListFieldName))
            );
            for(int i=0;i<selectDeselectPartNumberPkList.size();i++) {
                JsonNode partNumPk = selectDeselectPartNumberPkList.get(i);
                long pk = partNumPk.asLong();
                if(pk >= 0) {
                    selectDeselectPartNumbers.add(pk);
                } else if (partNumberRelPkMap.containsKey(pk)) {
                    selectDeselectPartNumbers.add(partNumberRelPkMap.get(pk));
                    update = true;
                } else {
                    update = true;
                }
            }
            updatedBubbleProperties.put(selectDeSelectPartNumberPkListFieldName, selectDeselectPartNumbers);
        }
        return update;
    }
}

