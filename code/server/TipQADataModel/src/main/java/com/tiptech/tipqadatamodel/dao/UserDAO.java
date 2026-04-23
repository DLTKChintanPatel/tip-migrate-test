// LINT_TAG A6359DABEB8B7006F9BAC935B1C2F2923AC232465B2DA43C8ACA2FA7A2B2904B
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.AcIdsAudit;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;
import com.tiptech.tipqadatamodel.dto.AcIdsPwAndSaltDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdRequestDTO;
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.enums.LoginIdFindFromColumns;
import org.apache.commons.codec.binary.Base64;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.CriteriaUpdate;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;
import static java.util.Objects.isNull;


@Repository(value = "UserDAO")
@Transactional
public class UserDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(UserDAO.class);
    
    @Autowired
    DateUtils dateUtils;

    @Autowired
    PaginationUtilDAO paginationUtilDAO;
    
    public AcIds getAcIds(String loginId) {
        Session session = sessionFactory.getCurrentSession();
        return getAcIds(session, loginId);
    }
    
    public AcIds getAcIds(Session session, String loginId) {
        //CriteriaBuilder builder = entityManager.getCriteriaBuilder();
        //CriteriaQuery<AcIds> criteria = builder.createQuery( AcIds.class );
        //Root<AcIds> root = criteria.from( AcIds.class );
        //criteria.select( root );
        //criteria.where( builder.equal( root.get( AcIds_.loginid ), loginId ) );
        //List<AcIds> AcIdsList = entityManager.createQuery( criteria ).getResultList();


        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        AcIds acIds = querySingle(session, AcIds.class, conditions);
        return acIds;
    }
            
    public List<GSkillsToEmp> getGSkillsToEmpList(String loginId, String businessUnit) {
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        Date today = DateUtils.truncate(currentDbDate);

        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT G_SKILLS_TO_EMP.* \n");
        sql.append("FROM G_SKILLS_TO_EMP \n");
        sql.append("WHERE ((LOGINID = :loginId) \n");
        sql.append(" OR (PISN = (SELECT TM_PERSONNEL.PISN FROM TM_PERSONNEL WHERE TM_PERSONNEL.LOGINID = :loginId AND TM_PERSONNEL.R_STATUS = 'A'))) \n");
        sql.append(" AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (R_STATUS = 'A') \n");
        sql.append(" AND (DATE_SKILL_OBTAINED IS NOT NULL) \n");
        sql.append(" AND ((DATE_SKILL_EXPIRES IS NULL) \n");
        sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= :today)) \n");
        sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= :today))) \n");
        
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GSkillsToEmp.class);
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginId);
        query.setParameter("today", today);
        //Execute query and get response:
        List<GSkillsToEmp> response = query.list();
        return response;
    }
    
    public List<String> getSkillsForModule(String loginid, String businessUnit, String module) {
        if ( businessUnit == null || loginid == null || module == null ) {
            return null;//Malformed input.
        }
        Date currentDbDate = dateUtils.getCurrentUTCDate();
        
        Date today = DateUtils.truncate(currentDbDate);
        
        //Build the query string:
        String colName;
        switch( module.toUpperCase() ) {
            case "SI":
                colName = "APPLIES_TO_RI";
                break;
            default:
                colName = "APPLIES_TO_" + module.toUpperCase();
        }
        
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT GS.SKILL_LEVEL \n");
        sql.append("FROM G_SKILLS_TO_EMP GS \n");
        sql.append("INNER JOIN G_INSP_SKILL_LEVEL ISL ON ISL.SKILL_LEVEL = GS.SKILL_LEVEL ");
        sql.append("AND ISL.BUSINESS_UNIT = GS.BUSINESS_UNIT \n");
        sql.append("WHERE (LOGINID = :loginId) \n");
        sql.append(" AND (GS.BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND (GS.R_STATUS = 'A') \n");
        sql.append(" AND (ISL.");
        sql.append(colName);
        sql.append(" = 'T')");
        sql.append(" AND (DATE_SKILL_OBTAINED IS NOT NULL) \n");
        sql.append(" AND ((DATE_SKILL_EXPIRES IS NULL) \n");
        sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_SKILL_EXPIRES >= :today)) \n");
        sql.append("       OR ((DATE_SKILL_EXPIRES IS NOT NULL) AND (DATE_EXTENDED IS NOT NULL) AND (DATE_EXTENDED >= :today))) \n");
        
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery<String> query = session.createNativeQuery(sql.toString());
        
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("loginId", loginid);
        query.setParameter("today", today);
        //Execute query and get response:
        List<String> response = query.list();
        
        return response;      
    }

    public Boolean UpdatePassword(String loginid, String password, String passwordSalt, String whoModified, String chgPwNextLogin) throws SQLException {
        Date chgDate = dateUtils.getCurrentUTCDate();
        boolean result = false;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        AcIds acIds = querySingle(AcIds.class, conditions);
        acIds.setPasswd(password);
        acIds.setPasswordSalt(passwordSalt);
        acIds.setPasswordChgDate(chgDate);
        acIds.setChgPwNextLogin("F");
        acIds.setPasswordChged( "T" );
        if(!StringHelper.isNullorEmpty(chgPwNextLogin)) {
            acIds.setChgPwNextLogin(chgPwNextLogin);
        }
        acIds.setWhoModified(whoModified);
        acIds.setDateModified(chgDate);
        acIds.setRevision(acIds.getRevision() + 1);
        try {
            session.update(acIds);
            // Insert Audit trail record
            AcIdsAudit acIdsAudit = new AcIdsAudit();
            PropertyHelper.copyProperties(acIds, acIdsAudit, PropertyHelper.getNullPropertyNames(acIds));
            acIdsAudit.setPinChged("F");
            session.save(acIdsAudit);
            result = true;
        } finally {

        }
        return result;
    }
    public Boolean UpdatePin(String loginid, String pin, String pinSalt, String whoModified, String chgPinNextLogin) throws SQLException {
        Date chgDate = dateUtils.getCurrentUTCDate();
        boolean result = false;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        AcIds acIds = querySingle(AcIds.class, conditions);
        acIds.setPin(pin);
        acIds.setPinSalt(pinSalt);
        acIds.setPinChgDate(chgDate);
        acIds.setChgPinNextLogin("F");
        if (!StringHelper.isNullorEmpty(chgPinNextLogin)) {
            acIds.setChgPinNextLogin(chgPinNextLogin);
        }
        acIds.setWhoModified(whoModified);
        acIds.setDateModified(chgDate);
        acIds.setRevision(acIds.getRevision() + 1);
        try {
            session.update(acIds);
            AcIdsAudit acIdsAudit = new AcIdsAudit();
            PropertyHelper.copyProperties(acIds, acIdsAudit, PropertyHelper.getNullPropertyNames(acIds));
            acIdsAudit.setPinChged("T");
            session.save(acIdsAudit);
            result = true;
        } finally {

        }
        return result;
    }

    //BADRI - Hibernate update all records in the table

    public String getPasswordSalt() {
        SecureRandom random = new SecureRandom();
        byte[] salt = new byte[32];
        random.nextBytes(salt);
        return Base64.encodeBase64URLSafeString(salt);
    }
    
    public List<AcIdsPwAndSaltDTO> getOldPasswords(String loginId, int maxNumPasswords){
        
        List<AcIdsPwAndSaltDTO> response = new ArrayList<>();
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PASSWD, PASSWD_SALT FROM AC_IDS_AUDIT WHERE LOGINID = :loginId AND PASSWORD_CHGED='T' ORDER BY REVISION DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setMaxResults(maxNumPasswords);
        
        List<Object[]> qlist = query.list();
        for ( Object[] item : qlist ) {
            AcIdsPwAndSaltDTO dto = new AcIdsPwAndSaltDTO();
            
            dto.setPasswd( (String) item[0] );
            dto.setPasswdSalt( (String) item[1] );
            
            response.add( dto );
        }
        
        return response;
     }
        
    public List<AcIdsPwAndSaltDTO> getOldPins(String loginId, int maxNumPins) {
        List<AcIdsPwAndSaltDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT PIN, PIN_SALT FROM AC_IDS_AUDIT WHERE LOGINID = :loginId AND PIN_CHGED='T' ORDER BY REVISION DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setMaxResults(maxNumPins);
        List<Object[]> qlist = query.list();
        for (Object[] item : qlist) {
            AcIdsPwAndSaltDTO dto = new AcIdsPwAndSaltDTO();
            dto.setPasswd((String) item[0]);
            dto.setPasswdSalt((String) item[1]);
            response.add(dto);
        }
        return response;
    }

    public String getDeptForUser(String businessUnit, String loginId){
        if (businessUnit == null || loginId == null){
            return null;//Malformed input.
        }
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AC_IDS_BUM.DEPT_NUM \n");
        sql.append("FROM AC_IDS, AC_IDS_BUM \n");
        sql.append("WHERE AC_IDS.LOGINID = :loginId \n");
        sql.append("AND AC_IDS.LOGINID = AC_IDS_BUM.LOGINID \n");
        sql.append("AND AC_IDS_BUM.BUSINESS_UNIT = :businessUnit \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        //Execute query and return result:
        String response = (String)query.uniqueResult();
        return response;
    }
    
    public String getPersonnelId(String loginId){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        TmPersonnel personnel = querySingle(TmPersonnel.class, conditions);
        if(personnel == null){
            return "";
        }
        else{
            return personnel.getPersonnelId();
        }
    }


    public boolean setDefaultBU(String loginId, String defaultBU) {
        
         StringBuilder sql = new StringBuilder(2048);
         sql.append("UPDATE AC_IDS SET DFLT_BUSINESS_UNIT = :defaultBU WHERE LOGINID = :loginId");
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
         query.setParameter("loginId", loginId);
         query.setParameter("defaultBU", defaultBU);
         int result = query.executeUpdate();
         
        return result > 0;
         
    }
    
    public List<GUserSettings> getAllSQMDashboardQueries () {
        String MODULE = "WEB";
        String SETTING_TYPE = "7";
        String GENERIC_NAME = "sqmdashboard";
        String SPECIFIC_NAME = "SAVED_QUERIES";

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));

        List l = queryList(GUserSettings.class, conditions);
        List<GUserSettings> gUserSettings = (List<GUserSettings>)l;
        
        return gUserSettings;
    }
    
    public List<GUserSettings> getSQMDashboardPrefs (String userType) {
        String MODULE = "WEB";
        String SETTING_TYPE = "7";
        String GENERIC_NAME = "sqmdashboardsettings";
        String SPECIFIC_NAME = "USER_PREFERENCES";
        String SDATA = "DashboardPrefs";

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "SData", SDATA));


        
        if ("INTERNAL".equals(userType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "version", 1L));
        } else if ("SUPPLIER".equals(userType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "version", 2L));
        }
        List l = queryList(GUserSettings.class, conditions);
        List<GUserSettings> gUserSettings = (List<GUserSettings>)l;
        
        return gUserSettings;
    }

    public GUserSettings updateSQMDashboardPrefs(String userType, String prefDetails) {
        String MODULE = "WEB";
        String SETTING_TYPE = "7";
        String GENERIC_NAME = "sqmdashboardsettings";
        String SPECIFIC_NAME = "USER_PREFERENCES";
        String SDATA = "DashboardPrefs";
        Long VERSION = 1L;
        
        if ("SUPPLIER".equals(userType)) {
            VERSION = 2L;
        }
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "module", MODULE));
        conditions.add(new QueryCondition(ConditionType.EQ, "settingType", SETTING_TYPE));
        conditions.add(new QueryCondition(ConditionType.EQ, "genericName", GENERIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "specificName", SPECIFIC_NAME));
        conditions.add(new QueryCondition(ConditionType.EQ, "SData", SDATA));
        conditions.add(new QueryCondition(ConditionType.EQ, "version", VERSION));

        GUserSettings gUserSettings = querySingle(GUserSettings.class, conditions);
        
        if (gUserSettings != null) {
            StringBuilder sql = new StringBuilder(2048);
            sql.append("UPDATE G_USER_SETTINGS ");
            sql.append("SET L_DATA = :ldata ");
            sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
            
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
            query.setParameter("ldata", prefDetails);
            query.executeUpdate();
        }
        return gUserSettings;
    }
    
    public  List<AcIdSecgrpRel> getSecurityGrp (String loginid, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginid));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List securityGrp = queryList(AcIdSecgrpRel.class, conditions);
        List<AcIdSecgrpRel> getSecurityGrps = (List<AcIdSecgrpRel>)securityGrp;

        return getSecurityGrps;
    }
    
    public  List<GSecToApprGrp> getApprovalGrp (List<String> securityGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List approvalGrp = queryList(GSecToApprGrp.class, conditions);
        List<GSecToApprGrp> getSecurityGrps = (List<GSecToApprGrp>)approvalGrp;

        return getSecurityGrps;
    }

    public List<UserSkillLevelAccessInfo> getRequiredSkillLevelList(String operationCode, List<String> businessUnits, String loginId, Long planNumber, Long planRevision) throws SQLException {
        if (planNumber == null) {
            planNumber = 0L;
        }
        if (planRevision == null) {
            planRevision = 0L;
        }
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT G_OPERATION_TO_SKILL.SKILL_LEVEL,\n" +
                        "  G_INSP_SKILL_LEVEL.SKILL_DESC,\n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED,\n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES,\n" +
                        "  G_SKILLS_TO_EMP.DATE_EXTENDED,\n" +
                        "  G_INSP_SKILL_LEVEL.ALLOW_SUPERVISOR_OVERRIDE\n" +
            "FROM G_OPERATION_TO_SKILL\n" +
            "LEFT JOIN G_SKILLS_TO_EMP\n" +
            "ON G_OPERATION_TO_SKILL.SKILL_LEVEL    = G_SKILLS_TO_EMP.SKILL_LEVEL\n" +
            "AND G_OPERATION_TO_SKILL.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT\n" +
            "AND G_SKILLS_TO_EMP.R_STATUS  = 'A' "+
            "AND (G_SKILLS_TO_EMP.LOGINID            = :loginId \n" +
                //TCS-2095 - When a personnel is made and relations are made we save via pisn only. after a login id is added to a personnel the previous rows are not updated
            " OR (PISN = (SELECT TM_PERSONNEL.PISN FROM TM_PERSONNEL WHERE TM_PERSONNEL.LOGINID = :loginId))) \n" +
            "LEFT JOIN G_INSP_SKILL_LEVEL\n" +
            "ON G_OPERATION_TO_SKILL.SKILL_LEVEL      = G_INSP_SKILL_LEVEL.SKILL_LEVEL\n" +
            "AND G_OPERATION_TO_SKILL.BUSINESS_UNIT   = G_INSP_SKILL_LEVEL.BUSINESS_UNIT\n" +
            "WHERE G_OPERATION_TO_SKILL.BUSINESS_UNIT IN (:businessUnits) \n" +
            "AND G_OPERATION_TO_SKILL.OPERATION_CODE  = :operationCode ");
        
        sql.append(" AND G_OPERATION_TO_SKILL.PLAN_NUMBER = :planNumber ");
        sql.append(" AND G_OPERATION_TO_SKILL.PLAN_REVISION = :planRevision ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("operationCode", operationCode);
        query.setParameter("loginId", loginId);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);

        List<Object[]> queryResult = query.list(); 
        Date today =  dateUtils.getCurrentUTCDate();
        List<UserSkillLevelAccessInfo> response = new ArrayList<>();
        for(Object[] element : queryResult){
            UserSkillLevelAccessInfo record = new UserSkillLevelAccessInfo(element, today);
            response.add(record);
        }
        return response;
    }
    
    public FindFormLoginIdDTO getLoginIdDetails(String loginId, List<String> businessUnitList, boolean activeBySiteCode){
        List<FindFormLoginIdDTO> response = null;
        FindFormLoginIdRequestDTO req = new FindFormLoginIdRequestDTO();
        req.setLoginId(loginId);
        response = getLoginIdList(req, businessUnitList, activeBySiteCode);
        FindFormLoginIdDTO login = null;
        if(!(response == null || response.isEmpty())){
            login = response.get(0);
        }
        return login;
    }
    
    public List<FindFormLoginIdDTO> getLoginIdDetailList(List<String> loginids) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginids));
        List<AcIds> qures = queryList(AcIds.class, conditions);
        List<FindFormLoginIdDTO> response = new ArrayList<>();
        qures.forEach(item -> {
            FindFormLoginIdDTO loginid = new FindFormLoginIdDTO();
            loginid.setLoginId(item.getLoginid());
            loginid.setFirstName(item.getFirstname());
            loginid.setLastName(item.getLastname());
            loginid.setEmail(item.getEmail());
            response.add(loginid);
        });
        return response;
    }

    public CteQueryResponseDTO getLoginIdQueryCTE(String cteName, FindFormLoginIdRequestDTO req,
                                                  boolean activeBySiteCode, String lockString, String filterString) {
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");
        sql.append("SELECT DISTINCT " +
                " AC.loginid,"+
                " AC.firstname,"+
                " AC.lastname,"+
                " AB.DEPT_NUM,"+
                " AC.INSP_STAMP_ID,"+
                " AC.phone,"+
                " AC.PHONE_EXTENSION,"+
                " AC.email,"+
                " AC.PART_BUYER,"+
                " AC.PART_PLANNER,"+
                " AB.BUSINESS_UNIT, "+
                " AB.WORK_SHIFT, " +
                " AB.PERSONNEL_TITLE, " +
                " DEPT.DEPT_NAME, " +
                " AC.RECEIVE_RI_EMAIL" +
                " FROM AC_IDS AC \n" + lockString +
                " LEFT JOIN AC_IDS_BUM AB " + lockString + " ON (AB.LOGINID = AC.LOGINID)\n" +
                " LEFT JOIN AC_ID_COUNTRY_CODE_REL CC " + lockString + " ON (CC.LOGINID = AC.LOGINID)\n" +
                " LEFT JOIN G_DEPARTMENTS DEPT " + lockString + " ON (AB.DEPT_NUM  = DEPT.DEPT_NUMBER)\n" +
                " LEFT JOIN AC_ID_SECGRP_REL SG " + lockString + " ON (SG.BUSINESS_UNIT = AB.BUSINESS_UNIT) ");

        if(req.getIncludeInternalContact()) {
            sql.append(" LEFT JOIN G_VENDOR_SITES VS "+ lockString + " ON ((AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT1 OR AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT2)");
            sql.append(" AND AB.BUSINESS_UNIT = VS.BUSINESS_UNIT ) ");
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())
                || (!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0)) {
            sql.append(" LEFT JOIN AC_ID_SUPPLIER_REL SUP on (AC.LOGINID = SUP.LOGINID AND AB.BUSINESS_UNIT = SUP.BUSINESS_UNIT) ");
        }
        sql.append(
                " WHERE (AB.LOGINID = AC.LOGINID) "+
                        " AND (AC.LOGINID IS NOT NULL)"+
                        " AND (AB.BUSINESS_UNIT in (:businessUnits))"+
                        " AND AC.R_STATUS = 'A'"+
                        " AND AB.ALLOW_BU_ACCESS = 'T'");

        if(req.getIncludeInternalContact()) {
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                sql.append(" AND ((SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) AND (VS.SITE_CODE = :siteCode and VS.V_NUMBER = :supplierNumber) ) ");
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber AND VS.V_NUMBER = :supplierNumber ) ");
            }
        } else if(!StringHelper.isNullorEmpty(req.getSupplier())) {
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                sql.append(" AND ( SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) ");
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber ) ");
            }
        } else if((!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0)) {
            sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "SUP", "SUPPLIER_NUMBER", "SITE_CODE", activeBySiteCode));
        }
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%") || req.getLoginId().contains("_")){
                sql.append(" AND AC.LOGINID LIKE :loginId");
            }else{
                sql.append(" AND AC.LOGINID = :loginId");
            }
        }

        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())){
            if(req.getDepartmentNumber().contains("%") || req.getDepartmentNumber().contains("_")){
                sql.append(" AND ab.DEPT_NUM LIKE :deptNum");
            }else{
                sql.append(" AND ab.DEPT_NUM = :deptNum");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getFirstName())){
            if(req.getFirstName().contains("%") || req.getFirstName().contains("_")){
                sql.append(" AND UPPER(ac.firstname) LIKE UPPER(:firstName)");
            }else{
                sql.append(" AND UPPER(ac.firstname) = UPPER(:firstName)");
            }

        }
        if(!StringHelper.isNullorEmpty(req.getLastName())){
            if(req.getLastName().contains("%") || req.getLastName().contains("_")){
                sql.append(" AND UPPER(ac.lastname) LIKE UPPER(:lastName)");
            }else{
                sql.append(" AND UPPER(ac.lastname) = UPPER(:lastName)");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getInspectionStamp())){
            if(req.getInspectionStamp().contains("%") || req.getInspectionStamp().contains("_")){
                sql.append(" AND AC.INSP_STAMP_ID LIKE :inspectionStamp");
            }else{
                sql.append(" AND AC.INSP_STAMP_ID = :inspectionStamp");
            }

        }
        if(!StringHelper.isNullorEmpty(req.getCountryCode())){
            if(req.getCountryCode().contains("%") || req.getCountryCode().contains("_")){
                sql.append(" AND AC.LOGINID = CC.LOGINID");
                sql.append(" AND CC.COUNTRY_CODE LIKE :countryCode");
            }else{
                sql.append(" AND AC.LOGINID = CC.LOGINID");
                sql.append(" AND CC.COUNTRY_CODE = :countryCode");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSupervisor())){
            if(req.getSupervisor().contains("%") || req.getSupervisor().contains("_")){
                sql.append(" AND AB.SUPERVISOR LIKE :supervisor");
            }else{
                sql.append(" AND AB.SUPERVISOR = :supervisor");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSecurityGroup())){
            if(req.getSecurityGroup().contains("%") || req.getSecurityGroup().contains("_")){
                sql.append(" AND AC.LOGINID = SG.LOGINID");
                sql.append(" AND SG.SECURITY_GROUP LIKE :securityGroup");
            }else{
                sql.append(" AND AC.LOGINID = SG.LOGINID");
                sql.append(" AND SG.SECURITY_GROUP = :securityGroup");
            }
        }
        if(!filterString.isEmpty()){
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(" )");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public List<FindFormLoginIdDTO> populateValue(List<Object[]> queryResult) {
        List<FindFormLoginIdDTO> result = new ArrayList<>();
        for(Object[] element : queryResult){
            FindFormLoginIdDTO temp = new FindFormLoginIdDTO();
            temp.setLoginId((String) element[0]);
            temp.setFirstName((String) element[1]);
            temp.setLastName((String) element[2]);
            temp.setDeptNum((String) element[3]);
            temp.setInspStamp((String) element[4]);
            temp.setPhone((String) element[5]);
            temp.setPhoneExtension((String) element[6]);
            temp.setEmail((String) element[7]);
            temp.setPartBuyer((String) element[8]);
            temp.setPartPlanner((String) element[9]);
            temp.setBusinessUnit((String) element[10]);
            temp.setWorkShift((String) element[11]);
            temp.setPersonnelTitle((String) element[12]);
            temp.setDepartmentName((String) element[13]);
            temp.setReceiveRiEmail((String) element[14]);
            // If there's a totalCount field at the end (for pagination)
            if (!isNull(element[15])) {
                if(element[15] instanceof Integer) {
                    temp.setTotalCount(Long.valueOf((Integer)element[15]));
                } else {
                    temp.setTotalCount(((BigDecimal)element[15]).longValue());
                }
            }
            result.add(temp);
        }
        return result;
    }

    public Map<Long, List<FindFormLoginIdDTO>> getLoginIdListWithPagination(FindFormLoginIdRequestDTO req,
                                                                            List<String> businessUnitList, boolean activeBySiteCode,
                                                                            Map<String, String>loadOptions, Boolean exportingData) {
        List<FindFormLoginIdDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        Long skipRows = 0L;
        Long takeRows =  0L;
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }
        Long totalCount = 0L;
        String filterString = "";
        Map<String, Object> filterParams = new HashMap<>();
        String lockString = "";
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        if (loadOptions.containsKey("sort")) {
            sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
        }
        if (loadOptions.containsKey("filter")) {
            String filterOptions = loadOptions.get("filter");
            Map<String, Map<String,String>> result = LoginIdFindFromColumns.toMap();
            ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(filterOptions, result);
            filterString = filterCriteria.getFilterString();
            filterParams = filterCriteria.getParameters();
        }

        if  (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
        }
        CteQueryResponseDTO loginIdQueryCTE = getLoginIdQueryCTE("FinalResult", req, activeBySiteCode, lockString, filterString);
        sql.append("With  " + NEW_LINE_SEPARATOR);
        sql.append(loginIdQueryCTE.getQueryString() + NEW_LINE_SEPARATOR);
        final String queryAlias = "FR";
        sql.append(paginationUtilDAO.getPaginatedResultsQueryString(loginIdQueryCTE.getCteName(), queryAlias));

        if(isListNullOrEmpty(sortOptions)) {
            sql.append(" ORDER BY LOGINID ASC \n");
        } else {
            for (int i = 0; i< sortOptions.size(); i++) {
                String sortSelector = sortOptions.get(i).getLeft();
                String sortOrder = sortOptions.get(i).getRight();
                Map<String, String> columnInfo = LoginIdFindFromColumns.getMappedColumn(sortSelector);
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, queryAlias, i == 0));
                sql.append("\n");
            }
        }
        if(exportingData != null && !exportingData) {
            paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnits", businessUnitList);

        if(!StringHelper.isNullorEmpty(req.getSupplier()) || req.getIncludeInternalContact()) {
            query.setParameter("supplierNumber", req.getSupplier());
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                query.setParameter("siteCode", req.getSiteCode());
            }
        }

        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            query.setParameter("loginId", req.getLoginId());
        }
        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())){
            query.setParameter("deptNum", req.getDepartmentNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getFirstName())){
            query.setParameter("firstName", req.getFirstName());
        }
        if(!StringHelper.isNullorEmpty(req.getLastName())){
            query.setParameter("lastName", req.getLastName());
        }
        if(!StringHelper.isNullorEmpty(req.getInspectionStamp())){
            query.setParameter("inspectionStamp", req.getInspectionStamp());
        }
        if(!StringHelper.isNullorEmpty(req.getCountryCode())){
            query.setParameter("countryCode", req.getCountryCode());
        }
        if(!StringHelper.isNullorEmpty(req.getSupervisor())){
            query.setParameter("supervisor", req.getSupervisor());
        }
        if(!StringHelper.isNullorEmpty(req.getSecurityGroup())){
            query.setParameter("securityGroup", req.getSecurityGroup());
        }
        if(exportingData != null && !exportingData) {
            query.setParameter("skipRows", skipRows);
            if(takeRows != null && takeRows > 0) {
                query.setParameter("takeRows", takeRows);
            }
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        List<Object[]> resultList = query.list();
        List<FindFormLoginIdDTO> logInIdList = populateValue(resultList);
        Map<Long, List<FindFormLoginIdDTO>> resultMap= new HashMap<>();
        totalCount = resultList.size() > 0 ? logInIdList.get(0).getTotalCount() : 0;
        resultMap.put(totalCount, logInIdList);
        return resultMap;
    }
    
    public List<FindFormLoginIdDTO> getLoginIdList(FindFormLoginIdRequestDTO req, List<String> businessUnitList, boolean activeBySiteCode){
        List<FindFormLoginIdDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                   " AC.loginid,"+
                   " AC.firstname,"+
                   " AC.lastname,"+
                   " AB.DEPT_NUM,"+
                   " AC.INSP_STAMP_ID,"+
                   " AC.phone,"+
                   " AC.PHONE_EXTENSION,"+
                   " AC.email,"+
                   " AC.PART_BUYER,"+
                   " AC.PART_PLANNER,"+
                   " AB.BUSINESS_UNIT, "+
                   " AB.WORK_SHIFT, " +
                   " AB.PERSONNEL_TITLE, " +
                   " DEPT.DEPT_NAME, " +
                   " AC.RECEIVE_RI_EMAIL" +
                   " FROM AC_IDS AC LEFT JOIN AC_IDS_BUM AB ON (AB.LOGINID = AC.LOGINID)\n" +
                   " LEFT JOIN AC_ID_COUNTRY_CODE_REL CC ON (CC.LOGINID = AC.LOGINID)\n" +
                   " LEFT JOIN G_DEPARTMENTS DEPT ON (AB.DEPT_NUM  = DEPT.DEPT_NUMBER)\n" +
                   " LEFT JOIN AC_ID_SECGRP_REL SG ON (SG.BUSINESS_UNIT = AB.BUSINESS_UNIT) ");

        if(req.getIncludeInternalContact()) {
            sql.append(" LEFT JOIN G_VENDOR_SITES VS ON ((AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT1 OR AC.LOGINID = VS.DEFAULT_INTERNAL_CONTACT2)");
            sql.append(" AND AB.BUSINESS_UNIT = VS.BUSINESS_UNIT ) ");
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())
                || (!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0)) {
            sql.append(" LEFT JOIN AC_ID_SUPPLIER_REL SUP on (AC.LOGINID = SUP.LOGINID AND AB.BUSINESS_UNIT = SUP.BUSINESS_UNIT) ");
        }
        sql.append(
                   " WHERE (AB.LOGINID = AC.LOGINID) "+
                   " AND (AC.LOGINID IS NOT NULL)"+
                   " AND (AB.BUSINESS_UNIT in (:businessUnits))"+
                   " AND AC.R_STATUS = 'A'"+
                   " AND AB.ALLOW_BU_ACCESS = 'T'");

        if(req.getIncludeInternalContact()) {
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                sql.append(" AND ((SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) AND (VS.SITE_CODE = :siteCode and VS.V_NUMBER = :supplierNumber) ) ");
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber AND VS.V_NUMBER = :supplierNumber ) ");
            }
        } else if(!StringHelper.isNullorEmpty(req.getSupplier())) {
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                sql.append(" AND ( SUP.SITE_CODE = :siteCode and SUP.SUPPLIER_NUMBER = :supplierNumber) ");
            } else {
                sql.append(" AND ( SUP.SUPPLIER_NUMBER = :supplierNumber ) ");
            }
        } else if((!isNull(req.getSupplierSiteCodeMap()) && req.getSupplierSiteCodeMap().keySet().size() > 0)) {
            sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "SUP", "SUPPLIER_NUMBER", "SITE_CODE", activeBySiteCode));
        }
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%") || req.getLoginId().contains("_")){
                sql.append(" AND AC.LOGINID LIKE :loginId");
              }else{
                sql.append(" AND AC.LOGINID = :loginId");
            } 
        }

        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())){
           if(req.getDepartmentNumber().contains("%") || req.getDepartmentNumber().contains("_")){
               sql.append(" AND ab.DEPT_NUM LIKE :deptNum");
           }else{
               sql.append(" AND ab.DEPT_NUM = :deptNum");
           }
        }
        if(!StringHelper.isNullorEmpty(req.getFirstName())){
           if(req.getFirstName().contains("%") || req.getFirstName().contains("_")){
             sql.append(" AND UPPER(ac.firstname) LIKE UPPER(:firstName)");
           }else{
             sql.append(" AND UPPER(ac.firstname) = UPPER(:firstName)");
           }
            
        }
        if(!StringHelper.isNullorEmpty(req.getLastName())){
            if(req.getLastName().contains("%") || req.getLastName().contains("_")){
                sql.append(" AND UPPER(ac.lastname) LIKE UPPER(:lastName)");
            }else{
                sql.append(" AND UPPER(ac.lastname) = UPPER(:lastName)");
            } 
        }
        if(!StringHelper.isNullorEmpty(req.getInspectionStamp())){
           if(req.getInspectionStamp().contains("%") || req.getInspectionStamp().contains("_")){
               sql.append(" AND AC.INSP_STAMP_ID LIKE :inspectionStamp");
           }else{
               sql.append(" AND AC.INSP_STAMP_ID = :inspectionStamp");
           }
            
        }
        if(!StringHelper.isNullorEmpty(req.getCountryCode())){
           if(req.getCountryCode().contains("%") || req.getCountryCode().contains("_")){
               sql.append(" AND AC.LOGINID = CC.LOGINID"); 
               sql.append(" AND CC.COUNTRY_CODE LIKE :countryCode");
           }else{
               sql.append(" AND AC.LOGINID = CC.LOGINID"); 
               sql.append(" AND CC.COUNTRY_CODE = :countryCode");
           }       
        }
        if(!StringHelper.isNullorEmpty(req.getSupervisor())){
           if(req.getSupervisor().contains("%") || req.getSupervisor().contains("_")){
               sql.append(" AND AB.SUPERVISOR LIKE :supervisor");
           }else{
               sql.append(" AND AB.SUPERVISOR = :supervisor");
           }
        }
        if(!StringHelper.isNullorEmpty(req.getSecurityGroup())){
           if(req.getSecurityGroup().contains("%") || req.getSecurityGroup().contains("_")){
              sql.append(" AND AC.LOGINID = SG.LOGINID"); 
              sql.append(" AND SG.SECURITY_GROUP LIKE :securityGroup"); 
           }else{
               sql.append(" AND AC.LOGINID = SG.LOGINID"); 
               sql.append(" AND SG.SECURITY_GROUP = :securityGroup");
           }
            
        }
        sql.append(" ORDER BY AC.LOGINID ASC \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameterList("businessUnits", businessUnitList);

        if(!StringHelper.isNullorEmpty(req.getSupplier()) || req.getIncludeInternalContact()) {
            query.setParameter("supplierNumber", req.getSupplier());
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                query.setParameter("siteCode", req.getSiteCode());
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
           query.setParameter("loginId", req.getLoginId());
        }
        if(!StringHelper.isNullorEmpty(req.getDepartmentNumber())){
           query.setParameter("deptNum", req.getDepartmentNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getFirstName())){
           query.setParameter("firstName", req.getFirstName()); 
        }
        if(!StringHelper.isNullorEmpty(req.getLastName())){
            query.setParameter("lastName", req.getLastName()); 
        }
        if(!StringHelper.isNullorEmpty(req.getInspectionStamp())){
            query.setParameter("inspectionStamp", req.getInspectionStamp()); 
        }
        if(!StringHelper.isNullorEmpty(req.getCountryCode())){
           query.setParameter("countryCode", req.getCountryCode());
        }
        if(!StringHelper.isNullorEmpty(req.getSupervisor())){
            query.setParameter("supervisor", req.getSupervisor());
        }
        if(!StringHelper.isNullorEmpty(req.getSecurityGroup())){
            query.setParameter("securityGroup", req.getSecurityGroup()); 
        }
        
         List<Object[]> queryResult = query.list();
         for(Object[] element : queryResult){
             FindFormLoginIdDTO temp = new FindFormLoginIdDTO();
             temp.setLoginId((String) element[0]);
             temp.setFirstName((String) element[1]);
             temp.setLastName((String) element[2]);
             temp.setDeptNum((String) element[3]);
             temp.setInspStamp((String) element[4]);
             temp.setPhone((String) element[5]);
             temp.setPhoneExtension((String) element[6]);
             temp.setEmail((String) element[7]);
             temp.setPartBuyer((String) element[8]);
             temp.setPartPlanner((String) element[9]);
             temp.setBusinessUnit((String) element[10]);
             temp.setWorkShift((String) element[11]);
             temp.setPersonnelTitle((String) element[12]);
             temp.setDepartmentName((String) element[13]);
             temp.setReceiveRiEmail((String) element[14]);
             response.add(temp);
         }
        
        return response;
    }

    /**
     * Method to force all users to change password
     * @param session
     */
    public void forceChangePasswdAllLogins(Session session) {
        session = sessionFactory.getCurrentSession();

        CriteriaBuilder criteriaBuilder = session.getCriteriaBuilder();
        CriteriaUpdate<AcIds> criteria = criteriaBuilder.createCriteriaUpdate(AcIds.class);
        Root root = criteria.from(AcIds.class);
        criteria.set(root.get("chgPwNextLogin"), "T");
        criteria.set(root.get("whoModified"), "system");
        criteria.set(root.get("dateModified"), dateUtils.getCurrentUTCDate());
        session.createQuery(criteria).executeUpdate();

    }

    public List<String> getLoginIdList(Session session, List<String> loginIds, String businessUnit) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<AcIds> acIdsRoot = criteria.from(AcIds.class);
        Root<AcIdsBum> acIdsBumRoot = criteria.from(AcIdsBum.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(acIdsRoot.get("loginid")).value(loginIds));
        predicates.add(builder.equal(acIdsRoot.get("loginid"), acIdsBumRoot.get("loginid")));
        predicates.add(builder.equal(acIdsBumRoot.get("businessUnit"), businessUnit));
        
        criteria.select(acIdsRoot.get("loginid")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).getResultList();
    }
    
}
