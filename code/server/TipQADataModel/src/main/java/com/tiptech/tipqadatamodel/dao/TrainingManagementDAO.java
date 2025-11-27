// LINT_TAG 63FDFD1085AB3BDCD9872645A05F79168F8EEF95DED2C7705B39360CD01B5987
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmpHist;
import com.tiptech.tipqadatamodel.domain.TmClassSchedule;
import com.tiptech.tipqadatamodel.domain.TmClassScheduleHist;
import com.tiptech.tipqadatamodel.domain.TmCourseTemplates;
import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.domain.TmJobCodeToSkills;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBumJob;
import com.tiptech.tipqadatamodel.domain.TmSetup;
import com.tiptech.tipqadatamodel.domain.TmTrainingClass;
import com.tiptech.tipqadatamodel.domain.TmTrainingClassHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.TmClassListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmClassScheduleDTO;
import com.tiptech.tipqadatamodel.dto.TmJobCodeToSkillLevelRelationDetailsDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelDTO;
import com.tiptech.tipqadatamodel.dto.TmPersonnelMasterQueryListRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmSchedulingDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillLevelByPersonnelReportDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsExpirationReportSubGroupDTO;
import com.tiptech.tipqadatamodel.dto.TmSkillsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.TmpersonnelJobDTO;
import com.tiptech.tipqadatamodel.enums.TmPersonnelMasterRecordColums;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@Repository(value = "TrainingManagementDAO")
@Transactional
public class TrainingManagementDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(TrainingManagementDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private PaginationUtilDAO paginationUtilDAO;

    public List<TmClassScheduleDTO> queryClassSchedule(String active, List<String> buList, QueryOptionsDTO qOptions, List<String> addCrit, int limit) {
        StringBuilder sql = new StringBuilder(1024);
        
        List<SelectDTO> selects = qOptions.getSelects();
        
        sql.append("SELECT ");
        sql.append("TM_TRAINING_CLASS.ACTUAL_COST, \n");
        sql.append("TM_TRAINING_CLASS.ATTACHMENT_GRP, \n");
        sql.append("TM_TRAINING_CLASS.ATTACHMENT_GRP2, \n");
        sql.append("TM_TRAINING_CLASS.BUDGET_APPROVED, \n");
        sql.append("TM_TRAINING_CLASS.BUSINESS_UNIT, \n");
        sql.append("TM_TRAINING_CLASS.CERTIFICATE_REQ, \n");
        sql.append("TM_TRAINING_CLASS.COURSE_BUDGET, \n");
        sql.append("TM_TRAINING_CLASS.COURSE_DURATION, \n");
        sql.append("TM_TRAINING_CLASS.COURSE_DURATION_TYPE, \n");
        sql.append("TM_TRAINING_CLASS.COURSE_ID, \n");
        sql.append("TM_TRAINING_CLASS.DATE_COMPLETED, \n");
        sql.append("TM_TRAINING_CLASS.DATE_MODIFIED, \n");
        sql.append("TM_TRAINING_CLASS.END_TIME, \n");
        sql.append("TM_TRAINING_CLASS.FOLLOWUP_SURVEY_REQ, \n");
        sql.append("TM_TRAINING_CLASS.GRADE_PARAMS, \n");
        sql.append("TM_TRAINING_CLASS.GRADE_REQ, \n");
        sql.append("TM_TRAINING_CLASS.INSTRUCTOR_ID, \n");
        sql.append("TM_TRAINING_CLASS.MAX_ATTENDEES, \n");
        sql.append("TM_TRAINING_CLASS.MIN_ATTENDEES, \n");
        sql.append("TM_TRAINING_CLASS.PLANNED_END_DATE, \n");
        sql.append("TM_TRAINING_CLASS.PLANNED_START_DATE, \n");
        sql.append("TM_TRAINING_CLASS.REFRESHER_COURSE_ONLY, \n");
        sql.append("TM_TRAINING_CLASS.REGISTRATION_NOTIFICATION_SENT, \n");
        sql.append("TM_TRAINING_CLASS.REVISION, \n");
        sql.append("TM_TRAINING_CLASS.ROOM_SETUP, \n");
        sql.append("TM_TRAINING_CLASS.R_STATUS, \n");
        sql.append("TM_TRAINING_CLASS.SKILL_LEVEL, \n");
        sql.append("TM_TRAINING_CLASS.START_TIME, \n");
        sql.append("TM_TRAINING_CLASS.SURVEY_FREQ, \n");
        sql.append("TM_TRAINING_CLASS.SURVEY_REQ, \n");
        sql.append("TM_TRAINING_CLASS.TC_MTSN, \n");
        sql.append("TM_TRAINING_CLASS.TESTING_REQ, \n");
        sql.append("TM_TRAINING_CLASS.TI_MTSN, \n");
        sql.append("TM_TRAINING_CLASS.TM_TRAINING_CLASS_PK, \n");
        sql.append("TM_TRAINING_CLASS.TRAINING_CLASS_DESC, \n");
        sql.append("TM_TRAINING_CLASS.TRAINING_CLASS_SN, \n");
        sql.append("TM_TRAINING_CLASS.TRAINING_LOCATION, \n");
        sql.append("TM_TRAINING_CLASS.TRAINING_METHOD, \n");
        sql.append("TM_TRAINING_CLASS.UPDATE_PERSONNEL_TO_SKILL_REL, \n");
        sql.append("TM_TRAINING_CLASS.WHO_MODIFIED, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_DESC, \n");
        sql.append("G_INSP_SKILL_LEVEL.SKILL_DESC, \n");
        sql.append("G_INSP_SKILL_LEVEL.CLASSES_REQ");
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append("FROM TM_TRAINING_CLASS \n");
        sql.append("LEFT JOIN TM_COURSE_TEMPLATES ON TM_COURSE_TEMPLATES.COURSE_ID = TM_TRAINING_CLASS.COURSE_ID AND TM_COURSE_TEMPLATES.BUSINESS_UNIT = TM_TRAINING_CLASS.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_INSP_SKILL_LEVEL ON G_INSP_SKILL_LEVEL.SKILL_LEVEL = TM_TRAINING_CLASS.SKILL_LEVEL AND G_INSP_SKILL_LEVEL.BUSINESS_UNIT = TM_TRAINING_CLASS.BUSINESS_UNIT \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE TM_TRAINING_CLASS.R_STATUS = :status \n");
        sql.append("AND TM_TRAINING_CLASS.BUSINESS_UNIT IN ( :buList ) \n");
        for (String item : addCrit) {
            sql.append(item);
            sql.append("\n");
        }
        
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        String qStr = sql.toString();
        logger.debug(qStr);
                
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(qStr);
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        query.setParameter("status", active);
        query.setParameterList("buList", buList);
        
        Map<String, List> vars = qOptions.getLists();
        for (String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for (String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<Object[]> queryResponse = query.list();
        List<TmClassScheduleDTO> result = new ArrayList<>();
        
        for (Object item[] : queryResponse) {
            TmClassScheduleDTO dto = new TmClassScheduleDTO();
            
            int idx = 0;
            dto.setActualCost(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setAttachmentGrp(((BigDecimal)item[idx]).longValue());
            idx++;
            dto.setAttachmentGrp2(((BigDecimal)item[idx]).longValue());
            idx++;
            dto.setBudgetApproved((String)item[idx]);
            idx++;
            dto.setBusinessUnit((String)item[idx]);
            idx++;
            dto.setCertificateReq((String)item[idx]);
            idx++;
            dto.setCourseBudget(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCourseDuration(item[idx] != null ? (BigDecimal)item[idx] : null);
            idx++;
            dto.setCourseDurationType((String)item[idx]);
            idx++;
            dto.setCourseId((String)item[idx]);
            idx++;
            dto.setDateCompleted(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setDateModified(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setEndTime((String)item[idx]);
            idx++;
            dto.setFollowupSurveyReq((String)item[idx]);
            idx++;
            dto.setGradeParams((String)item[idx]);
            idx++;
            dto.setGradeReq((String)item[idx]);
            idx++;
            dto.setInstructorId((String)item[idx]);
            idx++;
            dto.setMaxAttendees(item[idx] != null ? ((BigDecimal)item[idx]).intValue() : null);
            idx++;
            dto.setMinAttendees(item[idx] != null ? ((BigDecimal)item[idx]).intValue() : null);
            idx++;
            dto.setPlannedEndDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setPlannedStartDate(item[idx] != null ? (Date)item[idx] : null);
            idx++;
            dto.setRefresherCourseOnly((String)item[idx]);
            idx++;
            dto.setRegistrationNotificationSent((String)item[idx]);
            idx++;
            dto.setRevision(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setRoomSetup((String)item[idx]);
            idx++;
            dto.setRStatus((String)item[idx]);
            idx++;
            dto.setSkillLevel((String)item[idx]);
            idx++;
            dto.setStartTime((String)item[idx]);
            idx++;
            dto.setSurveyFreq((String)item[idx]);
            idx++;
            dto.setSurveyReq((String)item[idx]);
            idx++;
            dto.setTcMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setTestingReq((String)item[idx]);
            idx++;
            dto.setTiMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setTmTrainingClassPk(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setTrainingClassDesc((String)item[idx]);
            idx++;
            dto.setTrainingClassSn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
            idx++;
            dto.setTrainingLocation((String)item[idx]);
            idx++;
            dto.setTrainingMethod((String)item[idx]);
            idx++;
            dto.setUpdatePersonnelToSkillRel((String)item[idx]);
            idx++;
            dto.setWhoModified((String)item[idx]);
            idx++;
            dto.setCourseDesc((String)item[idx]);
            idx++;
            dto.setSkillDesc((String)item[idx]);
            idx++;
            dto.setClassesReq((String)item[idx]);
            
            List<CustomDataDTO> addFields = new ArrayList<>();
            if ( selects.size() > 0 ) {
                int i = idx;
                for ( SelectDTO s : selects ) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[i]);
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            
            result.add(dto);
        }
        
        return result;
    }

    public List<TmClassScheduleDTO> getTrainingClassQueryResult(TmClassListRequestDTO req, List<String> businessUnits) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT " +
                "T.TRAINING_CLASS_SN, \n" +
                "T.TRAINING_CLASS_DESC, \n" +
                "T.COURSE_ID, \n" +
                "T.SKILL_LEVEL, \n" +
                "T.COURSE_DURATION_TYPE, \n" +
                "T.COURSE_DURATION, \n" +
                "T.TRAINING_METHOD, \n" +
                "T.ROOM_SETUP,\n" +
                "T.TRAINING_LOCATION, \n" +
                "T.INSTRUCTOR_ID, \n" +
                "T.PLANNED_START_DATE, \n" +
                "T.PLANNED_END_DATE,\n" +
                "T.DATE_COMPLETED, \n" +
                "T.START_TIME, \n" +
                "T.END_TIME, \n" +
                "T.MIN_ATTENDEES,\n" +
                "T.MAX_ATTENDEES, \n" +
                "T.SURVEY_REQ,\n" +
                "T.FOLLOWUP_SURVEY_REQ,\n" +
                "T.SURVEY_FREQ, \n" +
                "T.COURSE_BUDGET, \n" +
                "T.BUDGET_APPROVED, \n" +
                "T.ACTUAL_COST, \n" +
                "T.TC_MTSN, \n" +
                "T.ATTACHMENT_GRP, \n" +
                "T.BUSINESS_UNIT, \n" +
                "T.R_STATUS, \n" +
                "T.REVISION, \n" +
                "T.WHO_MODIFIED, \n" +
                "T.DATE_MODIFIED, \n" +
                "T.TI_MTSN,\n" +
                "T.ATTACHMENT_GRP2, \n" +
                "T.REGISTRATION_NOTIFICATION_SENT, \n" +
                "T.TESTING_REQ, \n" +
                "T.GRADE_REQ, \n" +
                "T.CERTIFICATE_REQ, \n" +
                "T.REFRESHER_COURSE_ONLY, \n" +
                "T.GRADE_PARAMS, \n" +
                "T.UPDATE_PERSONNEL_TO_SKILL_REL, \n" +
                "T.TM_TRAINING_CLASS_PK" +
                ", C.COURSE_DESC, S.SKILL_DESC");
        sb.append("  FROM TM_TRAINING_CLASS T \n");
        sb.append(" LEFT JOIN TM_COURSE_TEMPLATES C \n"
                + "  ON C.COURSE_ID = T.COURSE_ID AND C.BUSINESS_UNIT = T.BUSINESS_UNIT \n"
                + "  LEFT JOIN G_INSP_SKILL_LEVEL S \n"
                + "  ON     S.SKILL_LEVEL = T.SKILL_LEVEL \n"
                + " AND S.BUSINESS_UNIT = T.BUSINESS_UNIT \n");
        sb.append(" WHERE");
        if (req.getTrainingClassSn() > 0) {
            sb.append(" (T.TRAINING_CLASS_SN = :trainingClassSn) AND \n");
        }
        if (!isNullorEmpty(req.getCourseId())) {
            if (req.getCourseId().contains("%") || req.getCourseId().contains("_")) {
                sb.append(" (T.COURSE_ID like :courseId) AND \n");
            } else {
                sb.append(" (T.COURSE_ID = :courseId) AND \n");
            }
        }
        if (!isNullorEmpty(req.getSkillLevel())) {
            sb.append(" (T.SKILL_LEVEL = :skillLevel) AND \n");
        }
        if (!isNullorEmpty(req.getCourseDurationType())) {
            sb.append(" (T.COURSE_DURATION_TYPE = :courseDurationType) AND \n");
        }
        if (!isNullorEmpty(req.getTrainingMethod())) {
            sb.append(" (T.TRAINING_METHOD = :trainingMethod) AND \n");
        }
        if (!isNullorEmpty(req.getRoomSetup())) {
            sb.append(" (T.ROOM_SETUP = :roomSetup) AND \n");
        }
        if (!isNullorEmpty(req.getTrainingLocation())) {
            sb.append(" (T.TRAINING_LOCATION = :trainingLocation) AND \n");
        }
        if (!isNullorEmpty(req.getInstructorId())) {
            sb.append(" (T.INSTRUCTOR_ID = :instructorId) AND \n");
        }
        if (!isNullorEmpty(req.getStartTime())) {
            sb.append(" (T.START_TIME = :startTime) AND \n");
        }
        if (!isNullorEmpty(req.getEndTime())) {
            sb.append(" (T.END_TIME = :endTime) AND \n");
        }
        if (!isNullorEmpty(req.getTestingReq())) {
            sb.append(" (T.TESTING_REQ = :testingReq) AND \n");
        }
        if (!isNullorEmpty(req.getCertificateReq())) {
            sb.append(" (T.CERTIFICATE_REQ = :certificateReq) AND \n");
        }
        if (!isNullorEmpty(req.getGradeReq())) {
            sb.append(" (T.GRADE_REQ = :gradeReq) AND \n");
        }
        if (!isNullorEmpty(req.getRefresherCourseOnly())) {
            sb.append(" (T.REFRESHER_COURSE_ONLY = :refresherCourseOnly) AND \n");
        }
        if (!isNullorEmpty(req.getGradeParams())) {
            sb.append(" (T.GRADE_PARAMS = :gradeParams) AND \n");
        }
        if (!isNullorEmpty(req.getRStatus())) {
            sb.append(" (T.R_STATUS = :rStatus) AND \n");
        }
        if (!isNull(req.getPlannedStartDate())) {
            sb.append(" (T.PLANNED_START_DATE > :plannedStartDate) AND \n");
        }
        if (!isNull(req.getPlannedEndDate())) {
            sb.append(" (T.PLANNED_END_DATE < :plannedEndDate) AND \n");
        }
        sb.append(" (T.BUSINESS_UNIT IN (:businessUnitList))\n"
                + "ORDER BY T.TRAINING_CLASS_SN ASC");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnits);
        if (req.getTrainingClassSn() > 0) {
            query.setParameter("trainingClassSn", req.getTrainingClassSn());
        }
        if (!isNullorEmpty(req.getCourseId())) {
            query.setParameter("courseId", req.getCourseId());
        }
        if (!isNullorEmpty(req.getSkillLevel())) {
            query.setParameter("skillLevel", req.getSkillLevel());
        }
        if (!isNullorEmpty(req.getCourseDurationType())) {
            query.setParameter("courseDurationType", req.getCourseDurationType());
        }
        if (!isNullorEmpty(req.getTrainingMethod())) {
            query.setParameter("trainingMethod", req.getTrainingMethod());
        }
        if (!isNullorEmpty(req.getRoomSetup())) {
            query.setParameter("roomSetup", req.getRoomSetup());
        }
        if (!isNullorEmpty(req.getTrainingLocation())) {
            query.setParameter("trainingLocation", req.getTrainingLocation());
        }
        if (!isNullorEmpty(req.getInstructorId())) {
            query.setParameter("instructorId", req.getInstructorId());
        }
        if (!isNullorEmpty(req.getStartTime())) {
            query.setParameter("startTime", req.getStartTime());
        }
        if (!isNullorEmpty(req.getEndTime())) {
            query.setParameter("endTime", req.getEndTime());
        }
        if (!isNullorEmpty(req.getTestingReq())) {
            query.setParameter("testingReq", req.getTestingReq());
        }
        if (!isNullorEmpty(req.getCertificateReq())) {
            query.setParameter("certificateReq", req.getCertificateReq());
        }
        if (!isNullorEmpty(req.getGradeReq())) {
            query.setParameter("gradeReq", req.getGradeReq());
        }
        if (!isNullorEmpty(req.getRefresherCourseOnly())) {
            query.setParameter("refresherCourseOnly", req.getRefresherCourseOnly());
        }
        if (!isNullorEmpty(req.getGradeParams())) {
            query.setParameter("gradeParams", req.getGradeParams());
        }
        if (!isNullorEmpty(req.getRStatus())) {
            query.setParameter("rStatus", req.getRStatus());
        }
        if (!isNull(req.getPlannedEndDate())) {
            query.setParameter("plannedEndDate",  dateUtils.addDay(req.getPlannedEndDate(), 1));
        }
        if (!isNull(req.getPlannedStartDate())) {
            query.setParameter("plannedStartDate",  dateUtils.addDay(req.getPlannedStartDate(), -1) );
        }
        List<TmClassScheduleDTO> response = new ArrayList<>();

        List<Object[]> result = query.list();

        for (Object[] element : result) {
            TmClassScheduleDTO record = new TmClassScheduleDTO();
            record.setTrainingClassSn(element[0] != null ? ((Number) element[0]).longValue() : 0);
            record.setTrainingClassDesc((String) element[1]);
            record.setCourseId((String) element[2]);
            record.setSkillLevel((String) element[3]);
            record.setCourseDurationType((String) element[4]);
            record.setCourseDuration(element[5] != null ? new BigDecimal(((Number) element[5]).toString()) : BigDecimal.ZERO);
            record.setTrainingMethod((String) element[6]);
            record.setRoomSetup((String) element[7]);
            record.setTrainingLocation((String) element[8]);
            record.setInstructorId((String) element[9]);
            record.setPlannedStartDate((Date) element[10]);
            record.setPlannedEndDate((Date) element[11]);
            record.setDateCompleted((Date) element[12]);
            record.setStartTime((String) element[13]);
            record.setEndTime((String) element[14]);
            record.setMinAttendees(element[15] != null ? new Integer(((Number) element[15]).toString()) : null);
            record.setMaxAttendees(element[16] != null ? new Integer(((Number) element[16]).toString()) : null);
            record.setSurveyReq((String) element[17]);
            record.setFollowupSurveyReq((String) element[18]);
            record.setSurveyFreq((String) element[19]);
            record.setCourseBudget(element[20] != null ? new BigDecimal(((Number) element[20]).toString()) : BigDecimal.ZERO);
            record.setBudgetApproved((String) element[21]);
            record.setActualCost(element[22] != null ? new BigDecimal(((Number) element[22]).toString()) : BigDecimal.ZERO);
            record.setTcMtsn(element[23] != null ? ((Number) element[23]).longValue() : null);
            record.setAttachmentGrp(element[24] != null ? ((Number) element[24]).longValue() : 0);
            record.setBusinessUnit((String) element[25]);
            record.setRStatus((String) element[26]);
            record.setRevision(element[27] != null ? ((Number) element[27]).longValue() : 0);
            record.setWhoModified((String) element[28]);
            record.setDateModified((Date) element[29]);
            record.setTiMtsn(element[30] != null ? ((Number) element[30]).longValue() : null);
            record.setAttachmentGrp2(element[31] != null ? ((Number) element[31]).longValue() : 0);
            record.setRegistrationNotificationSent((String) element[32]);
            record.setTestingReq((String) element[33]);
            record.setGradeReq((String) element[34]);
            record.setCertificateReq((String) element[35]);
            record.setRefresherCourseOnly((String) element[36]);
            record.setGradeParams((String) element[37]);
            record.setUpdatePersonnelToSkillRel((String) element[38]);
            record.setTmTrainingClassPk(element[39] != null ? ((Number) element[39]).longValue() : 0);
            record.setCourseDesc((String) element[40]);
            record.setSkillDesc((String) element[41]);

            response.add(record);
        }

        return response;
    }

    public TmCourseTemplates getTmCourseTemplate(String courseId, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "courseId", courseId));
        TmCourseTemplates response = querySingle(TmCourseTemplates.class, conditions);
        return response;
    }

    public List<TmCourseTemplates> getTmCourseTemplateList(String courseId, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "courseId", courseId));

        return queryList(TmCourseTemplates.class, conditions);
    }

    public boolean checkDuplicateForClassSchedule(String personnelId, long trainingClassSn, long classScheduleSn, String businessUnit, Long tmClassSchedulePk) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmClassSchedule> criteria = builder.createQuery(TmClassSchedule.class);
        Root<TmClassSchedule> root = criteria.from(TmClassSchedule.class);
        List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.equal(root.get("personnelId"), personnelId));
        predicates.add(builder.equal(root.get("trainingClassSn"), trainingClassSn));
        if (!isNull(classScheduleSn) && classScheduleSn != 0) {
            predicates.add(builder.equal(root.get("classScheduleSn"), classScheduleSn));
        }
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if (!isNull(tmClassSchedulePk) && tmClassSchedulePk != 0) {
            predicates.add(builder.notEqual(root.get("tmClassSchedulePk"), tmClassSchedulePk));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmClassSchedule> classSchedules = session.createQuery(criteria).getResultList();

        return !(classSchedules.size() > 0);
    }

    public List<TmSchedulingDTO> getTrainingScheduleQueryResult(long trainingClassSn, String skillLevel, String businessUnit) throws Exception {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT " +
                "TM_CLASS_SCHEDULE.CLASS_SCHEDULE_SN,\n" +
                "TM_CLASS_SCHEDULE.TRAINING_CLASS_SN,\n" +
                "TM_CLASS_SCHEDULE.PERSONNEL_ID,\n" +
                "TM_CLASS_SCHEDULE.DATE_ADDED,\n" +
                "TM_CLASS_SCHEDULE.SCHEDULED,\n" +
                "TM_CLASS_SCHEDULE.CONFIRMED,\n" +
                "TM_CLASS_SCHEDULE.ATTENDANCE,\n" +
                "TM_CLASS_SCHEDULE.REASON_FOR_ABSENCE,\n" +
                "TM_CLASS_SCHEDULE.CS_MTSN,\n" +
                "TM_CLASS_SCHEDULE.ATTACHMENT_GRP,\n" +
                "TM_CLASS_SCHEDULE.BUSINESS_UNIT,\n" +
                "TM_CLASS_SCHEDULE.REASON_MODIFIED,\n" +
                "TM_CLASS_SCHEDULE.REVISION,\n" +
                "TM_CLASS_SCHEDULE.WHO_MODIFIED,\n" +
                "TM_CLASS_SCHEDULE.DATE_MODIFIED, \n" +
                "TM_CLASS_SCHEDULE.TEST_SCORE,\n" +
                "TM_CLASS_SCHEDULE.DATE_TESTED,\n" +
                "TM_CLASS_SCHEDULE.DATE_CLASS_TAKEN,\n" +
                "TM_CLASS_SCHEDULE.TEST_RESULTS,\n" +
                "TM_CLASS_SCHEDULE.TM_CLASS_SCHEDULE_PK" +
                ", TM_PERSONNEL.LOGINID, TM_PERSONNEL.LASTNAME, TM_PERSONNEL.FIRSTNAME, TM_MEMO_TEXT.MEMO_TEXT ");
        sb.append(" , TM_PERSONNEL_BUM.SUPERVISOR AS SUPERVISOR," +
                " G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED AS DATE_SKILL_OBTAINED," +
                " G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES AS DATE_SKILL_EXPIRES," +
                " G_SKILLS_TO_EMP.DATE_EXTENDED AS DATE_EXTENDED \n");
        sb.append("  FROM TM_CLASS_SCHEDULE \n");
        sb.append(" LEFT JOIN TM_PERSONNEL \n"
                + "  ON (TM_CLASS_SCHEDULE.PERSONNEL_ID = TM_PERSONNEL.PERSONNEL_ID) \n"
                + " AND TM_PERSONNEL.R_STATUS = 'A' \n"
                + "  LEFT JOIN TM_MEMO_TEXT \n"
                + "  ON     (TM_CLASS_SCHEDULE.CS_MTSN = TM_MEMO_TEXT.MTSN) \n"
                + " AND (TM_CLASS_SCHEDULE.BUSINESS_UNIT = TM_MEMO_TEXT.BUSINESS_UNIT)\n"
                + " LEFT JOIN TM_PERSONNEL_BUM \n"
                + " ON     (TM_PERSONNEL.PISN = TM_PERSONNEL_BUM.PISN) \n"
                + " LEFT JOIN G_SKILLS_TO_EMP \n"
                + " ON     (TM_PERSONNEL.PISN = G_SKILLS_TO_EMP.PISN) \n"
                + " AND (G_SKILLS_TO_EMP.SKILL_LEVEL = :skillLevel)\n"
                + " AND (G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit)\n"
                + " AND (G_SKILLS_TO_EMP.R_STATUS = 'A')\n"); // TODO: need to find a better join statement here, might be the max revision condition
        // }
        sb.append(" WHERE (TRAINING_CLASS_SN = :trainingClassSn) AND (TM_CLASS_SCHEDULE.BUSINESS_UNIT = :businessUnit)");
        sb.append(" AND (TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        if (!isNullorEmpty(skillLevel)) {
            query.setParameter("skillLevel", skillLevel);
        } else {
            query.setParameter("skillLevel", null);
        }
        query.setParameter("trainingClassSn", trainingClassSn);

        List<TmSchedulingDTO> response = new ArrayList<>();

        List<Object[]> result = query.list();

        for (Object[] element : result) {
            TmSchedulingDTO record = new TmSchedulingDTO();
            
            record.setClassScheduleSn(element[0] != null ? ((Number) element[0]).longValue() : 0);
            record.setTrainingClassSn(element[1] != null ? ((Number) element[1]).longValue() : 0);
            record.setPersonnelId((String) element[2]);
            record.setDateAdded((Date) element[3]);
            record.setScheduled((String) element[4]);
            record.setConfirmed((String) element[5]);
            record.setAttendance((String) element[6]);
            record.setReasonForAbsence((String) element[7]);
            record.setCsMtsn(element[8] != null ? ((Number) element[8]).longValue() : 0);
            record.setAttachmentGrp(element[9] != null ? ((Number) element[9]).longValue() : 0);
            record.setBusinessUnit((String) element[10]);
            record.setReasonModified((String) element[11]);
            record.setRevision(element[12] != null ? ((Number) element[12]).longValue() : 0);
            record.setWhoModified((String) element[13]);
            record.setDateModified((Date) element[14]);
            record.setTestScore((String) element[15]);
            record.setDateTested((Date) element[16]);
            record.setDateClassTaken((Date) element[17]);
            record.setTestResults((String) element[18]);
            record.setTmClassSchedulePk(element[19] != null ? ((Number) element[19]).longValue() : 0);
            record.setLoginid((String) element[20]);
            record.setLastname((String) element[21]);
            record.setFirstname((String) element[22]);
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                record.setMemoText((String) element[23]);
            }
            else{
                record.setMemoText(StringHelper.clobToString((Clob) element[23]));
            }
            record.setSupervisor((String) element[24]);
            record.setDateSkillObtained((Date) element[25]);
            record.setDateSkillExpires((Date) element[26]);
            record.setDateExtended((Date) element[27]);
            
            response.add(record);
        }

        return response;
    }
    
    public List<GSkillsToEmp> getTmEscalationList(String skillLevel, String loginid, Date nextEscDateFrom, Date nextEscDateTo, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GSkillsToEmp> criteria = builder.createQuery(GSkillsToEmp.class);
        Root<GSkillsToEmp> root = criteria.from(GSkillsToEmp.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!isNullorEmpty(skillLevel)){
            if(skillLevel.contains("%") || skillLevel.contains("_")){
                predicates.add(builder.like(root.get("skillLevel"), skillLevel));
            }else{
                predicates.add(builder.equal(root.get("skillLevel"), skillLevel));
            }
        }
        
        if(!isNullorEmpty(loginid)){
            if(loginid.contains("%") || loginid.contains("_")){
                predicates.add(builder.like(root.get("loginid"), loginid));
            }else{
                predicates.add(builder.equal(root.get("loginid"), loginid));
            }
        }
        
        if(nextEscDateFrom != null) {
            predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("nextEscDate"), nextEscDateFrom));
        }
        
        if(nextEscDateTo != null) {
            predicates.add(builder.lessThanOrEqualTo(root.<Date>get("nextEscDate"), nextEscDateTo));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GSkillsToEmp> escalationList = session.createQuery(criteria).getResultList();
        return escalationList;
    }
    
    public boolean updatetTmEscalation(GSkillsToEmp tmRecord) {
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        
        try{
            session.update(tmRecord);
            GSkillsToEmpHist gSkillsToEmpHist = new GSkillsToEmpHist();
            BeanUtils.copyProperties(tmRecord, gSkillsToEmpHist);
            session.save(gSkillsToEmpHist);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        
        return isSuccess;
    }
    
         
    public void updateSaveTrainingClass(TmTrainingClass tmTrainingClass, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        if(isNewRecord){
            ZNextId zNextIdNonconform = null;
            if(tmTrainingClass.getTrainingClassSn() == 0){
                zNextIdNonconform = getNext("TM_TRAINING_CLASS", tmTrainingClass.getBusinessUnit(), "TRAINING_CLASS_SN");
                tmTrainingClass.setTrainingClassSn(zNextIdNonconform.getNextId());
            }
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            TmTrainingClassHist tmTrainingClassHist = new TmTrainingClassHist();
            PropertyHelper.copyProperties(tmTrainingClass, tmTrainingClassHist, PropertyHelper.getNullPropertyNames(tmTrainingClass));
                
            session.saveOrUpdate(tmTrainingClass);
            session.save(tmTrainingClassHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
        
    public void updateSaveTmClassSchedule(TmClassSchedule tmClassSchedule, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        if(tmClassSchedule.getTmClassSchedulePk() == 0){
            ZNextId zNextIdTmClassSched = null;
            if(tmClassSchedule.getClassScheduleSn()== 0){
                zNextIdTmClassSched = getNext("TM_CLASS_SCHEDULE", tmClassSchedule.getBusinessUnit(), "CLASS_SCHEDULE_SN");
                tmClassSchedule.setClassScheduleSn(zNextIdTmClassSched.getNextId());
            }
        }
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
//                tmClassSchedule.setRStatus("A");
            TmClassScheduleHist tmClassScheduleHist = new TmClassScheduleHist();
            PropertyHelper.copyProperties(tmClassSchedule, tmClassScheduleHist, PropertyHelper.getNullPropertyNames(tmClassSchedule));
            
            session.saveOrUpdate(tmClassSchedule);
            session.save(tmClassScheduleHist);
            
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void deleteTmClassSchedule(TmClassSchedule tmClassSchedule) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(tmClassSchedule);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public List<TmJobCode> getTmJobCodeList(String jobCode, String jobCodeDesc, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmJobCode> criteria = builder.createQuery(TmJobCode.class);
        Root<TmJobCode> root = criteria.from(TmJobCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        if (!isNullorEmpty(jobCode)) {
            if (jobCode.contains("%") || jobCode.contains("_")) {
                predicates.add(builder.like(root.get("jobCode"), jobCode));
            } else {
                predicates.add(builder.equal(root.get("jobCode"), jobCode));
            }
        }

        if (!isNullorEmpty(jobCodeDesc)) {
            if (jobCodeDesc.contains("%") || jobCodeDesc.contains("_")) {
                predicates.add(builder.like(root.get("jobCodeDesc"), jobCodeDesc));
            } else {
                predicates.add(builder.equal(root.get("jobCodeDesc"), jobCodeDesc));
            }
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("jobCode")));
        List<TmJobCode> jobList = session.createQuery(criteria).getResultList();
        return jobList;
    }

    public TmJobCodeToSkills getTmJobCodeToSkill(String jobCode, String skillLevel, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmJobCodeToSkills> criteria = builder.createQuery(TmJobCodeToSkills.class);
        Root<TmJobCodeToSkills> root = criteria.from(TmJobCodeToSkills.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("jobCode"), jobCode));
        predicates.add(builder.equal(root.get("skillLevel"), skillLevel));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).uniqueResult();
    }

    public TmJobCodeToSkills getTmJobCodeToSkillByPk(long tmJobCodeToSkillsPk) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmJobCodeToSkills> criteria = builder.createQuery(TmJobCodeToSkills.class);
        Root<TmJobCodeToSkills> root = criteria.from(TmJobCodeToSkills.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("tmJobCodeToSkillsPk"), tmJobCodeToSkillsPk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).uniqueResult();
    }

    public List<TmJobCodeToSkills> getTmJobCodeToSkillList(String jobCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));
        List<TmJobCodeToSkills>  tmJobCodeToSkills = queryList(TmJobCodeToSkills.class, conditions);
        return tmJobCodeToSkills;
    }

    public List<TmJobCodeToSkills> getTmJobCodeToSkillListUsingBuList(String jobCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));
        List<TmJobCodeToSkills>  tmJobCodeToSkills = queryList(TmJobCodeToSkills.class, conditions);
        return tmJobCodeToSkills;
    }

    public List<TmJobCodeToSkillLevelRelationDetailsDTO> getTmJobCodeToSkillRelationList(String jobCode, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT TM_JOB_CODE_TO_SKILLS.JOB_CODE,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.SKILL_LEVEL,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.BUSINESS_UNIT,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.ORIG_BUSINESS_UNIT,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.TM_JOB_CODE_TO_SKILLS_PK,");
        sql.append("    G_INSP_SKILL_LEVEL.SKILL_DESC ");
        sql.append("FROM   TM_JOB_CODE_TO_SKILLS");
        sql.append("       LEFT OUTER JOIN G_INSP_SKILL_LEVEL ON ( TM_JOB_CODE_TO_SKILLS.SKILL_LEVEL = G_INSP_SKILL_LEVEL.SKILL_LEVEL AND TM_JOB_CODE_TO_SKILLS.ORIG_BUSINESS_UNIT = G_INSP_SKILL_LEVEL.BUSINESS_UNIT )");
        sql.append("       WHERE TM_JOB_CODE_TO_SKILLS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("       AND ( TM_JOB_CODE_TO_SKILLS.JOB_CODE = :jobCode ) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("jobCode", jobCode);

        List<Object[]> queryList = query.list();

        List<TmJobCodeToSkillLevelRelationDetailsDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            TmJobCodeToSkillLevelRelationDetailsDTO record = new TmJobCodeToSkillLevelRelationDetailsDTO(element);
            response.add(record);
        }
        return response;
    }

    public TmJobCodeToSkillLevelRelationDetailsDTO getSingleTmJobCodeToSkillRelation(String jobCode, String skillLevel, List<String> businessUnits) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT TM_JOB_CODE_TO_SKILLS.JOB_CODE,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.SKILL_LEVEL,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.BUSINESS_UNIT,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.ORIG_BUSINESS_UNIT,");
        sql.append("	TM_JOB_CODE_TO_SKILLS.TM_JOB_CODE_TO_SKILLS_PK,");
        sql.append("    G_INSP_SKILL_LEVEL.SKILL_DESC ");
        sql.append("FROM   TM_JOB_CODE_TO_SKILLS");
        sql.append("       LEFT OUTER JOIN G_INSP_SKILL_LEVEL ON ( TM_JOB_CODE_TO_SKILLS.SKILL_LEVEL = G_INSP_SKILL_LEVEL.SKILL_LEVEL AND TM_JOB_CODE_TO_SKILLS.ORIG_BUSINESS_UNIT = G_INSP_SKILL_LEVEL.BUSINESS_UNIT )");
        sql.append("       WHERE TM_JOB_CODE_TO_SKILLS.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("       AND ( TM_JOB_CODE_TO_SKILLS.JOB_CODE = :jobCode ) ");
        sql.append("       AND ( TM_JOB_CODE_TO_SKILLS.SKILL_LEVEL = :skillLevel ) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("jobCode", jobCode);
        query.setParameter("skillLevel", skillLevel);

        Object[] element = (Object[]) query.uniqueResult();
        return new TmJobCodeToSkillLevelRelationDetailsDTO(element);
    }
    
    public List<TmCourseTemplates> queryTmCourseTemplates(List<String> buList, QueryOptionsDTO qOptions, String rStatus) {
        StringBuilder sql = new StringBuilder(6144);
        sql.append("SELECT ");
        sql.append("TM_COURSE_TEMPLATES.ACTUAL_COST, \n");
        sql.append("TM_COURSE_TEMPLATES.ATTACHMENT_GRP, \n");
        sql.append("TM_COURSE_TEMPLATES.BUDGET_APPROVED, \n");
        sql.append("TM_COURSE_TEMPLATES.BUSINESS_UNIT, \n");
        sql.append("TM_COURSE_TEMPLATES.CERTIFICATE_REQ, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_BUDGET, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_DESC, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_DURATION, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_DURATION_TYPE, \n");
        sql.append("TM_COURSE_TEMPLATES.COURSE_ID, \n");
        sql.append("TM_COURSE_TEMPLATES.CT_MTSN, \n");
        sql.append("TM_COURSE_TEMPLATES.DATE_MODIFIED, \n");
        sql.append("TM_COURSE_TEMPLATES.END_TIME, \n");
        sql.append("TM_COURSE_TEMPLATES.FOLLOWUP_SURVEY_REQ, \n");
        sql.append("TM_COURSE_TEMPLATES.GRADE_PARAMS, \n");
        sql.append("TM_COURSE_TEMPLATES.GRADE_REQ, \n");
        sql.append("TM_COURSE_TEMPLATES.INSTRUCTOR_ID, \n");
        sql.append("TM_COURSE_TEMPLATES.MAX_ATTENDEES, \n");
        sql.append("TM_COURSE_TEMPLATES.MIN_ATTENDEES, \n");
        sql.append("TM_COURSE_TEMPLATES.REFRESHER_COURSE_ONLY, \n");
        sql.append("TM_COURSE_TEMPLATES.ROOM_SETUP, \n");
        sql.append("TM_COURSE_TEMPLATES.R_STATUS, \n");
        sql.append("TM_COURSE_TEMPLATES.SKILL_LEVEL, \n");
        sql.append("TM_COURSE_TEMPLATES.START_TIME, \n");
        sql.append("TM_COURSE_TEMPLATES.SURVEY_FREQ, \n");
        sql.append("TM_COURSE_TEMPLATES.SURVEY_REQ, \n");
        sql.append("TM_COURSE_TEMPLATES.TESTING_REQ, \n");
        sql.append("TM_COURSE_TEMPLATES.TM_COURSE_TEMPLATES_PK, \n");
        sql.append("TM_COURSE_TEMPLATES.TRAINING_LOCATION, \n");
        sql.append("TM_COURSE_TEMPLATES.TRAINING_METHOD, \n");
        sql.append("TM_COURSE_TEMPLATES.WHO_MODIFIED \n");
        
        sql.append("FROM TM_COURSE_TEMPLATES \n");
        
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        
        sql.append("WHERE R_STATUS = :rs \n");
        sql.append("AND BUSINESS_UNIT IN (:busUnit) \n");
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString(), TmCourseTemplates.class);

        query.setParameter("rs", rStatus);
        query.setParameter("busUnit", buList);
        if(StringHelper.stringListHasSubstring(qOptions.getCriteria(), "buList")) {
            query.setParameterList("buList", buList);
        }
        
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        
        List<TmCourseTemplates> result = (List<TmCourseTemplates>) query.list();
        if (result == null) {
            result = new ArrayList<>();
        }
        
        return result;
    }

    public void saveUpdateTmCourseTemplate(TmCourseTemplates tmCourseTemplate) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(tmCourseTemplate);
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        } finally {
            session.close();
        }
    }
    
    public TmClassSchedule getTmClassSchedule (long classScheduleSn,long trainingClassSn, String personnelId, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "classScheduleSn", classScheduleSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "trainingClassSn", trainingClassSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        TmClassSchedule tmClassSchedule = querySingle(TmClassSchedule.class, conditions);
        return tmClassSchedule;        
    }
    
    public Pair<Long, List<TmPersonnelDTO>>queryPersonnelMaster(QueryRequestDTO req, QueryOptionsDTO qOptions, List<String> buList, String active,
                                                     List<String> addCrit, boolean skipBuFilter, String currentBu) {

        CteQueryResponseDTO personnelMasterCte = getPersonnelMasterListCTE("personnelMasterCte", qOptions, skipBuFilter, addCrit);

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(personnelMasterCte)
                .defaultOrderByColumn("TM_PERSONNEL_PK")
                .columnMapping(TmPersonnelMasterRecordColums.toMap())
                .queryParametersSetter(getPersonnelMasterQueryParametersSetter(skipBuFilter, active, buList))
                .build();

        List<Object[]> queryResponse = paginationUtilDAO.executePaginationQuery(params);
        return preparePersonnelMasterList(queryResponse, qOptions.getSelects(), skipBuFilter, currentBu);
    }
    
    
    public List<TmPersonnelDTO> getPersonnelMasterQueryResult(TmPersonnelMasterQueryListRequestDTO req, long personnelAccess, String businessUnit, String loginId, String personnelId, String deptNum) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT TM_PERSONNEL.PISN,"+ 
            "TM_PERSONNEL.PERSONNEL_ID,\n" +
            "TM_PERSONNEL.LOGINID,\n" +
            "TM_PERSONNEL.R_STATUS,\n" +
            "TM_PERSONNEL.FIRSTNAME,\n" +
            "TM_PERSONNEL.FIRST_INITIAL,\n" +
            "TM_PERSONNEL.LASTNAME,\n" +
            "TM_PERSONNEL.PHONE,\n" +
            "TM_PERSONNEL.PHONE_EXTENSION,\n" +
            "TM_PERSONNEL.EMAIL,\n" +
            "TM_PERSONNEL.PERSONNEL_TYPE,\n" +
            "TM_PERSONNEL.PERSONNEL_CLASS,\n" +
            "TM_PERSONNEL.DATE_HIRED,\n" +
            "TM_PERSONNEL.DATE_ASSIGNED,\n" +
            "TM_PERSONNEL.VALID_DL,\n" +
            "TM_PERSONNEL.DEV_PLAN_CREATED,\n" +
            "TM_PERSONNEL.INSP_STAMP_ID,\n" +
            "TM_PERSONNEL.WORK_CENTER,\n" +
            "TM_PERSONNEL.ASSESSED_BY,\n" +
            "TM_PERSONNEL.DATE_ASSESSED,\n" +
            "TM_PERSONNEL.NEXT_ASSESSMENT_DATE,\n" +
            "TM_PERSONNEL.REVISION,\n" +
            "TM_PERSONNEL.WHO_MODIFIED,\n" +
            "TM_PERSONNEL.DATE_MODIFIED,\n" +
            "TM_PERSONNEL.COMMENTS_TEXT,\n" +
            "TM_PERSONNEL.TM_PERSONNEL_PK,\n" +
            "TM_PERSONNEL_BUM.BUSINESS_UNIT,\n" +
            "TM_PERSONNEL_BUM.ALLOW_BU_ACCESS,\n" +
            "TM_PERSONNEL_BUM.SUPERVISOR,\n" +
            "TM_PERSONNEL_BUM.DEPT_NUM,\n" +
            "TM_PERSONNEL_BUM.JOB_CODE,\n" +
            "TM_PERSONNEL_BUM.LOCATION_CODE,\n" +
            "TM_PERSONNEL_BUM.WORK_SHIFT,\n" +
            "TM_PERSONNEL_BUM.INSTRUCTOR,\n" +
            "TM_PERSONNEL_BUM.INSTRUCTOR_TYPE,\n" +
            "TM_PERSONNEL_BUM.SUPPLIER,");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" AC_IDS1.FIRSTNAME || '  ' || AC_IDS1.LASTNAME AS SUPERVISOR_FULLNAME ");
        } else {
            sb.append(" AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS SUPERVISOR_FULLNAME ");
        }
        sb.append("  FROM TM_PERSONNEL TM_PERSONNEL\n"
                + " LEFT JOIN TM_PERSONNEL_BUM  TM_PERSONNEL_BUM \n"
                + "  ON TM_PERSONNEL.PISN = TM_PERSONNEL_BUM.PISN \n"
                + "  LEFT JOIN AC_IDS AC_IDS1 \n"
                + "  ON     TM_PERSONNEL_BUM.SUPERVISOR = AC_IDS1.LOGINID \n");
        sb.append("WHERE     (TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit)\n");

        if(!isNullorEmpty(req.getPersonnelId())) {
            sb.append(" AND (TM_PERSONNEL.PERSONNEL_ID = :personnelId) \n");
        }
        if(!isNullorEmpty(req.getLoginId())) {
            sb.append(" AND (TM_PERSONNEL.LOGINID = :loginId) \n");
        }
//        if(personnelAccess == 0){
//            sb.append( " AND ((TM_PERSONNEL.LOGINID = :loginId AND AND TM_PERSONNEL.LOGINID IS NOT NULL) OR (TM_PERSONNEL.PERSONNEL_ID = :personnelId AND TM_PERSONNEL.PERSONNEL_ID IS NOT NULL )) \n");
//        }
//        else if(personnelAccess == 1 && !isNullorEmpty(deptNum)){
//            sb.append( " AND (TM_PERSONNEL_BUM.DEPT_NUM = :deptNum  AND TM_PERSONNEL_BUM.DEPT_NUM IS NOT NULL ) \n");
//        }
            sb.append(" AND TM_PERSONNEL.R_STATUS = 'A'\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());

        if(!isNullorEmpty(req.getPersonnelId())) {
            query.setParameter("personnelId", req.getPersonnelId());
        }
        if(!isNullorEmpty(req.getLoginId())) {
            query.setParameter("loginId", req.getLoginId());
        }

        List<TmPersonnelDTO> response = new ArrayList<>();
        List<Object[]> result = query.list();

        for (Object[] element : result) {
            TmPersonnelDTO record = new TmPersonnelDTO();
            
            record.setPisn(element[0] != null ? ((Number) element[0]).longValue() : 0);
            record.setPersonnelId((String) element[1]);
            record.setLoginid((String) element[2]);
            record.setRStatus((String) element[3]);
            record.setFirstname((String) element[4]);
            record.setFirstInitial((String) element[5]);
            record.setLastname((String) element[6]);
            record.setPhone((String) element[7]);
            record.setPhoneExtension((String) element[8]);
            record.setEmail((String) element[9]);
            record.setPersonnelType((String) element[10]);
            record.setPersonnelClass((String) element[11]);
            record.setDateHired((Date) element[12]);
            record.setDateAssigned((Date) element[13]);
            record.setValidDl((String) element[14]);
            record.setDevPlanCreated((String) element[15]);
            record.setInspStampId((String) element[16]);
            record.setWorkCenter((String) element[17]);
            record.setAssessedBy((String) element[18]);
            record.setDateAssessed((Date) element[19]);
            record.setNextAssessmentDate((Date) element[20]);
            record.setRevision(element[21] != null ? ((Number) element[21]).longValue() : 0);
            record.setWhoModified((String) element[22]);
            record.setDateModified((Date) element[23]);
            if(!isNull(element[24])){
                record.setCommentsText((String)element[24].toString());
            }
            record.setTmPersonnelPk(element[25] != null ? ((Number) element[25]).longValue() : 0); 
            record.setBusinessUnit((String) element[26]);
            record.setAllowBuAccess((String) element[27]);
            record.setSupervisor((String) element[28]);
            record.setDeptNum((String) element[29]);
            record.setJobCode((String) element[30]);
            record.setLocationCode((String) element[31]);
            record.setWorkShift((String) element[32]);
            record.setInstructor((String) element[33]);
            record.setInstructorType((String) element[34]);
            record.setSupplier((String) element[35]);
           
            response.add(record);
        }
        return response;
    }

    public GInspSkillLevel getSkillLevel(String skillLevel) {
        if ("".equals(skillLevel)) {
            return null;
        }

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", skillLevel));
        GInspSkillLevel gInspSkillLevel = querySingle(GInspSkillLevel.class, conditions);

        if (gInspSkillLevel == null) {
            return null;
        }

        return gInspSkillLevel;
    }
    
    public List<TmpersonnelJobDTO> getTmPersonnelBumJob (long pisn, String businessUnit){
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT TM_PERSONNEL_BUM_JOB.PISN,"+ 
                "TM_PERSONNEL_BUM_JOB.ORIG_BUSINESS_UNIT,"+
                "TM_PERSONNEL_BUM_JOB.TM_PERSONNEL_BUM_JOB_PK,"+
                "TM_PERSONNEL_BUM_JOB.JOB_CODE,"+
            "TM_PERSONNEL_BUM_JOB.BUSINESS_UNIT,\n" +
            "TM_JOB_CODE.JOB_CODE_DESC,\n" +
            "TM_PERSONNEL_BUM_JOB.R_STATUS,\n" +
            "TM_JOB_CODE.TM_JOB_CODE_PK\n" );
        sb.append("  FROM TM_PERSONNEL_BUM_JOB TM_PERSONNEL_BUM_JOB\n" +
            " LEFT JOIN TM_JOB_CODE  TM_JOB_CODE\n"); // since invalid values can be inserted based on validation setup
        sb.append(" ON (TM_JOB_CODE.JOB_CODE = TM_PERSONNEL_BUM_JOB.JOB_CODE )\n");
        sb.append(" AND (TM_JOB_CODE.BUSINESS_UNIT = TM_PERSONNEL_BUM_JOB.ORIG_BUSINESS_UNIT)\n" );
        sb.append("WHERE  (TM_PERSONNEL_BUM_JOB.PISN = :pisn )\n" +
            "AND (TM_PERSONNEL_BUM_JOB.BUSINESS_UNIT = :businessUnit)\n" +
            "AND TM_PERSONNEL_BUM_JOB.R_STATUS = 'A'\n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("pisn", pisn);
        
        List<TmpersonnelJobDTO> response = new ArrayList<>();
        List<Object[]> result = query.list();

        for (Object[] element : result) {
            TmpersonnelJobDTO record = new TmpersonnelJobDTO();
            
            record.setPisn(element[0] != null ? ((Number) element[0]).longValue() : 0);
            record.setOrigBusinessUnit((String) element[1]);
            record.setTmPersonnelBumJobPk(element[2] != null ? ((Number) element[2]).longValue() : 0);
            record.setJobCode((String) element[3]);
            record.setBusinessUnit((String) element[4]);
            record.setJobCodeDesc((String) element[5]);
            record.setRStatus((String) element[6]);
            record.setTmJobCodePk(element[7] != null ? ((Number) element[7]).longValue() : 0);
           
            response.add(record);
        }
        return response;
    }

    public List<TmPersonnelBumJob> getTmPersonnelBumJobList (long pisn, String businessUnit){
        return getTmPersonnelBumJobList(pisn, businessUnit, null);
    }

    public List<TmPersonnelBumJob> getTmPersonnelBumJobList (long pisn, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<TmPersonnelBumJob> tmPersonnelBumJobList = session == null? queryList(TmPersonnelBumJob.class, conditions) : queryList(TmPersonnelBumJob.class, conditions, session);
        return tmPersonnelBumJobList;
    }
    
    public Long getNextPisn(){
        StringBuilder sb = new StringBuilder(1024);
        sb.append("select max(PISN) from TM_PERSONNEL");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        Number result = (Number) query.uniqueResult();
        result = (result == null) ? 0 : result;
        return result.longValue() + 1;
    }
    
    public TmJobCode getTmJobCode (String jobCode, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));

        TmJobCode tmJobCode = querySingle(TmJobCode.class, conditions);
        return tmJobCode;        
    }

    public TmJobCode getActiveTmJobCode (String jobCode, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "jobCode", jobCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(TmJobCode.class, conditions);
    }
    
    public TmPersonnelBum getTmPersonalBum (long pisn, String businessUnit){
        return getTmPersonalBum(pisn, businessUnit, null);
    }

    public TmPersonnelBum getTmPersonalBum (long pisn, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        TmPersonnelBum tmPersonalBum = session == null? querySingle(TmPersonnelBum.class, conditions) : querySingle(session, TmPersonnelBum.class, conditions);
        return tmPersonalBum;
    }

    public List<TmPersonnelBumAudit> getTmPersonalBumAudit (long pisn, String businessUnit){
        return getTmPersonalBumAudit(pisn, businessUnit, null);
    }

    public List<TmPersonnelBumAudit> getTmPersonalBumAudit (long pisn, String businessUnit, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<TmPersonnelBumAudit> tmPersonalBumList = session == null? queryList(TmPersonnelBumAudit.class, conditions) : queryList(TmPersonnelBumAudit.class, conditions, session);
        return tmPersonalBumList;
    }

    public void saveUpdateObject(Object object) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
                
            session.saveOrUpdate(object);

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void saveUpdateObject(Object object, Session session) throws Exception{
        session.saveOrUpdate(object);
    }
    
    public List<TmPersonnelBumAudit> getTmPersonnelBumAuditList(long pisn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "pisn", pisn));
        List<TmPersonnelBumAudit> response = queryList(TmPersonnelBumAudit.class, conditions);
        return response;
    }

    public List<TmPersonnelAudit> getTmPersonnelAuditList(long pisn) {
        return getTmPersonnelAuditList(Arrays.asList(pisn));
    }

    public List<TmPersonnelAudit> getTmPersonnelAuditList(List<Long> pisnList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "pisn", pisnList));
        List<TmPersonnelAudit> response = queryList(TmPersonnelAudit.class, conditions);
        return response;
    }

        
    public List<TmClassScheduleHist> getTmClassScheduleHist(String businessUnit, long trainingClassSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmClassScheduleHist> criteria = builder.createQuery(TmClassScheduleHist.class);
        Root<TmClassScheduleHist> root = criteria.from(TmClassScheduleHist.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("trainingClassSn"), trainingClassSn));

        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmClassScheduleHist> resultList = session.createQuery(criteria).getResultList();
        return resultList;
    }

    public List<TmTrainingClassHist> getTmTrainingClassHist(String businessUnit, long trainingClassSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmTrainingClassHist> criteria = builder.createQuery(TmTrainingClassHist.class);
        Root<TmTrainingClassHist> root = criteria.from(TmTrainingClassHist.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("trainingClassSn"), trainingClassSn));


        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmTrainingClassHist> resultList = session.createQuery(criteria).getResultList();
        return resultList;
    }

    public TmSetup getTmSetup (String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "tmsetupSn"));
        List<TmSetup> tmSetupList = queryList(TmSetup.class, conditions, orders, 1);
        if(tmSetupList != null && tmSetupList.size() > 0) {
            return tmSetupList.get(0);
        } else  {
            return null;
        }
    }

    public List<TmPersonnel> getTmPersonnelByPersonnelId(String personnelId) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        return queryList(TmPersonnel.class, conditions);
    }

    public List<TmPersonnel> getActiveTmPersonnelByPersonnelId(String personnelId) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "personnelId", personnelId));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(TmPersonnel.class, conditions);
    }

    public GSkillsToEmp getGSkillsToEmpByPk(long gSkillsToEmpPk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GSkillsToEmpPk", gSkillsToEmpPk));
        return querySingle(GSkillsToEmp.class, conditions);
    }

    public TmTrainingClass getTmTrainingClassRecord(long trainingClassSn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "trainingClassSn", trainingClassSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(TmTrainingClass.class, conditions);
    }

    public List<TmSkillsExpirationReportSubGroupDTO> getSkillsExpirationRecords(TmSkillsReportRequestDTO request) {
        String sql = getSkillsExpirationReportSql(request);
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", request.getBusinessUnit());
        query.setParameter("dateSkillExpiresFrom", request.getDateSkillExpiresFrom());
        query.setParameter("dateSkillExpiresTo", request.getDateSkillExpiresTo());
        if(!isNullorEmpty(request.getLoginId())) {
            query.setParameter("loginId", request.getLoginId());
        }
        if(!isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }
        if(!isNullorEmpty(request.getFirstName())) {
            query.setParameter("firstName", request.getFirstName());
        }
        if(!isNullorEmpty(request.getLastName())) {
            query.setParameter("lastName", request.getLastName());
        }
        if(!isNullorEmpty(request.getDepartmentNumber())) {
            query.setParameter("deptNumber", request.getDepartmentNumber());
        }
        if(!isNullorEmpty(request.getSupervisor())) {
            query.setParameter("supervisor", request.getSupervisor());
        }
        if(!isNullorEmpty(request.getSkillLevel())) {
            query.setParameter("skillLevel", request.getSkillLevel());
        }
        if(request.getDateExtendedFrom() != null && request.getDateExtendedTo() != null) {
            query.setParameter("dateExtendedFrom", request.getDateExtendedFrom());
            query.setParameter("dateExtendedTo", request.getDateExtendedTo());
        }
        List<TmSkillsExpirationReportSubGroupDTO> response = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        for(Object[] queryRecord : queryResult) {
            TmSkillsExpirationReportSubGroupDTO reportResponseDto = new TmSkillsExpirationReportSubGroupDTO();
            int index = 0;
            reportResponseDto.setSkillLevel((String) queryRecord[index++]);
            reportResponseDto.setLoginId((String) queryRecord[index++]);
            reportResponseDto.setDateExpires(dateUtils.convertToBuTimeZone((Date) queryRecord[index++], buTimeZoneId));
            reportResponseDto.setDateExtended(dateUtils.convertToBuTimeZone((Date) queryRecord[index++], buTimeZoneId));
            reportResponseDto.setName((String) queryRecord[index] + " "+ (String) queryRecord[index+1]);
            index++;
            index++;
            reportResponseDto.setPersonnelId((String) queryRecord[index++]);
            reportResponseDto.setInspectionStamp((String) queryRecord[index++]);
            reportResponseDto.setDepartment((String) queryRecord[index++]);
            reportResponseDto.setSupervisor((String) queryRecord[index++]);
            reportResponseDto.setGroupByValue((String) queryRecord[index]);
            response.add(reportResponseDto);
        }
        return response;
    }

    public String getSkillsExpirationReportSql(TmSkillsReportRequestDTO request) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT G_SKILLS_TO_EMP.SKILL_LEVEL, G_SKILLS_TO_EMP.LOGINID,G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, ");
        sql.append(" G_SKILLS_TO_EMP.DATE_EXTENDED,  TM_PERSONNEL.FIRSTNAME, TM_PERSONNEL.LASTNAME, ");
        sql.append(" TM_PERSONNEL.PERSONNEL_ID, TM_PERSONNEL.INSP_STAMP_ID, ");
        sql.append(" TM_PERSONNEL_BUM.DEPT_NUM, TM_PERSONNEL_BUM.SUPERVISOR, %groupByField% as ");
        sql.append(" Group_Field FROM G_SKILLS_TO_EMP LEFT JOIN TM_PERSONNEL ON ");
        sql.append(" (G_SKILLS_TO_EMP.PISN=TM_PERSONNEL.PISN) LEFT JOIN TM_PERSONNEL_BUM ON ");
        sql.append(" (TM_PERSONNEL.PISN=TM_PERSONNEL_BUM.PISN) LEFT JOIN G_INSP_SKILL_LEVEL ON ");
        sql.append(" (G_SKILLS_TO_EMP.SKILL_LEVEL=G_INSP_SKILL_LEVEL.SKILL_LEVEL) AND ");
        sql.append(" (G_SKILLS_TO_EMP.BUSINESS_UNIT=G_INSP_SKILL_LEVEL.BUSINESS_UNIT) WHERE ");
        sql.append(" (G_SKILLS_TO_EMP.R_STATUS = 'A') AND (TM_PERSONNEL.R_STATUS = 'A') AND ");
        sql.append(" (G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit) AND (TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit) ");
        sql.append(" AND ((G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES >= :dateSkillExpiresFrom) AND ");
        sql.append(" (G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES < :dateSkillExpiresTo)) ");

        if(!isNullorEmpty(request.getLoginId())) {
            sql.append(" AND (G_SKILLS_TO_EMP.LOGINID = :loginId) ");
        }
        if(!isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND (TM_PERSONNEL.PERSONNEL_ID = :personnelId) ");
        }
        if(!isNullorEmpty(request.getFirstName())) {
            sql.append(" AND (TM_PERSONNEL.FIRSTNAME = :firstName) ");
        }
        if(!isNullorEmpty(request.getLastName())) {
            sql.append("  AND (TM_PERSONNEL.LASTNAME = :lastName ) ");
        }
        if(!isNullorEmpty(request.getDepartmentNumber())) {
            sql.append(" AND (TM_PERSONNEL_BUM.DEPT_NUM = :deptNumber) ");
        }
        if(!isNullorEmpty(request.getSupervisor())) {
            sql.append(" AND (TM_PERSONNEL_BUM.SUPERVISOR = :supervisor) ");
        }
        if(!isNullorEmpty(request.getSkillLevel())) {
            sql.append(" AND (G_SKILLS_TO_EMP.SKILL_LEVEL = :skillLevel) ");
        }
        if(request.getDateExtendedFrom() != null && request.getDateExtendedTo() != null) {
            sql.append(" AND ((G_SKILLS_TO_EMP.DATE_EXTENDED >= :dateExtendedFrom) AND (G_SKILLS_TO_EMP.DATE_EXTENDED < :dateExtendedTo)) ");
        }
        sql.append(" Order by %groupByField% , G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES ");
        String groupByField = getGroupByMapForSkillExpirationReport(request.getGroupBy()).get("field");
        return sql.toString().replace("%groupByField%", groupByField);
    }

    public Map<String, String> getGroupByMapForSkillExpirationReport(String groupBy) {
        Map<String, String> grupByMap = new HashMap<>();
        switch (groupBy) {
            case "loginId":
                grupByMap.put("header", "Login ID");
                grupByMap.put("field", "G_SKILLS_TO_EMP.LOGINID");
                break;
            case "supervisor":
                grupByMap.put("header", "Supervisor");
                grupByMap.put("field", "TM_PERSONNEL_BUM.SUPERVISOR");
                break;
            case "department":
                grupByMap.put("header", "Department");
                grupByMap.put("field", "TM_PERSONNEL_BUM.DEPT_NUM");
                break;
            case "skillLevel":
                grupByMap.put("header", "Skill Level");
                grupByMap.put("field", "G_SKILLS_TO_EMP.SKILL_LEVEL");
                break;
            case "personnelId":
                grupByMap.put("header", "Personnel ID");
                grupByMap.put("field", "TM_PERSONNEL.PERSONNEL_ID");
                break;
            default:
                break;
        }
        return grupByMap;
    }

    public List<TmSkillLevelByPersonnelReportDTO> getSkillLevelByPersonnelReportData(TmSkillsReportRequestDTO request) {
        String sql = getSkillLevelByPersonnelReportSql(request);
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(request.getBusinessUnit());
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        if(!isNullorEmpty(request.getLoginId())) {
            query.setParameter("loginId", request.getLoginId());
        }
        query.setParameter("businessUnit", request.getBusinessUnit());
        if(!isNullorEmpty(request.getPersonnelId())) {
            query.setParameter("personnelId", request.getPersonnelId());
        }
        if(!isNullorEmpty(request.getFirstName())) {
            query.setParameter("firstName", request.getFirstName());
        }
        if(!isNullorEmpty(request.getLastName())) {
            query.setParameter("lastName", request.getLastName());
        }
        if(!isNullorEmpty(request.getDepartmentNumber())) {
            query.setParameter("deptNumber", request.getDepartmentNumber());
        }
        if(!isNullorEmpty(request.getSupervisor())) {
            query.setParameter("supervisor", request.getSupervisor());
        }
        if(!isNullorEmpty(request.getSkillLevel())) {
            query.setParameter("skillLevel", request.getSkillLevel());
        }
        if(!isNullorEmpty(request.getrStatus())) {
            query.setParameter("rStatus", request.getrStatus());
        }

        List<Object[]> queryResult = query.list();
        List<TmSkillLevelByPersonnelReportDTO> response = new ArrayList<>();
        for(Object[] queryRecord: queryResult) {
            TmSkillLevelByPersonnelReportDTO personnelReportDTO =  new TmSkillLevelByPersonnelReportDTO();
            String fullName = "";
            int index = 0;
            personnelReportDTO.setSkillLevel((String) queryRecord[index++]);
            personnelReportDTO.setDateSkillObtained((Date) queryRecord[index++]);
            personnelReportDTO.setDateSkillExpires((Date) queryRecord[index++]);
            personnelReportDTO.setDateExtended(dateUtils.convertToBuTimeZone((Date)queryRecord[index++], buTimeZoneId));
            personnelReportDTO.setReasonModified((String) queryRecord[index++]);
            personnelReportDTO.setTestScore((String) queryRecord[index++]);
            personnelReportDTO.setDateTested((Date) queryRecord[index++]);
            personnelReportDTO.setTestResult((String) queryRecord[index++]);
            personnelReportDTO.setFirstName((String) queryRecord[index++]);
            personnelReportDTO.setLastName((String) queryRecord[index++]);
            personnelReportDTO.setDescription((String) queryRecord[index++]);
            personnelReportDTO.setLoginId((String) queryRecord[index++]);
            personnelReportDTO.setPersonnelId((String) queryRecord[index++]);
            personnelReportDTO.setrStatus((String) queryRecord[index]);
            if (!isNullorEmpty(personnelReportDTO.getLastName())) {
                fullName = fullName.concat(personnelReportDTO.getLastName());
            }
            if (!isNullorEmpty(personnelReportDTO.getLastName()) && !isNullorEmpty(personnelReportDTO.getFirstName())) {
                fullName = fullName.concat(", ");
            }
            if (!isNullorEmpty(personnelReportDTO.getFirstName())) {
                fullName = fullName.concat(personnelReportDTO.getFirstName());
            }
            if ((!isNullorEmpty(personnelReportDTO.getLoginId()))) {
                fullName = fullName.concat(" Login ID: ").concat(personnelReportDTO.getLoginId());
            }
            if ((!isNullorEmpty(personnelReportDTO.getPersonnelId()))) {
                fullName = fullName.concat(" Personnel ID: ").concat(personnelReportDTO.getPersonnelId());
            }
            if ((!isNullorEmpty(personnelReportDTO.getrStatus()))) {
                if ("A".equals(personnelReportDTO.getrStatus())) {
                    fullName = fullName.concat(" Status: Active");
                } else {
                    if ("I".equals(personnelReportDTO.getrStatus())) {
                        fullName = fullName.concat(" Status: Inactive");
                    }
                }
            }
            personnelReportDTO.setFullName(fullName);
            response.add(personnelReportDTO);
        }
        return response;
    }

    private String getSkillLevelByPersonnelReportSql(TmSkillsReportRequestDTO request) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT G_SKILLS_TO_EMP.SKILL_LEVEL, G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED,  ");
        sql.append(" G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, G_SKILLS_TO_EMP.DATE_EXTENDED, ");
        sql.append(" G_SKILLS_TO_EMP.REASON_MODIFIED, G_SKILLS_TO_EMP.TEST_SCORE, ");
        sql.append(" G_SKILLS_TO_EMP.DATE_TESTED, G_SKILLS_TO_EMP.TEST_RESULT, ");
        sql.append(" AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, G_INSP_SKILL_LEVEL.SKILL_DESC, AC_IDS.LOGINID, AC_IDS.PERSONNEL_ID, ");
        sql.append(" AC_IDS.R_STATUS ");
        sql.append(" FROM AC_IDS_BUM LEFT JOIN G_SKILLS_TO_EMP ");
        sql.append(" ON (AC_IDS_BUM.LOGINID=G_SKILLS_TO_EMP.LOGINID) ");
        sql.append(" AND (AC_IDS_BUM.BUSINESS_UNIT=G_SKILLS_TO_EMP.BUSINESS_UNIT) ");
        sql.append(" LEFT JOIN G_INSP_SKILL_LEVEL  ");
        sql.append(" ON (G_SKILLS_TO_EMP.SKILL_LEVEL=G_INSP_SKILL_LEVEL.SKILL_LEVEL)  ");
        sql.append(" AND (G_SKILLS_TO_EMP.BUSINESS_UNIT=G_INSP_SKILL_LEVEL.BUSINESS_UNIT) , AC_IDS  ");
        sql.append(" WHERE (AC_IDS.LOGINID = AC_IDS_BUM.LOGINID) ");
        sql.append(" AND (G_SKILLS_TO_EMP.R_STATUS = 'A')  ");
        sql.append(" AND (G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit) ");
        if(!isNullorEmpty(request.getLoginId())) {
            sql.append(" AND (G_SKILLS_TO_EMP.LOGINID = :loginId)  ");
        }
        if(!isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND AC_IDS.PERSONNEL_ID = :personnelId ");
        }
        if(!isNullorEmpty(request.getFirstName())) {
            sql.append(" AND (AC_IDS.FIRSTNAME = :firstName) ");
        }
        if(!isNullorEmpty(request.getLastName())) {
            sql.append(" AND (AC_IDS.LASTNAME = :lastName ) ");
        }
        if(!isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (AC_IDS.R_STATUS = :rStatus ) ");
        }
        if(!isNullorEmpty(request.getDepartmentNumber())) {
            sql.append(" AND (AC_IDS_BUM.DEPT_NUM = :deptNumber) ");
        }
        if(!isNullorEmpty(request.getSupervisor())) {
            sql.append(" AND (AC_IDS_BUM.SUPERVISOR = :supervisor) ");
        }
        if(!isNullorEmpty(request.getSkillLevel())) {
            sql.append(" AND (G_SKILLS_TO_EMP.SKILL_LEVEL = :skillLevel) ");
        }
        sql.append(" UNION ");
        sql.append(" SELECT G_SKILLS_TO_EMP.SKILL_LEVEL , G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED,  ");
        sql.append(" G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, G_SKILLS_TO_EMP.DATE_EXTENDED, ");
        sql.append(" G_SKILLS_TO_EMP.REASON_MODIFIED, G_SKILLS_TO_EMP.TEST_SCORE, ");
        sql.append(" G_SKILLS_TO_EMP.DATE_TESTED, G_SKILLS_TO_EMP.TEST_RESULT, ");
        sql.append(" TM_PERSONNEL.FIRSTNAME, TM_PERSONNEL.LASTNAME, ");
        sql.append(" G_INSP_SKILL_LEVEL.SKILL_DESC, TM_PERSONNEL.LOGINID,  TM_PERSONNEL.PERSONNEL_ID, ");
        sql.append(" TM_PERSONNEL.R_STATUS ");
        sql.append(" FROM TM_PERSONNEL_BUM LEFT JOIN G_SKILLS_TO_EMP  ");
        sql.append(" ON (TM_PERSONNEL_BUM.PISN=G_SKILLS_TO_EMP.PISN) ");
        sql.append(" AND (TM_PERSONNEL_BUM.BUSINESS_UNIT=G_SKILLS_TO_EMP.BUSINESS_UNIT)  ");
        sql.append(" LEFT JOIN G_INSP_SKILL_LEVEL  ");
        sql.append(" ON (G_SKILLS_TO_EMP.SKILL_LEVEL=G_INSP_SKILL_LEVEL.SKILL_LEVEL)  ");
        sql.append(" AND (G_SKILLS_TO_EMP.BUSINESS_UNIT=G_INSP_SKILL_LEVEL.BUSINESS_UNIT) , TM_PERSONNEL ");
        sql.append(" WHERE (TM_PERSONNEL.PISN = TM_PERSONNEL_BUM.PISN)  ");
        sql.append(" AND (G_SKILLS_TO_EMP.R_STATUS = 'A')  ");
        if(!isNullorEmpty(request.getLoginId())) {
            sql.append(" AND (G_SKILLS_TO_EMP.PISN IN ( ");
            sql.append("        SELECT PISN FROM TM_PERSONNEL ");
            sql.append("        WHERE LOGINID = :loginId ");
            sql.append(" )) ");
        }
        sql.append(" AND (G_SKILLS_TO_EMP.BUSINESS_UNIT = :businessUnit)  ");
        sql.append(" AND ((G_SKILLS_TO_EMP.LOGINID IS NULL) OR (G_SKILLS_TO_EMP.LOGINID = '')) ");
        if(!isNullorEmpty(request.getPersonnelId())) {
            sql.append(" AND TM_PERSONNEL.PERSONNEL_ID = :personnelId ");
        }
        if(!isNullorEmpty(request.getFirstName())) {
            sql.append(" AND (TM_PERSONNEL.FIRSTNAME = :firstName) ");
        }
        if(!isNullorEmpty(request.getLastName())) {
            sql.append("  AND (TM_PERSONNEL.LASTNAME = :lastName ) ");
        }
        if(!isNullorEmpty(request.getrStatus())) {
            sql.append(" AND (TM_PERSONNEL.R_STATUS = :rStatus ) ");
        }
        if(!isNullorEmpty(request.getDepartmentNumber())) {
            sql.append(" AND (TM_PERSONNEL_BUM.DEPT_NUM = :deptNumber) ");
        }
        if(!isNullorEmpty(request.getSupervisor())) {
            sql.append(" AND (TM_PERSONNEL_BUM.SUPERVISOR = :supervisor) ");
        }
        if(!isNullorEmpty(request.getSkillLevel())) {
            sql.append(" AND (G_SKILLS_TO_EMP.SKILL_LEVEL = :skillLevel) ");
        }
        sql.append(" ORDER BY LASTNAME, FIRSTNAME, LOGINID, PERSONNEL_ID ASC \n");
        return sql.toString();
    }

    public List<String> getTmAssociatedJobCodeToSkills(String jobCode, List<String> associatedJobCodes, String businessUnit) {
        List<String> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT SKILL_LEVEL from TM_JOB_CODE_TO_SKILLS");
        sql.append("    WHERE BUSINESS_UNIT = :businessUnit AND JOB_CODE = :jobCode ");
        if (associatedJobCodes.size() > 0) {
            sql.append("    AND SKILL_LEVEL NOT IN (SELECT SKILL_LEVEL from TM_JOB_CODE_TO_SKILLS ");
            sql.append("        WHERE BUSINESS_UNIT = :businessUnit and JOB_CODE in (:associatedJobCodes)) ");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("jobCode", jobCode);
        if (associatedJobCodes.size() > 0) {
            query.setParameter("associatedJobCodes", associatedJobCodes);
        }
        List<Object[]> queryList = query.list();
        if (queryList != null && queryList.size() > 0) {
            for (Object element : queryList) {
                if (element != null) {
                    response.add((String) element);
                }
            }
        }
        return response;
    }

    public CteQueryResponseDTO getPersonnelMasterListCTE(String cteName, QueryOptionsDTO qOptions, boolean skipBuFilter, List<String> addCrit) {
        StringBuilder sql = new StringBuilder(4096);
        sql.append(" ").append(cteName).append(" AS (\n");
        sql.append(getSelectQueryForPersonnelMasterList(qOptions.getSelects()));

        sql.append("FROM TM_PERSONNEL").append(getNolockString());
        sql.append("LEFT JOIN TM_PERSONNEL_BUM").append(getNolockString());
        sql.append("ON TM_PERSONNEL_BUM.PISN = TM_PERSONNEL.PISN\n");
        sql.append("LEFT JOIN AC_IDS AC_IDSS").append(getNolockString());
        sql.append("ON AC_IDSS.LOGINID = TM_PERSONNEL_BUM.SUPERVISOR \n");

        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("WHERE TM_PERSONNEL.R_STATUS = :status \n");

        for (String item : addCrit) {
            sql.append(item);
            sql.append("\n");
        }

        if(!skipBuFilter) {
            sql.append(" AND TM_PERSONNEL_BUM.BUSINESS_UNIT in (:buList)");
        }
        sql.append("\n");

        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public StringBuilder getSelectQueryForPersonnelMasterList(List<SelectDTO> selects) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT ");
        sql.append("TM_PERSONNEL.ASSESSED_BY, \n");
        sql.append("TM_PERSONNEL.DATE_ASSESSED, \n");
        sql.append("TM_PERSONNEL.DATE_ASSIGNED, \n");
        sql.append("TM_PERSONNEL.DATE_HIRED, \n");
        sql.append("TM_PERSONNEL.DATE_MODIFIED, \n");
        sql.append("TM_PERSONNEL.DEV_PLAN_CREATED, \n");
        sql.append("TM_PERSONNEL.EMAIL, \n");
        sql.append("TM_PERSONNEL.FIRSTNAME, \n");
        sql.append("TM_PERSONNEL.FIRST_INITIAL, \n");
        sql.append("TM_PERSONNEL.INSP_STAMP_ID, \n");
        sql.append("TM_PERSONNEL.LASTNAME, \n");
        sql.append("TM_PERSONNEL.LOGINID, \n");
        sql.append("TM_PERSONNEL.NEXT_ASSESSMENT_DATE, \n");
        sql.append("TM_PERSONNEL.PERSONNEL_CLASS, \n");
        sql.append("TM_PERSONNEL.PERSONNEL_ID, \n");
        sql.append("TM_PERSONNEL.PERSONNEL_TYPE, \n");
        sql.append("TM_PERSONNEL.PHONE, \n");
        sql.append("TM_PERSONNEL.PHONE_EXTENSION, \n");
        sql.append("TM_PERSONNEL.PISN, \n");
        sql.append("TM_PERSONNEL.REVISION, \n");
        sql.append("TM_PERSONNEL.R_STATUS, \n");
        sql.append("TM_PERSONNEL.TM_PERSONNEL_PK, \n");
        sql.append("TM_PERSONNEL.VALID_DL, \n");
        sql.append("TM_PERSONNEL.WHO_MODIFIED, \n");
        sql.append("TM_PERSONNEL.WORK_CENTER, \n");
        sql.append("TM_PERSONNEL.COMMENTS_TEXT, \n");
        sql.append("TM_PERSONNEL_BUM.BUSINESS_UNIT, \n");
        sql.append("TM_PERSONNEL_BUM.ALLOW_BU_ACCESS, \n");
        sql.append("TM_PERSONNEL_BUM.SUPERVISOR, \n");
        sql.append("TM_PERSONNEL_BUM.DEPT_NUM, \n");
        sql.append("TM_PERSONNEL_BUM.JOB_CODE, \n");
        sql.append("TM_PERSONNEL_BUM.LOCATION_CODE, \n");
        sql.append("TM_PERSONNEL_BUM.WORK_SHIFT, \n");
        sql.append("TM_PERSONNEL_BUM.INSTRUCTOR, \n");
        sql.append("TM_PERSONNEL_BUM.INSTRUCTOR_TYPE, \n");
        sql.append("TM_PERSONNEL_BUM.SUPPLIER, \n");
        sql.append("AC_IDSS.FIRSTNAME AS SUPER_FIRST, \n");
        sql.append("AC_IDSS.LASTNAME AS SUPER_LAST");
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        return sql;
    }

    private Pair<Long, List<TmPersonnelDTO>> preparePersonnelMasterList(List<Object[]> queryResponse, List<SelectDTO> selects, boolean skipBuFilter, String currentBu) {
        long totalCount = 0;
        List<TmPersonnelDTO> result = new ArrayList<>();

        for (Object item[] : queryResponse) {
            TmPersonnelDTO dto = new TmPersonnelDTO();
            int idx = 0;
            dto.setAssessedBy((String) item[idx]);
            idx++;
            if (item[idx] != null) {
                dto.setDateAssessed((Date) item[idx]);
            }
            idx++;
            if (item[idx] != null) {
                dto.setDateAssigned((Date) item[idx]);
            }
            idx++;
            if (item[idx] != null) {
                dto.setDateHired((Date) item[idx]);
            }
            idx++;
            if (item[idx] != null) {
                dto.setDateModified((Date) item[idx]);
            }
            idx++;
            dto.setDevPlanCreated((String) item[idx]);
            idx++;
            dto.setEmail((String) item[idx]);
            idx++;
            dto.setFirstname((String) item[idx]);
            idx++;
            dto.setFirstInitial((String) item[idx]);
            idx++;
            dto.setInspStampId((String) item[idx]);
            idx++;
            dto.setLastname((String) item[idx]);
            idx++;
            dto.setLoginid((String) item[idx]);
            idx++;
            if (item[idx] != null) {
                dto.setNextAssessmentDate((Date) item[idx]);
            }
            idx++;
            dto.setPersonnelClass((String) item[idx]);
            idx++;
            dto.setPersonnelId((String) item[idx]);
            idx++;
            dto.setPersonnelType((String) item[idx]);
            idx++;
            dto.setPhone((String) item[idx]);
            idx++;
            dto.setPhoneExtension((String) item[idx]);
            idx++;
            dto.setPisn(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setRevision(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setRStatus((String) item[idx]);
            idx++;
            dto.setTmPersonnelPk(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setValidDl((String) item[idx]);
            idx++;
            dto.setWhoModified((String) item[idx]);
            idx++;
            dto.setWorkCenter((String) item[idx]);
            idx++;
            if (ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE )) {
                Clob clob = (Clob) item[idx];
                if (clob != null) {
                    try {
                        dto.setCommentsText(clob.getSubString(1, (int) clob.length()));
                    } catch (SQLException e) {
                        e.printStackTrace();
                    }
                }
            } else {
                dto.setCommentsText((String) item[idx]);
            }
            idx++;
            String recordBu = (String) item[idx];
            // TM_PERSONNEL_BUM fields
            dto.setBusinessUnit((String) item[idx]);
            idx++;
            if (skipBuFilter && !currentBu.equals(recordBu)) {
                idx = idx + 8;
            } else {
                dto.setAllowBuAccess((String) item[idx]);
                idx++;
                dto.setSupervisor((String) item[idx]);
                idx++;
                dto.setDeptNum((String) item[idx]);
                idx++;
                dto.setJobCode((String) item[idx]);
                idx++;
                dto.setLocationCode((String) item[idx]);
                idx++;
                dto.setWorkShift((String) item[idx]);
                idx++;
                dto.setInstructor((String) item[idx]);
                idx++;
                dto.setInstructorType((String) item[idx]);
                idx++;
                dto.setSupplier((String) item[idx]);
            }
            List<String> nlist = new ArrayList<>();
            idx++;
            if(StringUtils.isNotEmpty((String)item[idx])) {
                nlist.add((String)item[idx]);
            }
            idx++;
            if(StringUtils.isNotEmpty((String)item[idx])) {
                nlist.add((String)item[idx]);
            }
            dto.setSupervisorName(StringHelper.getConcatenatedString(nlist, " "));

            List<CustomDataDTO> addFields = new ArrayList<>();
            if ( selects.size() > 0 ) {
                for ( SelectDTO s : selects ) {
                    idx++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[idx]);
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            idx++;
            totalCount = ((Number) item[idx]).longValue();

            result.add(dto);
        }

        return new Pair<>(totalCount, result);
    }

    private Consumer<NativeQuery<Object[]>> getPersonnelMasterQueryParametersSetter(boolean skipBuFilter, String active, List<String> businessUnits) {
        return (query) -> {
            query.setParameter("status", active);
            if (!skipBuFilter) {
                query.setParameterList("buList", businessUnits);
            }
        };
    }
}
