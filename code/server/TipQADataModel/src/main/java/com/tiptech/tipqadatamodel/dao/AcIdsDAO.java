// LINT_TAG A962A7E4B016B6E7A24EBF22520D6D88A6D60C12CCD37E6705848AEC37E86797
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import javax.transaction.Transactional;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "AcIdsDAO")
public class AcIdsDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(AcIdsDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private AgentLog agentLog;

    @Transactional
    public AcIds getAcIdsByPersonnelId(String personnelId, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        AcIds acIds = new AcIds();
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(AcIds.class);
            cr.add(Restrictions.eq("personnelId", personnelId));
            acIds = (AcIds) cr.uniqueResult();
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "getAcIdsByPersonnelId record: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            acIds = null;
        } 
        return acIds;
    }
    
    public AcIds getAcIds(AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs, String loginid, String loginAlias) throws Exception {
        AcIds acIds = new AcIds();
        Session session = null;
        try{
            session = sessionFactory.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append("Select\n" +
                    " *\n" +
                    " FROM\n" +
                    " AC_IDS AC\n" +
                    " WHERE\n" +
                    " R_STATUS IN ('A', 'I')\n" +
                    " AND ( 1=0 \n");
            if(!StringHelper.isNullorEmpty(loginid)) {
                sql.append("  OR AC.LOGINID = :loginid");
            }
            sql.append(" )");

            SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
            if(!StringHelper.isNullorEmpty(loginid)) {
                sqlQuery.setParameter("loginid", loginid);
            }

            sqlQuery.addEntity(AcIds.class);
            sqlQuery.setMaxResults(1);
            acIds = (AcIds) sqlQuery.uniqueResult();

            // First look for matching loginId if none exist look to loginAlias
            if(acIds == null || isNull(acIds)) {
                sql = new StringBuilder(1024);
                sql.append("Select\n" +
                        " *\n" +
                        " FROM\n" +
                        " AC_IDS AC\n" +
                        " WHERE\n" +
                        " R_STATUS IN ('A', 'I')\n" +
                        " AND ( 1=0 \n");
                if(!StringHelper.isNullorEmpty(loginAlias)){
                    sql.append(" OR AC.LOGINID_ALIAS = :loginAlias");
                }
                sql.append(" )");

                sqlQuery = session.createSQLQuery(sql.toString());
                if(!StringHelper.isNullorEmpty(loginAlias)){
                    sqlQuery.setParameter("loginAlias", loginAlias);
                }

                sqlQuery.addEntity(AcIds.class);
                sqlQuery.setMaxResults(1);
                acIds = (AcIds) sqlQuery.uniqueResult();
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "getAcIdsByPersonnelId record: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            acIds = null;
        } finally {
            if(session != null) {
                session.close();
            }
        }

        return acIds;
    }

    public Boolean saveOrUpdateAcIds(AcIds acIds, boolean newRecord, AgentInfoDTO agentInfo, Long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = true;
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (newRecord) {
                session.save(acIds);
            } else {
                session.update(acIds);
            }
            tx.commit();
            response = true;
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "saveOrUpdateAcIds record: Exception " + e.getMessage(), logs, stackTrace);
            logger.error(e);
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        }  finally {
            session.close();
        }
        return response;
    }

    @Transactional
    public List<AcIds> getAcIdsList(List<String> loginIds) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginIds));
        return queryList(AcIds.class, conditions);
    }

    @Transactional
    public String getLoginIdFullNameById(String loginId) {
        String fullName = "";
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AcIds> criteria = builder.createQuery(AcIds.class);
        Root<AcIds> root = criteria.from(AcIds.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("loginid"), loginId));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<AcIds> rlist = session.createQuery(criteria).getResultList();

        if (!rlist.isEmpty()) {
            AcIds acId = rlist.get(0);
            if(!StringHelper.isNullorEmpty(acId.getFirstname())) {
                fullName = acId.getFirstname();
            }
            if(!StringHelper.isNullorEmpty(acId.getLastname())) {
                fullName = fullName
                        + (fullName.isEmpty() ? "": " ")
                        + acId.getLastname();
            }
        }
        return fullName;
    }

    @Transactional
    public String getExistingLoginIdRelatedToAlias(String loginIdAlias) {
        String loginId = "";
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT DISTINCT COALESCE(  \n");
        sb.append("AI.LOGINID, SP.LOGINID ) \n");
        sb.append("FROM AC_IDS AI FULL OUTER JOIN STG_PERSONNEL SP ON AI.LOGINID_ALIAS = SP.LOGINID_ALIAS AND SP.R_STATUS in ('A', 'E') \n");
        sb.append("WHERE AI.LOGINID_ALIAS = :loginIdAlias OR SP.LOGINID_ALIAS = :loginIdAlias \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("loginIdAlias", loginIdAlias);
        List<Object> loginIdList = query.getResultList();
        if (loginIdList.size() > 0) {
            loginId = (String) loginIdList.get(0);
        }
        return loginId;
    }

    @Transactional
    public List<Object[]> getLoginIdAliasAndLoginIdList(List<String> loginIdAlias) {
        Session session = null;
        List<Object[]> list = null;
        session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();

        CriteriaQuery<Object[]> criteria = builder.createQuery(Object[].class);
        Root<AcIds> root = criteria.from(AcIds.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.in(root.get("loginidAlias")).value(loginIdAlias));
        criteria.multiselect(root.get("loginid"), root.get("loginidAlias")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        list = session.createQuery(criteria).getResultList();
        return list;
    }

    @Transactional
    public List<String> getLoginIdsAssociatedToPersonnelId(String personnelId, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" SELECT LOGINID FROM AC_IDS \n");
        sb.append(" WHERE PERSONNEL_ID = :personnelId \n");
        sb.append(" AND DFLT_BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("personnelId", personnelId);
        query.setParameter("businessUnit", businessUnit);
        List<String> loginIdList = query.getResultList();
        return loginIdList;
    }
}
