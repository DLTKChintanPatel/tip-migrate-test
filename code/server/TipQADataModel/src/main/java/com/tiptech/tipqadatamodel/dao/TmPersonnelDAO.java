// LINT_TAG FFC9AD9688632DEE5EEC3BB1431EBAEC7D68BBAC6FA74237216AC87DB5D56363
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.domain.TmPersonnelAudit;
import com.tiptech.tipqadatamodel.domain.TmPersonnelBum;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ExpiredSkillPersonnelIdInfoRespObj;
import com.tiptech.tipqadatamodel.dto.ExpiredSkillPersonnelIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormRequestDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdFindFormResponseListDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdResponseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationObject;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.TmPersonnelColumns;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "TmPersonnelDAO")
@Transactional
public class TmPersonnelDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(TmPersonnelDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;
    
    
    public List<PersonnelToSkillRelationObject> queryPersonnelToSkillRel(List<String> businessUnits, QueryOptionsDTO qOptions, List<String> addCrit, String rStatus, Map<String, String> loadOptions) {
        CteQueryResponseDTO baseCte = getPersonnelToSkillRelCte("PersonnelToSkillrelCte", qOptions, addCrit);

        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(loadOptions)
                .baseCte(baseCte)
                .defaultOrderByColumn("TM_PERSONNEL_PK")
                .columnMapping(TmPersonnelColumns.toMap())
                .queryParametersSetter(getQueryParametersSetterForPersonnelToSkillRel(businessUnits, baseCte.getQueryString().contains(":rStatus") ? rStatus : null))
                .build();

        List<Object[]> queryResponse = paginationUtilDAO.executePaginationQuery(params);
        List<PersonnelToSkillRelationObject> result = new ArrayList<>();
        
        for (Object item[] : queryResponse) {
            PersonnelToSkillRelationObject record = new PersonnelToSkillRelationObject(item);
            result.add(record);
        }
        
        return result;
    }

    private Consumer<NativeQuery<Object[]>> getQueryParametersSetterForPersonnelToSkillRel(List<String> buList, String rStatus) {
        return query -> {
            query.setParameterList("businessUnit", buList);
            if(!isNullorEmpty(rStatus)) {
                query.setParameter("rStatus", rStatus);
            }
        };
    }

    private CteQueryResponseDTO getPersonnelToSkillRelCte(String cteName, QueryOptionsDTO qOptions, List<String> addCrit) {
        StringBuilder sql = new StringBuilder( 1024 );

        List<SelectDTO> selects = qOptions.getSelects();

        sql.append("SELECT DISTINCT TM_PERSONNEL.PISN, \n");
        sql.append("TM_PERSONNEL.PERSONNEL_ID, \n");
        sql.append("TM_PERSONNEL.LOGINID, \n");
        sql.append("TM_PERSONNEL.FIRSTNAME, \n");
        sql.append("TM_PERSONNEL.FIRST_INITIAL, \n");
        sql.append("TM_PERSONNEL.LASTNAME ,\n");
        sql.append("TM_PERSONNEL_BUM.BUSINESS_UNIT, \n");
        sql.append("TM_PERSONNEL_BUM.SUPERVISOR, \n");
        sql.append("TM_PERSONNEL_BUM.DEPT_NUM, \n");
        sql.append("TM_PERSONNEL.INSP_STAMP_ID, \n");
        sql.append("TM_PERSONNEL.R_STATUS ");
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM TM_PERSONNEL \n");
        sql.append("LEFT JOIN TM_PERSONNEL_BUM ON TM_PERSONNEL_BUM.PISN = TM_PERSONNEL.PISN \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("WHERE (1 = 1) \n");
        for (String item : addCrit) {
            sql.append(item);
            sql.append("\n");
        }
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        sql.append(" AND TM_PERSONNEL_BUM.BUSINESS_UNIT IN (:businessUnit) ");
        sql.append(" ORDER BY TM_PERSONNEL.PISN \n");

        return new CteQueryResponseDTO(sql.toString(), cteName);
    }
    
    public PersonnelToSkillRelationQueryResponseDTO getPersonnelToSkillRelQueryResult (String businessUnit, String loginId, String personnelId, String firstName, String lastName, String departmentNumber, String supervisor, String skillLevel, Date dateSkillObtained, Date dateSkillExpires, String skillRequried, String designationAchieved, String documentAchieved, String appliesToAm, String appliesToNc, String appliesToCa, String appliesToRi, String appliesToGt, String appliesToSn, String appliesToIp, String appliesToTm, String rStatus ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT DISTINCT TM_PERSONNEL.PISN,\n" +
                        "  TM_PERSONNEL.PERSONNEL_ID,\n" +
                        "  TM_PERSONNEL.LOGINID,\n" +
                        "  TM_PERSONNEL.FIRSTNAME,\n" +
                        "  TM_PERSONNEL.FIRST_INITIAL,\n" +
                        "  TM_PERSONNEL.LASTNAME,\n" +
                        "  TM_PERSONNEL_BUM.BUSINESS_UNIT,\n" +
                        "  TM_PERSONNEL_BUM.SUPERVISOR,\n" +
                        "  TM_PERSONNEL_BUM.DEPT_NUM,\n" +
                        "  INSP_STAMP_ID\n" +
                        "    FROM TM_PERSONNEL\n" +
                        "          Left Join TM_PERSONNEL_BUM \n" +
                        "            ON TM_PERSONNEL.PISN =  TM_PERSONNEL_BUM.PISN\n");
//        if(!isNull(dateSkillObtained) || !isNull(dateSkillExpires) || !isNullorEmpty(skillLevel) || !isNullorEmpty(skillRequried) || !isNullorEmpty(designationAchieved) || !isNullorEmpty(documentAchieved)){
            sb.append( "          Left Join G_SKILLS_TO_EMP \n" +
                        "            ON TM_PERSONNEL_BUM.PISN = G_SKILLS_TO_EMP.PISN AND TM_PERSONNEL_BUM.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT AND G_SKILLS_TO_EMP.R_STATUS = 'A'\n" +
                        "          Left Join G_INSP_SKILL_LEVEL\n" +
                        "            ON G_SKILLS_TO_EMP.SKILL_LEVEL = G_INSP_SKILL_LEVEL.SKILL_LEVEL AND G_SKILLS_TO_EMP.BUSINESS_UNIT = G_INSP_SKILL_LEVEL.BUSINESS_UNIT");
//        }
                       
        
        sb.append(" WHERE 1=1 ");
        if(!isNullorEmpty(loginId)){
            if(loginId.contains("%") || loginId.contains("_")){
                sb.append("  AND TM_PERSONNEL.LOGINID like :loginId \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.LOGINID = :loginId \n" );
            }
        }
        
        if(!isNullorEmpty(personnelId)){
            if(personnelId.contains("%") || personnelId.contains("_")){
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID like :personnelId \n" );
            }
            else{
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID = :personnelId \n" );
            }
        }
        
        if(!isNullorEmpty(firstName)){
             if(firstName.contains("%") || firstName.contains("_")){
                sb.append(" AND TM_PERSONNEL.FIRSTNAME like :firstName) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.FIRSTNAME = :firstName) \n" );
            }
        }
        
        if(!isNullorEmpty(lastName)){
             if(lastName.contains("%") || lastName.contains("_")){
                sb.append(" AND TM_PERSONNEL.LASTNAME like :lastName) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.LASTNAME = :lastName) \n" );
            }
        }
        
        if(!isNullorEmpty(departmentNumber)){
             if(departmentNumber.contains("%") || departmentNumber.contains("_")){
                sb.append(" AND TM_PERSONNEL.DEPT_NUM like :departmentNumber) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.DEPT_NUM = :departmentNumber) \n" );
            }
        }
        
        if(!isNullorEmpty(supervisor)){
             if(supervisor.contains("%") || supervisor.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR like :supervisor) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR = :supervisor) \n" );
            }
        }
        
        if(!isNullorEmpty(appliesToAm)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_AM = :appliesToAm) \n" );
        }
        if(!isNullorEmpty(appliesToCa)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_CA = :appliesToCa) \n" );
        }
        if(!isNullorEmpty(appliesToGt)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_GT = :appliesToGt) \n" );
        }
        if(!isNullorEmpty(appliesToIp)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_IP = :appliesToIp) \n" );
        }
        if(!isNullorEmpty(appliesToRi)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_RI = :appliesToRi) \n" );
        }
        if(!isNullorEmpty(appliesToSn)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_SN = :appliesToSn) \n" );
        }
        if(!isNullorEmpty(appliesToTm)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_TM = :appliesToTm) \n" );
        }
        if(!isNullorEmpty(appliesToNc)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_NC = :appliesToNc) \n" );
        }
        if(!isNullorEmpty(skillRequried)){
            sb.append(" AND G_SKILLS_TO_EMP.SKILL_REQ  = :skillRequried \n" );
        }
        if(!isNullorEmpty(designationAchieved)){
             if(designationAchieved.contains("%") || designationAchieved.contains("_")){
                sb.append(" AND G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED like :designationAchieved) \n" );
            }
            else{
                sb.append(" AND G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED = :designationAchieved) \n" );
            }
        }
        
        if(!isNullorEmpty(documentAchieved)){
             if(documentAchieved.contains("%") || documentAchieved.contains("_")){
                sb.append(" AND G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED like :designationAchieved) \n" );
            }
            else{
                sb.append(" AND G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED = :designationAchieved) \n" );
            }
        }
        sb.append(" AND TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND TM_PERSONNEL.R_STATUS = :rStatus ORDER BY TM_PERSONNEL.LOGINID, TM_PERSONNEL.PERSONNEL_ID ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter( "rStatus", rStatus );
        query.setParameter( "businessUnit", businessUnit);
        if(!isNullorEmpty(loginId)){
            query.setParameter( "loginId", loginId );
        }
        if(!isNullorEmpty(personnelId)){
            query.setParameter( "skillLevel", skillLevel );
        }
        if(!isNullorEmpty(firstName)){
            query.setParameter( "firstName", firstName );
        }
        if(!isNullorEmpty(lastName)){
            query.setParameter( "lastName", lastName );
        }
        if(!isNullorEmpty(departmentNumber)){
            query.setParameter( "departmentNumber", departmentNumber );
        }
        if(!isNullorEmpty(supervisor)){
            query.setParameter( "supervisor", supervisor );
        }
        if(!isNullorEmpty(appliesToAm)){
            query.setParameter( "appliesToAm", appliesToAm );
        }
        if(!isNullorEmpty(appliesToCa)){
            query.setParameter( "appliesToCa", appliesToCa );
        }     
        if(!isNullorEmpty(appliesToGt)){
            query.setParameter( "appliesToGt", appliesToGt );
        } 
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter( "appliesToIp", appliesToIp );
        } 
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter( "appliesToRi", appliesToRi );
        } 
        if(!isNullorEmpty(appliesToSn)){
            query.setParameter( "appliesToSn", appliesToSn );
        } 
        if(!isNullorEmpty(appliesToTm)){
            query.setParameter( "appliesToTm", appliesToTm );
        } 
        if(!isNullorEmpty(appliesToNc)){
            query.setParameter( "appliesToNc", appliesToNc );
        } 
        if(!isNullorEmpty(skillRequried)){
            query.setParameter( "skillRequried", skillRequried );
        }
        if(!isNullorEmpty(designationAchieved)){
            query.setParameter( "designationAchieved", designationAchieved );
        }
        if(!isNullorEmpty(documentAchieved)){
            query.setParameter( "documentAchieved", documentAchieved );
        }
        if(!isNullorEmpty(businessUnit)){
            query.setParameter( "businessUnit", businessUnit );
        }
        PersonnelToSkillRelationQueryResponseDTO responseList = new PersonnelToSkillRelationQueryResponseDTO();
        List<PersonnelToSkillRelationObject> resultList = new ArrayList<>();
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            PersonnelToSkillRelationObject record = new PersonnelToSkillRelationObject(element);
            resultList.add(record);
        }

        responseList.setPersonnelToSkillRelList(resultList);
        return responseList;
    }

    public PersonnelIdFindFormResponseListDTO getTmPersonnelRecordList(List<String> businessUnitList, String rStatus, PersonnelIdFindFormRequestDTO request) {
        return getTmPersonnelRecordList(businessUnitList, rStatus,
                request.getLoginId(), request.getPersonnelId(), request.getFirstName(), request.getLastName(), request.getDeptNum(), request.getSupervisor(), request.getJobCode(), request.getInstructorType(), request.getSupplier(), request.getIgnoreFld(), request.getInstructor());
    }

    public PersonnelIdFindFormResponseListDTO getTmPersonnelRecordList (
            List<String> businessUnitList,
            String rStatus,
            String loginId,
            String personnelId,
            String firstname,
            String lastname,
            String deptNum,
            String supervisor,
            String jobCode,
            String instructorType,
            String supplier,
            String ignoreFld,
            String instructor){
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT TM_PERSONNEL.PERSONNEL_ID,\n" +
            "       TM_PERSONNEL.LOGINID,\n" +
            "       TM_PERSONNEL.FIRSTNAME,\n" +
            "       TM_PERSONNEL.LASTNAME,\n" +
            "       TM_PERSONNEL_BUM.DEPT_NUM,\n" +
            "       TM_PERSONNEL_BUM.SUPERVISOR,\n" +
            "       TM_PERSONNEL_BUM.JOB_CODE,\n" +
            "       TM_PERSONNEL.PISN,\n" +
            "       TM_PERSONNEL.FIRST_INITIAL,\n" +
            "       TM_PERSONNEL.PHONE,\n" +
            "	    TM_PERSONNEL.INSP_STAMP_ID,\n" +
            "       TM_PERSONNEL_BUM.WORK_SHIFT,\n" +
            "       TM_PERSONNEL_BUM.INSTRUCTOR,\n" +
            "       TM_PERSONNEL_BUM.INSTRUCTOR_TYPE,\n" +
            "       TM_PERSONNEL_BUM.SUPPLIER, \n" +
            "       TM_PERSONNEL_BUM.BUSINESS_UNIT, \n" +
            "       TM_PERSONNEL.EMAIL, \n" +
            "       TM_PERSONNEL.TM_PERSONNEL_PK, \n" +
            "       TM_PERSONNEL_BUM.TM_PERSONNEL_BUM_PK, \n" +
                "   AC_IDS.LOGINID_ALIAS, \n" +
            "       TM_PERSONNEL_BUM.ALLOW_BU_ACCESS \n" +
            "  FROM TM_PERSONNEL LEFT JOIN TM_PERSONNEL_BUM ON TM_PERSONNEL.PISN = TM_PERSONNEL_BUM.PISN \n" +
                "LEFT JOIN AC_IDS on  TM_PERSONNEL.LOGINID = AC_IDS.LOGINID ");
                       
        
        sb.append(" WHERE TM_PERSONNEL_BUM.BUSINESS_UNIT IN (:businessUnitList) ");
        if(!isNullorEmpty(rStatus)){
            if(!("DO_NOT_CARE".equals(rStatus))){
                sb.append(" AND TM_PERSONNEL.R_STATUS = :rStatus \n" );
            }
        }
        else{
            sb.append(" AND TM_PERSONNEL.R_STATUS = 'A' \n" );
        }
        
        if(!isNullorEmpty(personnelId)){
            if(personnelId.contains("%") || personnelId.contains("_")){
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID like :personnelId \n" );
            }
            else{
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID = :personnelId \n" );
            }
        }
        
        if(!isNullorEmpty(loginId)){
            if(loginId.contains("%") || loginId.contains("_")){
                sb.append("    AND TM_PERSONNEL.LOGINID like :loginId \n" );
            }
            else{
                sb.append("    AND TM_PERSONNEL.LOGINID = :loginId \n" );
            }
        }
        else{
            if("LOGINID".equals(ignoreFld)){
                sb.append("    AND TM_PERSONNEL.LOGINID IS NULL \n" );
            }
        }
        
        if(!isNullorEmpty(firstname)){
             if(firstname.contains("%") || firstname.contains("_")){
                sb.append(" AND TM_PERSONNEL.FIRSTNAME like :firstname \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.FIRSTNAME = :firstname \n" );
            }
        }
        
        if(!isNullorEmpty(lastname)){
             if(lastname.contains("%") || lastname.contains("_")){
                sb.append(" AND TM_PERSONNEL.LASTNAME like :lastname \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.LASTNAME = :lastname \n" );
            }
        }
        
        if(!isNullorEmpty(deptNum)){
             if(deptNum.contains("%") || deptNum.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.DEPT_NUM like :deptNum \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.DEPT_NUM = :deptNum \n" );
            }
        }
        
        if(!isNullorEmpty(instructorType)){
            sb.append(" AND TM_PERSONNEL_BUM.INSTRUCTOR_TYPE = :instructorType \n" );
        }

        if(!isNullorEmpty(instructor)){
            sb.append(" AND TM_PERSONNEL_BUM.INSTRUCTOR = :instructor \n" );
        }

        if(!isNullorEmpty(supervisor)){
             if(supervisor.contains("%") || supervisor.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR like :supervisor \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR = :supervisor \n" );
            }
        }
        
        if(!isNullorEmpty(supplier)){
             if(supplier.contains("%") || supplier.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.SUPPLIER like :supplier \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.SUPPLIER = :supplier \n" );
            }
        }
        
        if(!isNullorEmpty(jobCode)){
             if(jobCode.contains("%") || jobCode.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.JOB_CODE like :jobCode \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.JOB_CODE = :jobCode \n" );
            }
        }
        sb.append(" ORDER BY TM_PERSONNEL.PERSONNEL_ID ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameterList( "businessUnitList", businessUnitList);
        if(!isNullorEmpty(rStatus) && !("DO_NOT_CARE".equals(rStatus))){
            query.setParameter( "rStatus", rStatus );
        }
        if(!isNullorEmpty(loginId)){
            query.setParameter( "loginId", loginId );
        }
        if(!isNullorEmpty(personnelId)){
            query.setParameter( "personnelId", personnelId );
        }
        if(!isNullorEmpty(firstname)){
            query.setParameter( "firstname", firstname );
        }
        if(!isNullorEmpty(lastname)){
            query.setParameter( "lastname", lastname );
        }
        if(!isNullorEmpty(deptNum)){
            query.setParameter( "deptNum", deptNum );
        }
        if(!isNullorEmpty(supervisor)){
            query.setParameter( "supervisor", supervisor );
        }
        if(!isNullorEmpty(jobCode)){
            query.setParameter( "jobCode", jobCode );
        }
        if(!isNullorEmpty(supplier)){
            query.setParameter( "supplier", supplier );
        }
        if(!isNullorEmpty(instructorType)){
            query.setParameter( "instructorType", instructorType );
        }
        if(!isNullorEmpty(instructor)){
            query.setParameter( "instructor", instructor );
        }
        
        PersonnelIdFindFormResponseListDTO responseList = new PersonnelIdFindFormResponseListDTO();
        List<PersonnelIdResponseDTO> resultList = new ArrayList<>();
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            PersonnelIdResponseDTO record = new PersonnelIdResponseDTO(element);
            resultList.add(record);
        }

        responseList.setPersonnelIdList(resultList);
        return responseList;        
    }
    
    public TmPersonnel getTmPersonnelRecordByPk(long tmPersonnelPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "tmPersonnelPk", tmPersonnelPk));  
        TmPersonnel tmPersonnel = querySingle(session, TmPersonnel.class, conditions);
        session.detach(tmPersonnel);
        return tmPersonnel;
    }



    public boolean validPersonnelID(String personnelId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmPersonnel> criteria = builder.createQuery(TmPersonnel.class);
        Root<TmPersonnel> root = criteria.from(TmPersonnel.class);
        List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("personnelId"), personnelId));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmPersonnel> personnel = session.createQuery(criteria).getResultList();
        return personnel.size() > 0;
    }
    
    public TmPersonnel getTmPersonnelToCheckValidation(String personnelId, String loginid) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmPersonnel> criteria = builder.createQuery(TmPersonnel.class);
        Root<TmPersonnel> root = criteria.from(TmPersonnel.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        if(personnelId != null) {
            predicates.add(builder.equal(root.get("personnelId"), personnelId));
        } else {
            predicates.add(builder.isNull(root.get("personnelId")));
        }
        
        if(loginid != null) {
            predicates.add(builder.equal(root.get("loginid"), loginid));
        } else {
            predicates.add(builder.isNull(root.get("loginid")));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        TmPersonnel personnel = session.createQuery(criteria).uniqueResult();
        return personnel;
    }
    
    public List<TmPersonnel> checkIfRecordsWithLoginidExist(String loginid) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmPersonnel> criteria = builder.createQuery(TmPersonnel.class);
        Root<TmPersonnel> root = criteria.from(TmPersonnel.class);
        List<Predicate> predicates = new ArrayList<>(1);
        
        predicates.add(builder.equal(root.get("loginid"), loginid));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmPersonnel>  personnelList = session.createQuery(criteria).list();
        return personnelList;
    }

    public List<TmPersonnelAudit> checkIfRecordsWithLoginidExistInAudit(String loginid, Session session) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<TmPersonnelAudit> criteria = builder.createQuery(TmPersonnelAudit.class);
        Root<TmPersonnelAudit> root = criteria.from(TmPersonnelAudit.class);
        List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("loginid"), loginid));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<TmPersonnelAudit>  personnelList = session.createQuery(criteria).list();
        return personnelList;
    }
    
    public TmPersonnelBum getTmPersonnelBumRecordByPk(long tmPersonnelBumPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "tmPersonnelBumPk", tmPersonnelBumPk));  
        TmPersonnelBum tmPersonnelBum = querySingle(session, TmPersonnelBum.class, conditions);
        session.detach(tmPersonnelBum);
        return tmPersonnelBum;
    }
    
    public void saveOrUpdateObject(Object object){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try{
           tx = session.beginTransaction();
           tx.setTimeout(1000);
           session.saveOrUpdate(object);

           tx.commit();
           session.close();
        }catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveOrUpdateObject(Object object, Session session) {
        session.saveOrUpdate(object);
    }
    
    public Long getMaxPisn() {
        Long pisn = 0L;

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT MAX(PISN) FROM TM_PERSONNEL ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        BigDecimal bigDecimal = (BigDecimal) query.uniqueResult();
        if (bigDecimal != null) {
            pisn = bigDecimal.longValue();
        }

        return pisn;
    }
    
    public ExpiredSkillPersonnelIdResponseDTO getPersonnelIdsWithExpiredSkill (String businessUnit, String skillLevel, int lookAheadDays) throws SQLException {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT TM_PERSONNEL.PERSONNEL_ID ,\n" +
                "       TM_PERSONNEL.LOGINID,\n" +
                "       TM_PERSONNEL.FIRSTNAME,\n" +
                "       TM_PERSONNEL.LASTNAME,\n" +
                "       TM_PERSONNEL_BUM.DEPT_NUM,\n" +
                "       TM_PERSONNEL_BUM.SUPERVISOR,\n" +
                "       TM_PERSONNEL_BUM.JOB_CODE,\n" +
                "       TM_PERSONNEL.PISN,\n" +
                "       G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED,\n" +
                "       G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES,\n" +
                "       G_SKILLS_TO_EMP.DATE_EXTENDED,\n" +
                "       G_SKILLS_TO_EMP.REASON_MODIFIED,\n" +
                "       TM_PERSONNEL_BUM.BUSINESS_UNIT \n" +
                        "    FROM TM_PERSONNEL\n" +
                        "          Left Join TM_PERSONNEL_BUM \n" +
                        "            ON TM_PERSONNEL.PISN =  TM_PERSONNEL_BUM.PISN\n");
            sb.append( "          Left Join G_SKILLS_TO_EMP \n" +
                        "            ON TM_PERSONNEL_BUM.PISN = G_SKILLS_TO_EMP.PISN AND TM_PERSONNEL_BUM.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT AND G_SKILLS_TO_EMP.R_STATUS = 'A'\n");
         

        sb.append("  WHERE TM_PERSONNEL.PERSONNEL_ID IS NOT NULL "
                + " AND TM_PERSONNEL.R_STATUS = 'A' \n" );
        sb.append(" AND TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND G_SKILLS_TO_EMP.SKILL_LEVEL = :skillLevel \n" +
                    "       AND (   (G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED IS NULL)\n" +
                    "            OR (       (G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES IS NOT NULL)\n" +
                    "                   AND (G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES < :currentDate)\n" +
                    "                OR (G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES < :futureDate))) \n");
        
       
        sb.append("ORDER BY TM_PERSONNEL.PERSONNEL_ID ASC \n");

        Date currentDate = dateUtils.getCurrentUTCDate();
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter( "businessUnit", businessUnit);
        query.setParameter( "skillLevel", skillLevel );
        query.setParameter( "currentDate", currentDate );
        query.setParameter( "futureDate", dateUtils.addDay(currentDate, lookAheadDays) );

           
        ExpiredSkillPersonnelIdResponseDTO responseList = new ExpiredSkillPersonnelIdResponseDTO();
        List<ExpiredSkillPersonnelIdInfoRespObj> resultList = new ArrayList<>();
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            ExpiredSkillPersonnelIdInfoRespObj record = new ExpiredSkillPersonnelIdInfoRespObj(element);
            resultList.add(record);
        }
        if (resultList.isEmpty()) {
            responseList.setMessage("NO_RECORDS_FOUND_TRY_BROADENING_YOUR_SEARCH_BEFORE_CONTINUING");
        }
        responseList.setExpiredPersonnelIdList(resultList);
        return responseList;
    }

    public TmPersonnel getTmPersonnelByPersonnelId(String personnelId, String loginid) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(BaseDAO.ConditionType.EQ, "personnelId", personnelId));
        List<TmPersonnel> tmPersonnelList = queryList(TmPersonnel.class, conditions);
        if(isNull(tmPersonnelList) || tmPersonnelList.size() == 0) {
            return null;
        }
        return tmPersonnelList.get(0);
    }
}
