// LINT_TAG 97B83571A0CA2B8D8961C669EB08DA5144CF9615DD4C49355E68C8C2F88244B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.ApprGroupsOverviewDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.Query;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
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
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository( value = "GApprGroupsToLoginRelDAO" )
@Transactional
public class GApprGroupsToLoginRelDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(GApprGroupsToLoginRelDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords (Session session, String approvalGroup, List<String> businessUnitList, String appliesToModule, String appliesToApprovals ) {
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToModule", appliesToModule));

        if ( StringUtils.isNotEmpty( appliesToApprovals ) ) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToApprovals", appliesToApprovals));
        }
        List<GApprGroupsToLoginRel> recordList = queryList(GApprGroupsToLoginRel.class, conditions, session);
        if ( isNull( recordList ) || recordList.isEmpty() ) {
            return null;
        }
        return recordList;
    }

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords(String approvalGroup, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GApprGroupsToLoginRel> criteria = builder.createQuery(GApprGroupsToLoginRel.class);
        Root<GApprGroupsToLoginRel> root = criteria.from(GApprGroupsToLoginRel.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));

        if (buList != null && !buList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(buList));
        }
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("appliesToModule")));
        criteria.orderBy(builder.asc(root.get("loginid")));
        List<GApprGroupsToLoginRel> recordList = session.createQuery(criteria).getResultList();

        if ( isNull( recordList ) ) {
            recordList = new ArrayList<>();
        }
        return recordList;
    }

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelRecords ( String approvalGroup, List<String> businessUnitList, String appliesToModule ) {
        return getGApprGroupsToLoginRelRecords(null, approvalGroup, businessUnitList, appliesToModule, "T" );
    }

    public List<GApprGroupsToLoginRel> getGApprGroupsToLoginRelByLoginId ( String loginId, List<String> businessUnitList ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        List<GApprGroupsToLoginRel> recordList = queryList(GApprGroupsToLoginRel.class, conditions, session);
        return recordList;
    }

    public List<GApprGroupsToLoginRel> getApprovalGroupModulePrimary ( String group, String businessUnit, String module ) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", group));
        conditions.add(new QueryCondition(ConditionType.EQ, "appliesToModule",module));
        conditions.add(new QueryCondition(ConditionType.EQ, "useAsPrimary", "T"));
        List<GApprGroupsToLoginRel> recordList = queryList(GApprGroupsToLoginRel.class, conditions, session);
        if ( recordList == null ) {
            recordList = new ArrayList<>();
        }
        return recordList;
    }

    public GApprGroupsToLoginRel getGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid) throws Exception {
        Session session = sessionFactory.getCurrentSession();

        return getGApprGroupsToLoginRel(approvalGroup, businessUnit, appliesToModule, loginid, session);
    }

    public GApprGroupsToLoginRel getGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid, Session session) throws Exception {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GApprGroupsToLoginRel> criteria = builder.createQuery(GApprGroupsToLoginRel.class);
        Root<GApprGroupsToLoginRel> root = criteria.from(GApprGroupsToLoginRel.class);
        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.equal(root.get("approvalGroup"), approvalGroup));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("appliesToModule"), appliesToModule));
        predicates.add(builder.equal(root.get("loginid"), loginid));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GApprGroupsToLoginRel record = session.createQuery(criteria).getSingleResult();

        return record;
    }

    public Boolean deleteGApprGroupsToLoginRelByLoginId(String loginId, List<String> businessUnitList, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            List<GApprGroupsToLoginRel> records = getGApprGroupsToLoginRelByLoginId(loginId, businessUnitList);
            if(records != null && !records.isEmpty()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                records.forEach((gApprGroupsToLoginRelToDelete) -> {
                    session.delete(gApprGroupsToLoginRelToDelete);
                });
                tx.commit();
            }

            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "deleteGApprGroupsToLoginRelByLoginId: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }

    public boolean deleteGApprGroupsToLoginRel(String approvalGroup, String businessUnit, String appliesToModule, String loginid) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            GApprGroupsToLoginRel record = getGApprGroupsToLoginRel(approvalGroup, businessUnit, appliesToModule, loginid, session);
            session.delete(record);

            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            session.close();
        }
        return true;
    }

    public int clearUseForEscalation(String approvalGroup, String businessUnit, String appliesToModule, String loginId) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("UPDATE G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("SET USE_AS_ESCALATION = 'F' \n");
        sql.append("WHERE APPROVAL_GROUP = :apprGroup \n");
        sql.append("AND APPLIES_TO_MODULE = :module \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND LOGINID <> :loginId");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("module", appliesToModule);
        query.setParameter("loginId", loginId);
        int updateCnt = query.executeUpdate();

        return updateCnt;
    }

    public int clearUseAsPrimary(String approvalGroup, String businessUnit, String appliesToModule, String loginId) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("UPDATE G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("SET USE_AS_PRIMARY = 'F' \n");
        sql.append("WHERE APPROVAL_GROUP = :apprGroup \n");
        sql.append("AND APPLIES_TO_MODULE = :module \n");
        sql.append("AND BUSINESS_UNIT = :busUnit \n");
        sql.append("AND LOGINID <> :loginId");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);
        query.setParameter("module", appliesToModule);
        query.setParameter("loginId", loginId);
        int updateCnt = query.executeUpdate();

        return updateCnt;
    }

    public List<ApprGroupsOverviewDTO> getApprGroupsOverview(String approvalGroup, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.LOGINID, \n");
        sql.append("       A.FIRSTNAME, \n");
        sql.append("       A.LASTNAME, \n");
        sql.append("       A.PHONE, \n");
        sql.append("       A.PHONE_EXTENSION, \n");
        sql.append("       A.EMAIL, \n");
        sql.append("       (SELECT PERSONNEL_TITLE \n");
        sql.append("          FROM AC_IDS_bum \n");
        sql.append("         WHERE LOGINID = A.LOGINID AND BUSINESS_UNIT = AR.BUSINESS_UNIT) \n");
        sql.append("           AS PERSONNEL_TITLE, \n");
        sql.append("       ('T')             AS SECURITY_GROUP_RELATION, \n");
        sql.append("       ('F')             AS NCCA_APPROVAL_GROUP_RELATION, \n");
        sql.append("       ('F')             AS APPLIES_TO_CA, \n");
        sql.append("       ('F')             AS APPLIES_TO_NC, \n");
        sql.append("       AR.SECURITY_GROUP AS SECURITY_GROUP, \n");
        sql.append("       AR.BUSINESS_UNIT  AS ORIGINATIONBUSINESSUNIT \n");
        sql.append("  FROM AC_IDS A, AC_ID_SECGRP_REL AR, G_SEC_TO_APPR_GRP G \n");
        sql.append(" WHERE     AR.LOGINID = A.LOGINID \n");
        sql.append("       AND AR.SECURITY_GROUP = G.SECURITY_GROUP \n");
        sql.append("       AND AR.BUSINESS_UNIT = G.BUSINESS_UNIT \n");
        sql.append("       AND G.APPROVAL_GROUP = :apprGroup \n");
        sql.append("       AND A.R_STATUS = 'A' \n");
        sql.append("       AND AR.BUSINESS_UNIT = :busUnit \n");
        sql.append("UNION \n");
        sql.append("SELECT A.LOGINID, \n");
        sql.append("       A.FIRSTNAME, \n");
        sql.append("       A.LASTNAME, \n");
        sql.append("       A.PHONE, \n");
        sql.append("       A.PHONE_EXTENSION, \n");
        sql.append("       A.EMAIL, \n");
        sql.append("       (SELECT PERSONNEL_TITLE \n");
        sql.append("          FROM AC_IDS_bum \n");
        sql.append("         WHERE LOGINID = A.LOGINID AND BUSINESS_UNIT = G.BUSINESS_UNIT) \n");
        sql.append("           AS PERSONNEL_TITLE, \n");
        sql.append("       ('F')           AS SECURITY_GROUP_RELATION, \n");
        sql.append("       (CASE WHEN APPLIES_TO_MODULE IN ('NC', 'CA') THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS NCCA_APPROVAL_GROUP_RELATION, \n");
        sql.append("       (CASE WHEN APPLIES_TO_MODULE = 'CA' THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS APPLIES_TO_CA, \n");
        sql.append("       (CASE WHEN G.APPLIES_TO_MODULE = 'NC' THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS APPLIES_TO_NC, \n");
        sql.append("       ('')            AS SECURITY_GROUP, \n");
        sql.append("       G.Business_unit AS ORIGINATIONBUSINESSUNIT \n");
        sql.append("  FROM AC_IDS A, G_APPR_GROUPS_TO_LOGIN_REL G \n");
        sql.append(" WHERE     G.APPROVAL_GROUP = :apprGroup \n");
        sql.append("       AND A.R_STATUS = 'A' \n");
        sql.append("       AND G.BUSINESS_UNIT = :busUnit \n");
        sql.append("       AND (A.LOGINID = G.LOGINID)");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("busUnit", businessUnit);

        List<Object[]> queryResponse = query.list();
        List<ApprGroupsOverviewDTO> result = new ArrayList<>();
        for(Object item[] : queryResponse) {
            ApprGroupsOverviewDTO dto = new ApprGroupsOverviewDTO();

            dto.setLoginid((String)item[0]);
            dto.setFirstname((String)item[1]);
            dto.setLastname((String)item[2]);
            dto.setPhone((String)item[3]);
            dto.setPhoneExtension((String)item[4]);
            dto.setEmail((String)item[5]);
            dto.setPersonnelTitle((String)item[6]);
            dto.setSecurityGroupRelation(String.valueOf(item[7]));
            dto.setApprovalGroupRelation(String.valueOf(item[8]));
            dto.setAppliesToCa(String.valueOf(item[9]));
            dto.setAppliesToNc(String.valueOf(item[10]));
            dto.setSecurityGroup((String)item[11]);
            dto.setBusinessUnit((String)item[12]);

            result.add(dto);
        }

        return result;
    }

    public List<ApprGroupsOverviewDTO> getApprGroupsIds(String approvalGroup, String appliesToModule, String businessUnit, boolean isApproval) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT A.LOGINID, \n");
        sql.append("       A.FIRSTNAME, \n");
        sql.append("       A.LASTNAME, \n");
        sql.append("       A.PHONE, \n");
        sql.append("       A.PHONE_EXTENSION, \n");
        sql.append("       A.EMAIL, \n");
        sql.append("       (SELECT PERSONNEL_TITLE \n");
        sql.append("          FROM AC_IDS_bum \n");
        sql.append("         WHERE LOGINID = A.LOGINID AND BUSINESS_UNIT = G.BUSINESS_UNIT) \n");
        sql.append("           AS PERSONNEL_TITLE, \n");
        sql.append("       ('F')           AS SECURITY_GROUP_RELATION, \n");
        sql.append("       (CASE WHEN APPLIES_TO_MODULE IN ('NC', 'CA') THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS NCCA_APPROVAL_GROUP_RELATION, \n");
        sql.append("       (CASE WHEN APPLIES_TO_MODULE = 'CA' THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS APPLIES_TO_CA, \n");
        sql.append("       (CASE WHEN G.APPLIES_TO_MODULE = 'NC' THEN 'T' ELSE 'F' END) \n");
        sql.append("           AS APPLIES_TO_NC, \n");
        sql.append("       ('')            AS SECURITY_GROUP, \n");
        sql.append("       G.Business_unit AS ORIGINATIONBUSINESSUNIT \n");
        sql.append("  FROM AC_IDS A, G_APPR_GROUPS_TO_LOGIN_REL G \n");
        sql.append(" WHERE     G.APPROVAL_GROUP = :apprGroup \n");
        sql.append("       AND A.R_STATUS = 'A' \n");
        sql.append("       AND G.BUSINESS_UNIT = :busUnit \n");
        sql.append("       AND (A.LOGINID = G.LOGINID) \n");
        if(isApproval) {
            sql.append("       AND G.APPLIES_TO_APPROVALS = 'T' \n");
        }
        sql.append("       AND G.APPLIES_TO_MODULE = :appliesToModule ");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("apprGroup", approvalGroup);
        query.setParameter("appliesToModule", appliesToModule);
        query.setParameter("busUnit", businessUnit);

        List<Object[]> queryResponse = query.list();
        List<ApprGroupsOverviewDTO> result = new ArrayList<>();
        for(Object item[] : queryResponse) {
            ApprGroupsOverviewDTO dto = new ApprGroupsOverviewDTO();

            dto.setLoginid((String)item[0]);
            dto.setFirstname((String)item[1]);
            dto.setLastname((String)item[2]);
            dto.setPhone((String)item[3]);
            dto.setPhoneExtension((String)item[4]);
            dto.setEmail((String)item[5]);
            dto.setPersonnelTitle((String)item[6]);
            dto.setSecurityGroupRelation(String.valueOf(item[7]));
            dto.setApprovalGroupRelation(String.valueOf(item[8]));
            dto.setAppliesToCa(String.valueOf(item[9]));
            dto.setAppliesToNc(String.valueOf(item[10]));
            dto.setSecurityGroup((String)item[11]);
            dto.setBusinessUnit((String)item[12]);

            result.add(dto);
        }

        return result;
    }

    public void deleteGApprGroupsToLoginRels(String approvalGroup, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" DELETE \n");
        sql.append(" FROM \n");
        sql.append(" 	G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append(" WHERE \n");
        sql.append(" 	APPROVAL_GROUP = :approvalGroup \n");
        sql.append(" 	AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("approvalGroup", approvalGroup);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
    }

    public List<String> getApprovalGrpListByLoginIdFromApprovalGrpRel(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(256);
        sql.append("select APPROVAL_GROUP from G_APPR_GROUPS_TO_LOGIN_REL").append(getNolockString());
        sql.append("where (LOGINID = :loginId) \n");
        sql.append("and BUSINESS_UNIT = :businessUnit \n");
        sql.append("and APPLIES_TO_MODULE = 'SFE' \n");
        sql.append("and APPLIES_TO_DASHBOARD = 'T' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        List<String> approvalGroupList = query.list();

        return approvalGroupList;
    }

    public List<String> getApprovalGroupsForApprovals(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT APPROVAL_GROUP FROM G_APPR_GROUPS_TO_LOGIN_REL").append(getNolockString());
        sql.append("WHERE LOGINID = :loginId \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND APPLIES_TO_MODULE = 'SFE' \n");
        sql.append("AND APPLIES_TO_APPROVALS = 'T' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);

        return query.list();
    }

    public boolean isLoginIdValidForApprovalGroup(String loginId, String approvalGroup, String businessUnit, String
            appliesToModule) {
        StringBuilder sql = new StringBuilder(300);
        sql.append("SELECT COUNT(1) FROM ( \n");
        sql.append("  SELECT 1 AS found FROM G_APPR_GROUPS_TO_LOGIN_REL \n");
        sql.append("  WHERE LOGINID = :loginId \n");
        sql.append("    AND APPROVAL_GROUP = :approvalGroup \n");
        sql.append("    AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND APPLIES_TO_MODULE = :appliesToModule \n");
        sql.append("    AND APPLIES_TO_APPROVALS = 'T' \n");
        sql.append("  UNION ALL \n");
        sql.append("  SELECT 1 AS found FROM AC_ID_SECGRP_REL sec \n");
        sql.append("  INNER JOIN G_SEC_TO_APPR_GRP grp \n");
        sql.append("    ON sec.SECURITY_GROUP = grp.SECURITY_GROUP \n");
        sql.append("   AND sec.BUSINESS_UNIT = grp.BUSINESS_UNIT \n");
        sql.append("  WHERE sec.LOGINID = :loginId \n");
        sql.append("    AND grp.APPROVAL_GROUP = :approvalGroup \n");
        sql.append("    AND sec.BUSINESS_UNIT = :businessUnit \n");
        sql.append(") combined \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("approvalGroup", approvalGroup);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("appliesToModule", appliesToModule);

        Number count = (Number) query.getSingleResult();
        return count.intValue() > 0;
    }
}
