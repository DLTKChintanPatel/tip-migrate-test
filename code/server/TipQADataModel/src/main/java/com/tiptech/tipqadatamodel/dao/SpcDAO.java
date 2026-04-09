// LINT_TAG 171593101BE5EEAB74CF65E2BAB2A99C0E3FAF9B8D3D67A2F698CB5A0BBE8EFC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcCommCrit;
import com.tiptech.tipqadatamodel.domain.SpcCommCritHist;
import com.tiptech.tipqadatamodel.domain.SpcCriteria;
import com.tiptech.tipqadatamodel.domain.SpcCriteriaExt;
import com.tiptech.tipqadatamodel.domain.SpcCriteriaExtHist;
import com.tiptech.tipqadatamodel.domain.SpcCriteriaHist;
import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcResultId;
import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.domain.SpcWecoResult;
import com.tiptech.tipqadatamodel.dto.SpcCriteriaDTO;
import com.tiptech.tipqadatamodel.dto.SpcPointDTO;
import com.tiptech.tipqadatamodel.dto.SpcPointListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.SpcSubgroupListRequestDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.query.Query;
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
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
@Repository(value = "SpcDAO")
@Transactional
public class SpcDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    public long countNumResults(String businessUnit, long sessionSn, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT COUNT(*)\n");
        sb.append("FROM SPC_NUM_RESULT\n");
        sb.append("WHERE BUSINESS_UNIT = :businessUnit\n");
        sb.append("AND SESSION_SN = :sessionSn\n");
        sb.append("AND CRIT_SN = :critSn\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("sessionSn", sessionSn);
        query.setParameter("critSn", critSn);
        Object result = query.uniqueResult();
        if (!isNull(result)) {
            return Long.parseLong(((Number) result).toString());
        } else {
            return 0;
        }
    }

    public SpcSession getSession(String businessUnit, long sessionSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSession> sessions = session.createQuery(criteria).getResultList();
        if (!isNull(sessions) && !sessions.isEmpty()) {
            return sessions.get(0);
        } else {
            return null;
        }
    }

    public List<SpcSession> listSessions(List<String> businessUnits, Long sessionSn, String partNumber, String partRevision, String operationCode, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        final List<Predicate> predicates = new ArrayList<>(53);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if (!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if (!isNullorEmpty(operationCode)) {
            if (operationCode.contains("%") || operationCode.contains("_")) {
                predicates.add(builder.like(root.get("operationCode"), operationCode));
            } else {
                predicates.add(builder.equal(root.get("operationCode"), operationCode));
            }
        }
        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                predicates.add(builder.like(root.get("partNumber"), partNumber));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
            }
        }
        if (!isNullorEmpty(partRevision)) {
            if (partRevision.contains("%") || partRevision.contains("_")) {
                predicates.add(builder.like(root.get("partRevision"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("partRevision"), partRevision));
            }
        }
        if (!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("sessionSn")));
        } else {
            criteria.orderBy(builder.asc(root.get("sessionSn")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if (!isNull(count)) {
            query.setMaxResults(count);
            List<SpcSession> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }
    
    @Transactional
    public List<SpcCriteriaDTO> listCriteriaExt(List<String> businessUnits, Long critSn, String partNumber, String partRevision, String operationCode, String critCode) {
        return this.listCriteriaExt(sessionFactory.getCurrentSession(), businessUnits, critSn, partNumber, partRevision, operationCode, critCode, null);
    }

    public List<SpcCriteriaDTO> listCriteriaExt(Session session, List<String> businessUnits, Long critSn, String partNumber, String partRevision, String operationCode, String critCode, String modLinkFrom) {
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT\n");
        sb.append("       C.CRIT_SN,\n");
        sb.append("       C.PART_NUMBER,\n");
        sb.append("       C.PART_REVISION,\n");
        sb.append("       C.OPERATION_CODE,\n");
        sb.append("       C.CRIT_CODE,\n");
        sb.append("       C.CRIT_DESC,\n");
        sb.append("       C.CRIT_REV,\n");
        sb.append("       C.AQL,\n");
        sb.append("       C.CRIT_DATE,\n");
        sb.append("       C.WHO_MODIFIED,\n");
        sb.append("       C.SAMPLE_SIZE,\n");
        sb.append("       C.SPEC_MIN,\n");
        sb.append("       C.TARGET,\n");
        sb.append("       C.SPEC_MAX,\n");
        sb.append("       C.UNITS2,\n");
        sb.append("       C.DISPLAY_ORDER AS DISPLAY_ORDER,\n");
        sb.append("       C.INST_MTSN,\n");
        sb.append("       C.XLCL,\n");
        sb.append("       C.XUCL,\n");
        sb.append("       C.RLCL,\n");
        sb.append("       C.RUCL,\n");
        sb.append("       C.NUM_SUBGROUPS,\n");
        sb.append("       C.CHART_LIMIT_STYLE,\n");
        sb.append("       C.CHART_TYPE,\n");
        sb.append("       C.PCHART_FRAC_DEF,\n");
        sb.append("       C.PCHART_PLOT_LCL,\n");
        sb.append("       C.CHART_SUBTYPE,\n");
        sb.append("       C.MOD_LINK_FROM,\n");
        sb.append("       C.ATTACHMENT_GRP,\n");
        sb.append("       C.BUSINESS_UNIT,\n");
        sb.append("       E.STEP_ORDER,\n");
        sb.append("       E.STEP_ORDER_SUB,\n");
        sb.append("       C.SPC_CRITERIA_PK,\n");
        sb.append("       E.SPC_CRITERIA_EXT_PK,\n");
        sb.append("       'S',\n");
        sb.append("       E.METHOD\n");
        sb.append(" FROM SPC_CRITERIA C INNER JOIN SPC_CRITERIA_EXT E ON\n");
        sb.append("         C.BUSINESS_UNIT = E.BUSINESS_UNIT\n");
        sb.append("     AND C.CRIT_SN = E.CRIT_SN\n");
        sb.append("     AND C.CRIT_REV = E.CRIT_REV\n");
        sb.append(" WHERE     C.BUSINESS_UNIT IN (:businessUnits)\n");
        if (!isNull(critSn)) {
            sb.append("      AND C.CRIT_SN = :critSn\n");
        }
        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                sb.append("      AND C.PART_NUMBER LIKE :partNumber\n");
            } else {
                sb.append("      AND C.PART_NUMBER = :partNumber\n");
            }
        }
        if (!isNullorEmpty(partRevision)) {
            if (partRevision.contains("%") || partRevision.contains("_")) {
                sb.append("      AND C.PART_REVISION LIKE :partRevision\n");
            } else {
                sb.append("      AND C.PART_REVISION = :partRevision\n");
            }
        }
        if (!isNullorEmpty(operationCode)) {
            if (operationCode.contains("%") || operationCode.contains("_")) {
                sb.append("      AND C.OPERATION_CODE LIKE :operationCode\n");
            } else {
                sb.append("      AND C.OPERATION_CODE = :operationCode\n");
            }
        }
        if (!isNullorEmpty(critCode)) {
            if (critCode.contains("%") || critCode.contains("_")) {
                sb.append("      AND C.CRIT_CODE LIKE :critCode\n");
            } else {
                sb.append("      AND C.CRIT_CODE = :critCode\n");
            }
        }
        if (!isNullorEmpty(modLinkFrom)) {
            if (modLinkFrom.contains("%") || modLinkFrom.contains("_")) {
                sb.append("      AND C.MOD_LINK_FROM LIKE :modLinkFrom\n");
            } else {
                sb.append("      AND C.MOD_LINK_FROM = :modLinkFrom\n");
            }
        }
        sb.append(" UNION\n");
        sb.append(" SELECT\n");
        sb.append("       CC.CRIT_SN,\n");
        sb.append("       NULL,\n");
        sb.append("       NULL,\n");
        sb.append("       NULL,\n");
        sb.append("       CC.CRIT_CODE,\n");
        sb.append("       CC.CRIT_DESC,\n");
        sb.append("       CC.CRIT_REV,\n");
        sb.append("       CC.AQL,\n");
        sb.append("       CC.CRIT_DATE,\n");
        sb.append("       CC.WHO_MODIFIED,\n");
        sb.append("       CC.SAMPLE_SIZE,\n");
        sb.append("       CC.SPEC_MIN,\n");
        sb.append("       CC.TARGET,\n");
        sb.append("       CC.SPEC_MAX,\n");
        sb.append("       CC.UNITS2,\n");
        sb.append("       CC.DISPLAY_ORDER AS DISPLAY_ORDER,\n");
        sb.append("       CC.INST_MTSN,\n");
        sb.append("       CC.XLCL,\n");
        sb.append("       CC.XUCL,\n");
        sb.append("       CC.RLCL,\n");
        sb.append("       CC.RUCL,\n");
        sb.append("       CC.NUM_SUBGROUPS,\n");
        sb.append("       CC.CHART_LIMIT_STYLE,\n");
        sb.append("       CC.CHART_TYPE,\n");
        sb.append("       CC.PCHART_FRAC_DEF,\n");
        sb.append("       CC.PCHART_PLOT_LCL,\n");
        sb.append("       CC.CHART_SUBTYPE,\n");
        sb.append("       CC.MOD_LINK_FROM,\n");
        sb.append("       CC.ATTACHMENT_GRP,\n");
        sb.append("       CC.BUSINESS_UNIT,\n");
        sb.append("       EE.STEP_ORDER,\n");
        sb.append("       EE.STEP_ORDER_SUB,\n");
        sb.append("       CC.SPC_COMM_CRIT_PK,\n");
        sb.append("       EE.SPC_CRITERIA_EXT_PK,\n");
        sb.append("       'C',\n");
        sb.append("       EE.METHOD\n");
        sb.append(" FROM SPC_COMM_CRIT CC INNER JOIN SPC_CRITERIA_EXT EE ON\n");
        sb.append("         CC.BUSINESS_UNIT = EE.BUSINESS_UNIT\n");
        sb.append("     AND CC.CRIT_SN = EE.CRIT_SN\n");
        sb.append("     AND CC.CRIT_REV = EE.CRIT_REV\n");
        sb.append(" WHERE     CC.BUSINESS_UNIT IN (:businessUnits)\n");
        if (!isNull(critSn)) {
            sb.append("      AND CC.CRIT_SN = :critSn\n");
        }
        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                sb.append("      AND CC.PART_NUMBER LIKE :partNumber\n");
            } else {
                sb.append("      AND CC.PART_NUMBER = :partNumber\n");
            }
        }
        if (!isNullorEmpty(partRevision)) {
            if (partRevision.contains("%") || partRevision.contains("_")) {
                sb.append("      AND CC.PART_REVISION LIKE :partRevision\n");
            } else {
                sb.append("      AND CC.PART_REVISION = :partRevision\n");
            }
        }
        if (!isNullorEmpty(operationCode)) {
            if (operationCode.contains("%") || operationCode.contains("_")) {
                sb.append("      AND CC.OPERATION_CODE LIKE :operationCode\n");
            } else {
                sb.append("      AND CC.OPERATION_CODE = :operationCode\n");
            }
        }
        if (!isNullorEmpty(critCode)) {
            if (critCode.contains("%") || critCode.contains("_")) {
                sb.append("      AND CC.CRIT_CODE LIKE :critCode\n");
            } else {
                sb.append("      AND CC.CRIT_CODE = :critCode\n");
            }
        }
        if (!isNullorEmpty(modLinkFrom)) {
            if (modLinkFrom.contains("%") || modLinkFrom.contains("_")) {
                sb.append("      AND CC.MOD_LINK_FROM LIKE :modLinkFrom\n");
            } else {
                sb.append("      AND CC.MOD_LINK_FROM = :modLinkFrom\n");
            }
        }
        sb.append("ORDER BY DISPLAY_ORDER\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        if (!isNull(critSn)) {
            query.setParameter("critSn", critSn);
        }
        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if (!isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }
        if (!isNullorEmpty(operationCode)) {
            query.setParameter("operationCode", operationCode);
        }
        if (!isNullorEmpty(critCode)) {
            query.setParameter("critCode", critCode);
        }
        if (!isNullorEmpty(modLinkFrom)) {
            query.setParameter("modLinkFrom", modLinkFrom);
        }

        List<Object[]> results = query.list();
        List<SpcCriteriaDTO> response = new ArrayList<>();
        if (!isNull(results) && !results.isEmpty()) {
            for (Object[] result : results) {
                SpcCriteriaDTO dto = new SpcCriteriaDTO();

                dto.setCritSn(Long.parseLong(((Number) result[0]).toString()));
                dto.setPartNumber((String) result[1]);
                dto.setPartRevision((String) result[2]);
                dto.setOperationCode((String) result[3]);
                dto.setCritCode((String) result[4]);
                dto.setCritDesc((String) result[5]);
                dto.setCritRev(Long.parseLong(((Number) result[6]).toString()));
                dto.setAql(!isNull(result[7]) ? new BigDecimal(((Number) result[7]).toString()) : null);
                dto.setCritDate((Date) result[8]);
                dto.setWhoModified((String) result[9]);
                dto.setSampleSize(!isNull(result[10]) ? Long.parseLong(((Number) result[10]).toString()) : null);
                dto.setSpecMin(!isNull(result[11]) ? new BigDecimal(((Number) result[11]).toString()) : null);
                dto.setTarget(!isNull(result[12]) ? new BigDecimal(((Number) result[12]).toString()) : null);
                dto.setSpecMax(!isNull(result[13]) ? new BigDecimal(((Number) result[13]).toString()) : null);
                dto.setUnits2((String) result[14]);
                dto.setDisplayOrder(!isNull(result[15]) ? Long.parseLong(((Number) result[15]).toString()) : null);
                dto.setInstMtsn(!isNull(result[16]) ? Long.parseLong(((Number) result[16]).toString()) : null);
                dto.setXlcl(!isNull(result[17]) ? new BigDecimal(((Number) result[17]).toString()) : null);
                dto.setXucl(!isNull(result[18]) ? new BigDecimal(((Number) result[18]).toString()) : null);
                dto.setRlcl(!isNull(result[19]) ? new BigDecimal(((Number) result[19]).toString()) : null);
                dto.setRucl(!isNull(result[20]) ? new BigDecimal(((Number) result[20]).toString()) : null);
                dto.setNumSubgroups(!isNull(result[21]) ? Long.parseLong(((Number) result[21]).toString()) : null);
                dto.setChartLimitStyle((String) result[22]);
                dto.setChartType((String) result[23]);
                dto.setPchartFracDef(!isNull(result[24]) ? new BigDecimal(((Number) result[24]).toString()) : null);
                dto.setPchartPlotLcl((String) result[25]);
                dto.setChartSubtype((String) result[26]);
                dto.setModLinkFrom((String) result[27]);
                dto.setAttachmentGrp(!isNull(result[28]) ? Long.parseLong(((Number) result[28]).toString()) : null);
                dto.setBusinessUnit((String) result[29]);
                dto.setStepOrder(!isNull(result[30]) ? Long.parseLong(((Number) result[30]).toString()) : null);
                dto.setSubStepOrder(!isNull(result[31]) ? Long.parseLong(((Number) result[31]).toString()) : null);
                dto.setSpcCriteriaPk(Long.parseLong(((Number) result[32]).toString()));
                dto.setSpcCriteriaExtPk(Long.parseLong(((Number) result[33]).toString()));
                dto.setCritType(!isNull(result[34]) ? result[34].toString() : null);
                dto.setMethod((String) result[35]);
                response.add(dto);
            }
            return response;
        } else {
            return new ArrayList<>();
        }

    }

    public List<SpcCriteria> listCriteria(List<String> businessUnits, Long critSn, String partNumber, String partRevision, String operationCode, String critCode, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCriteria> criteria = builder.createQuery(SpcCriteria.class);
        Root<SpcCriteria> root = criteria.from(SpcCriteria.class);
        final List<Predicate> predicates = new ArrayList<>(6);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if (!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (!isNullorEmpty(partNumber)) {
            if (partNumber.contains("%") || partNumber.contains("_")) {
                predicates.add(builder.like(root.get("partNumber"), partNumber));
            } else {
                predicates.add(builder.equal(root.get("partNumber"), partNumber));
            }
        }
        if (!isNullorEmpty(partRevision)) {
            if (partRevision.contains("%") || partRevision.contains("_")) {
                predicates.add(builder.like(root.get("partRevision"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("partRevision"), partRevision));
            }
        }
        if (!isNullorEmpty(operationCode)) {
            if (operationCode.contains("%") || operationCode.contains("_")) {
                predicates.add(builder.like(root.get("operationCode"), partRevision));
            } else {
                predicates.add(builder.equal(root.get("operationCode"), partRevision));
            }
        }
        if (!isNullorEmpty(critCode)) {
            if (critCode.contains("%") || critCode.contains("_")) {
                predicates.add(builder.like(root.get("critCode"), critCode));
            } else {
                predicates.add(builder.equal(root.get("critCode"), critCode));
            }
        }
        if (isNull(count)) {
            criteria.orderBy(builder.asc(root.get("displayOrder")), builder.asc(root.get("critRev")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            return session.createQuery(criteria).getResultList();
        } else {
            criteria.orderBy(builder.desc(root.get("displayOrder")), builder.desc(root.get("critRev")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            Query query = session.createQuery(criteria);
            query.setMaxResults(count);
            List<SpcCriteria> results = query.getResultList();
            Collections.reverse(results);
            return results;
        }
    }

    public List<SpcNumResult> listNumResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcNumResult> criteria = builder.createQuery(SpcNumResult.class);
        Root<SpcNumResult> root = criteria.from(SpcNumResult.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if (!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if (!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("resultCounter")));
        } else {
            criteria.orderBy(builder.asc(root.get("resultCounter")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if (!isNull(count)) {
            query.setMaxResults(count);
            List<SpcNumResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }

    public List<SpcResult> listResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcResult> criteria = builder.createQuery(SpcResult.class);
        Root<SpcResult> root = criteria.from(SpcResult.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if (!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if (!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("resultId")));
        } else {
            criteria.orderBy(builder.asc(root.get("resultId")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if (!isNull(count)) {
            query.setMaxResults(count);
            List<SpcResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }

    public List<SpcWecoResult> listWecoResults(String businessUnit, Long sessionSn, Long critSn, Integer count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcWecoResult> criteria = builder.createQuery(SpcWecoResult.class);
        Root<SpcWecoResult> root = criteria.from(SpcWecoResult.class);
        final List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        if (!isNull(sessionSn)) {
            predicates.add(builder.equal(root.get("sessionSn"), sessionSn));
        }
        if (!isNull(critSn)) {
            predicates.add(builder.equal(root.get("critSn"), critSn));
        }
        if (!isNull(count)) {
            criteria.orderBy(builder.desc(root.get("resultId")));
        } else {
            criteria.orderBy(builder.asc(root.get("resultId")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        Query query = session.createQuery(criteria);
        if (!isNull(count)) {
            query.setMaxResults(count);
            List<SpcWecoResult> results = query.getResultList();
            Collections.reverse(results);
            return results;
        } else {
            return query.getResultList();
        }
    }

    public List<SpcPointDTO> listPoints(List<String> businessUnits, SpcPointListRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        String eitherOr;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            eitherOr = "NVL";
        } else {
            eitherOr = "ISNULL";
        }
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT\n");
        sb.append("       S.SESSION_SN AS SESSION_SN,\n");
        sb.append("       N.CRIT_SN AS CRIT_SN,\n");
        sb.append("       S.WORK_ORDER AS WORK_ORDER,\n");
        sb.append("       S.OPERATION_CODE AS OPERATION_CODE,\n");
        sb.append("       S.PART_NUMBER AS PART_NUMBER,\n");
        sb.append("       S.PART_REVISION AS PART_REVISION,\n");
        sb.append("       S.EMPLOYEE AS EMPLOYEE,\n");
        sb.append("       S.MACHINE AS MACHINE,\n");
        sb.append("       S.BUSINESS_UNIT AS BUSINESS_UNIT,\n");
        sb.append("       S.SESSION_DATE AS SESSION_DATE,\n");
        sb.append("       S.MTSN AS MTSN,\n");
        sb.append("       S.MOD_LINK_SN AS MOD_LINK_SN,\n");
        sb.append("       S.MOD_LINK_FROM AS MOD_LINK_FROM,\n");
        sb.append("       X.STEP_ORDER AS STEP_ORDER,\n");
        sb.append("       X.STEP_ORDER_SUB AS STEP_ORDER_SUB,\n");
        sb.append("       C.CRIT_CODE AS CRIT_CODE1,\n");
        sb.append("       " + eitherOr + "(C.CRIT_DESC, CC.CRIT_DESC) AS CRIT_DESC,\n");
        sb.append("       I.PART_DESC AS PART_DESC,\n");
        sb.append("       RI.RECEIVER_NUM AS RECEIVER_NUM,\n");
        sb.append("       A.FIRSTNAME AS FIRSTNAME,\n");
        sb.append("       A.LASTNAME AS LASTNAME,\n");
        sb.append("       " + eitherOr + "(C.AQL, CC.AQL) AS AQL,\n");
        sb.append("       " + eitherOr + "(C.CRIT_DATE, CC.CRIT_DATE) AS CRIT_DATE,\n");
        sb.append("       " + eitherOr + "(C.WHO_MODIFIED, CC.WHO_MODIFIED) AS WHO_MODIFIED,\n");
        sb.append("       " + eitherOr + "(C.SAMPLE_SIZE, CC.SAMPLE_SIZE) AS SAMPLE_SIZE,\n");
        sb.append("       " + eitherOr + "(C.SPEC_MIN, CC.SPEC_MIN) AS SPEC_MIN,\n");
        sb.append("       " + eitherOr + "(C.TARGET, CC.TARGET) AS TARGET,\n");
        sb.append("       " + eitherOr + "(C.SPEC_MAX, CC.SPEC_MAX) AS SPEC_MAX,\n");
        sb.append("       " + eitherOr + "(C.UNITS2, CC.UNITS2) AS UNITS2,\n");
        sb.append("       " + eitherOr + "(C.DISPLAY_ORDER, CC.DISPLAY_ORDER) AS DISPLAY_ORDER,\n");
        sb.append("       " + eitherOr + "(C.INST_MTSN, CC.INST_MTSN) AS INST_MTSN,\n");
        sb.append("       " + eitherOr + "(C.NUM_SUBGROUPS, CC.NUM_SUBGROUPS) AS NUM_SUBGROUPS,\n");
        sb.append("       " + eitherOr + "(C.CHART_LIMIT_STYLE, CC.CHART_LIMIT_STYLE) AS CHART_LIMIT_STYLE,\n");
        sb.append("       " + eitherOr + "(C.CHART_TYPE, CC.CHART_TYPE) AS CHART_TYPE,\n");
        sb.append("       " + eitherOr + "(C.PCHART_FRAC_DEF, CC.PCHART_FRAC_DEF) AS PCHART_FRAC_DEF,\n");
        sb.append("       " + eitherOr + "(C.PCHART_PLOT_LCL, CC.PCHART_PLOT_LCL) AS PCHART_PLOT_LCL,\n");
        sb.append("       " + eitherOr + "(C.CHART_SUBTYPE, CC.CHART_SUBTYPE) AS CHART_SUBTYPE,\n");
        sb.append("       " + eitherOr + "(C.ATTACHMENT_GRP, CC.ATTACHMENT_GRP) AS ATTACHMENT_GRP,\n");
        sb.append("       N.MEASURE AS MEASURE,\n");
        sb.append("       N.DATE_MODIFIED AS DATE_MODIFIED,\n");
        sb.append("       N.RESULT_COUNTER AS RESULT_COUNTER,\n");
        sb.append("       CC.CRIT_CODE AS CRIT_CODE2,\n");
        sb.append("       S.WORK_CENTER AS WORK_CENTER \n");
        sb.append("FROM SPC_NUM_RESULT N LEFT JOIN SPC_SESSION S ON N.SESSION_SN = S.SESSION_SN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN SPC_CRITERIA C ON N.CRIT_SN = C.CRIT_SN AND N.BUSINESS_UNIT = C.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN SPC_COMM_CRIT CC ON N.CRIT_SN = CC.CRIT_SN AND N.BUSINESS_UNIT = CC.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN SPC_CRITERIA_EXT X ON N.CRIT_SN = X.CRIT_SN AND S.BUSINESS_UNIT = X.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN RI_RECORD RI ON S.MOD_LINK_SN = RI.RISN AND S.MOD_LINK_FROM = 'RI' AND S.BUSINESS_UNIT = RI.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN G_ITEM_MASTER I ON S.PART_NUMBER = I.PART_NUMBER AND S.BUSINESS_UNIT = I.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN AC_IDS A ON S.EMPLOYEE = A.LOGINID\n");
        sb.append("WHERE S.BUSINESS_UNIT IN (:businessUnits)\n");
        if (!isNull(request.getSessionSn())) {
            sb.append("      AND S.SESSION_SN = :sessionSn\n");
        }
        if (request.getCritSn() != null && !request.getCritSn().isEmpty()) {
            sb.append("      AND N.CRIT_SN IN (:critSn)\n");
        }
        if (!isNullorEmpty(request.getWorkOrder())) {
            if (request.getWorkOrder().contains("%") || request.getWorkOrder().contains("_")) {
                sb.append("      AND S.WORK_ORDER LIKE :workOrder\n");
            } else {
                sb.append("      AND S.WORK_ORDER = :workOrder\n");
            }
        }
        if (!isNullorEmpty(request.getReceiverNum())) {
            if (request.getReceiverNum().contains("%") || request.getReceiverNum().contains("_")) {
                sb.append("      AND RI.RECEIVER_NUM LIKE :receiverNum\n");
            } else {
                sb.append("      AND RI.RECEIVER_NUM = :receiverNum\n");
            }
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sb.append("      AND S.PART_NUMBER LIKE :partNumber\n");
            } else {
                sb.append("      AND S.PART_NUMBER = :partNumber\n");
            }
        }
        if (!isNullorEmpty(request.getPartRevision())) {
            if (request.getPartRevision().contains("%") || request.getPartRevision().contains("_")) {
                sb.append("      AND S.PART_REVISION LIKE :partRevision\n");
            } else {
                sb.append("      AND S.PART_REVISION = :partRevision\n");
            }
        }
        if (!isNullorEmpty(request.getOperationCode())) {
            if (request.getOperationCode().contains("%") || request.getOperationCode().contains("_")) {
                sb.append("      AND S.OPERATION_CODE LIKE :operationCode\n");
            } else {
                sb.append("      AND S.OPERATION_CODE = :operationCode\n");
            }
        }
        if (!isNullorEmpty(request.getMachine())) {
            if (request.getMachine().contains("%") || request.getMachine().contains("_")) {
                sb.append("      AND S.MACHINE LIKE :machine\n");
            } else {
                sb.append("      AND S.MACHINE = :machine\n");
            }
        }
        Date maxDate = new Date("12/31/9999");
        if (!isNull(request.getSessionDate())) {
            sb.append("      AND S.SESSION_DATE >= :sessionDateFrom\n");
            if (maxDate.compareTo(request.getSessionDate()) > 0) {
                sb.append("      AND S.SESSION_DATE < :sessionDateTo\n");
            }
        }
        if (!isNull(request.getShowSessionUptoDate())) {
            sb.append("      AND S.SESSION_DATE <= :showSessionUptoDate\n");
        }
        if (!isNullorEmpty(request.getEmployee())) {
            if (request.getEmployee().contains("%") || request.getEmployee().contains("_")) {
                sb.append("      AND S.EMPLOYEE LIKE :employee\n");
            } else {
                sb.append("      AND S.EMPLOYEE = :employee\n");
            }
        }
        if (!isNull(request.getStepOrder())) {
            sb.append("      AND X.STEP_ORDER = :stepOrder\n");
        }
        if (!isNull(request.getStepOrderSub())) {
            sb.append("      AND X.STEP_ORDER_SUB = :stepOrderSub\n");
        }
        if (!isNullorEmpty(request.getCritCode())) {
            if (request.getCritCode().contains("%") || request.getCritCode().contains("_")) {
                sb.append("      AND C.CRIT_CODE LIKE :critCode OR CC.CRIT_CODE LIKE :critCode\n");
            } else {
                sb.append("      AND C.CRIT_CODE = :critCode OR CC.CRIT_CODE = :critCode\n");
            }
        }
        sb.append("ORDER BY S.SPC_SESSION_PK ASC, N.RESULT_COUNTER ASC, N.SPC_NUM_RESULT_PK ASC\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        if (!isNull(request.getSessionSn())) {
            query.setParameter("sessionSn", request.getSessionSn());
        }
        if (request.getCritSn() != null && !request.getCritSn().isEmpty()) {
            query.setParameter("critSn", request.getCritSn());
        }
        if (!isNullorEmpty(request.getWorkOrder())) {
            query.setParameter("workOrder", request.getWorkOrder());
        }
        if (!isNullorEmpty(request.getReceiverNum())) {
            query.setParameter("receiverNum", request.getReceiverNum());
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if (!isNullorEmpty(request.getPartRevision())) {
            query.setParameter("partRevision", request.getPartRevision());
        }
        if (!isNullorEmpty(request.getOperationCode())) {
            query.setParameter("operationCode", request.getOperationCode());
        }
        if (!isNullorEmpty(request.getMachine())) {
            query.setParameter("machine", request.getMachine());
        }
        if (!isNull(request.getSessionDate())) {
            query.setParameter("sessionDateFrom", request.getSessionDate());
            if (maxDate.compareTo(request.getSessionDate()) > 0) {
                query.setParameter("sessionDateTo", dateUtils.addDay(request.getSessionDate(), 1));
            }
        }
        if (!isNullorEmpty(request.getEmployee())) {
            query.setParameter("employee", request.getEmployee());
        }
        if (!isNull(request.getStepOrder())) {
            query.setParameter("stepOrder", request.getStepOrder());
        }
        if (!isNull(request.getStepOrderSub())) {
            query.setParameter("stepOrderSub", request.getStepOrderSub());
        }
        if (!isNullorEmpty(request.getCritCode())) {
            query.setParameter("critCode", request.getCritCode());
        }
        if (!isNull(request.getShowSessionUptoDate())) {
            query.setParameter("showSessionUptoDate", request.getShowSessionUptoDate());
        }
        List<Object[]> results = query.list();
        List<SpcPointDTO> response = new ArrayList<>();
        if (!isNull(results) && !results.isEmpty()) {
            for (Object[] result : results) {
                SpcPointDTO dto = new SpcPointDTO();
                dto.setSessionSn(Long.parseLong(((Number) result[0]).toString()));
                dto.setCritSn(Long.parseLong(((Number) result[1]).toString()));
                dto.setWorkOrder((String) result[2]);
                dto.setOperationCode((String) result[3]);
                dto.setPartNumber((String) result[4]);
                dto.setPartRevision((String) result[5]);
                dto.setEmployee((String) result[6]);
                dto.setMachine((String) result[7]);
                dto.setBusinessUnit((String) result[8]);
                dto.setSessionDate((Date) result[9]);
                dto.setMtsn(!isNull(result[10]) ? Long.parseLong(((Number) result[10]).toString()) : null);
                dto.setModLinkSn(!isNull(result[11]) ? Long.parseLong(((Number) result[11]).toString()) : null);
                dto.setModLinkFrom((String) result[12]);
                dto.setStepOrder(!isNull(result[13]) ? Long.parseLong(((Number) result[13]).toString()) : null);
                dto.setStepOrderSub(!isNull(result[14]) ? Long.parseLong(((Number) result[14]).toString()) : null);
                dto.setCritCode((String) result[15]);
                dto.setCritDesc((String) result[16]);
                dto.setPartDesc((String) result[17]);
                dto.setReceiverNum((String) result[18]);
                if (!isNull(result[19]) && !isNull(result[20])) {
                    dto.setEmployeeName((String) result[19] + " " + (String) result[20]);
                } else if (!isNull(result[19])) {
                    dto.setEmployeeName((String) result[19]);
                } else if (!isNull(result[20])) {
                    dto.setEmployeeName((String) result[20]);
                } else {
                    dto.setEmployeeName("");
                }
                dto.setAql(!isNull(result[21]) ? new BigDecimal(((Number) result[21]).toString()) : null);
                dto.setCritDate((Date) result[22]);
                dto.setWhoModified((String) result[23]);
                dto.setSampleSize(!isNull(result[24]) ? Long.parseLong(((Number) result[24]).toString()) : null);
                dto.setSpecMin(!isNull(result[25]) ? new BigDecimal(((Number) result[25]).toString()) : null);
                dto.setTarget(!isNull(result[26]) ? new BigDecimal(((Number) result[26]).toString()) : null);
                dto.setSpecMax(!isNull(result[27]) ? new BigDecimal(((Number) result[27]).toString()) : null);
                dto.setUnits2((String) result[28]);
                dto.setDisplayOrder(!isNull(result[29]) ? Long.parseLong(((Number) result[29]).toString()) : null);
                dto.setInstMtsn(!isNull(result[30]) ? Long.parseLong(((Number) result[30]).toString()) : null);
                dto.setNumSubgroups(!isNull(result[31]) ? Long.parseLong(((Number) result[31]).toString()) : null);
                dto.setChartLimitStyle((String) result[32]);
                dto.setChartType((String) result[33]);
                dto.setPchartFracDef(!isNull(result[34]) ? new BigDecimal(((Number) result[34]).toString()) : null);
                dto.setPchartPlotLcl((String) result[35]);
                dto.setChartSubtype((String) result[36]);
                dto.setAttachmentGrp(!isNull(result[37]) ? Long.parseLong(((Number) result[37]).toString()) : null);
                dto.setMeasure(!isNull(result[38]) ? new BigDecimal(((Number) result[38]).toString()) : null);
                dto.setDateModified((Date) result[39]);
                dto.setResultCounter(!isNull(result[40]) ? Long.parseLong(((Number) result[40]).toString()) : null);
                if(isNull(dto.getCritCode())) {
                    dto.setCritCode((String) result[41]);
                }
                dto.setWorkCenter((String) result[42]);
                response.add(dto);
            }
            return response;
        } else {
            return new ArrayList<>();
        }
    }

    public List<SpcSubgroupDTO> listSubgroups(List<String> businessUnits, SpcSubgroupListRequestDTO request, int limit) {
        Session session = sessionFactory.getCurrentSession();
        String eitherOr;
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            eitherOr = "NVL";
        } else {
            eitherOr = "ISNULL";
        }
        StringBuffer sb = new StringBuffer(2048);
        sb.append("SELECT\n");
        sb.append("       S.SESSION_SN AS SESSION_SN,\n");
        sb.append("       R.CRIT_SN AS CRIT_SN,\n");
        sb.append("       S.WORK_ORDER AS WORK_ORDER,\n");
        sb.append("       S.OPERATION_CODE AS OPERATION_CODE,\n");
        sb.append("       S.PART_NUMBER AS PART_NUMBER,\n");
        sb.append("       S.PART_REVISION AS PART_REVISION,\n");
        sb.append("       S.EMPLOYEE AS EMPLOYEE,\n");
        sb.append("       S.MACHINE AS MACHINE,\n");
        sb.append("       R.CRIT_REV AS CRIT_REV,\n");
        sb.append("       R.CRIT_TYPE AS CRIT_TYPE,\n");
        sb.append("       R.XBAR AS XBAR,\n");
        sb.append("       R.RANGE AS RANGE,\n");
        sb.append("       R.RUCL AS RUCL,\n");
        sb.append("       R.RLCL AS RLCL,\n");
        sb.append("       R.CL_METHOD AS CL_METHOD,\n");
        sb.append("       R.XCLUDE AS XCLUDE,\n");
        sb.append("       R.RESULT_MTSN AS RESULT_MTSN,\n");
        sb.append("       R.REVISION_DATE AS REVISION_DATE,\n");
        sb.append("       R.MIN_MEASURE AS MIN_MEASURE,\n");
        sb.append("       R.MAX_MEASURE AS MAX_MEASURE,\n");
        sb.append("       R.XUCL AS XUCL,\n");
        sb.append("       R.XLCL AS XLCL,\n");
        sb.append("       R.RESULT_ID AS RESULT_ID,\n");
        sb.append("       S.BUSINESS_UNIT AS BUSINESS_UNIT,\n");
        sb.append("       R.CP_CL_CALC AS CP_CL_CALC,\n");
        sb.append("       R.CPK_CL_CALC AS CPK_CL_CALC,\n");
        sb.append("       R.XBAR_BAR AS XBAR_BAR,\n");
        sb.append("       R.R_BAR AS R_BAR,\n");
        sb.append("       WR.XBAR_1_OUTSIDE_ZONE_A AS XBAR_1_OUTSIDE_ZONE_A,\n");
        sb.append("       WR.XBAR_2_OF_3_SUCC_IN_ZONE_A AS XBAR_2_OF_3_SUCC_IN_ZONE_A,\n");
        sb.append("       WR.XBAR_4_OF_5_SUCC_IN_ZONE_B AS XBAR_4_OF_5_SUCC_IN_ZONE_B,\n");
        sb.append("       WR.XBAR_8_SUCC_IN_ZONE_C AS XBAR_8_SUCC_IN_ZONE_C,\n");
        sb.append("       WR.XBAR_6_CONS_TREND AS XBAR_6_CONS_TREND,\n");
        sb.append("       WR.XBAR_14_CONS_ALT AS XBAR_14_CONS_ALT,\n");
        sb.append("       WR.XBAR_8_CONS_NOT_IN_ZONE_C AS XBAR_8_CONS_NOT_IN_ZONE_C,\n");
        sb.append("       WR.XBAR_15_CONS_IN_ZONE_C AS XBAR_15_CONS_IN_ZONE_C,\n");
        sb.append("       WR.RANGE_1_OUTSIDE_ZONE_A AS RANGE_1_OUTSIDE_ZONE_A,\n");
        sb.append("       WR.RANGE_2_OF_3_SUCC_IN_ZONE_A AS RANGE_2_OF_3_SUCC_IN_ZONE_A,\n");
        sb.append("       WR.RANGE_4_OF_5_SUCC_IN_ZONE_B AS RANGE_4_OF_5_SUCC_IN_ZONE_B,\n");
        sb.append("       WR.RANGE_8_SUCC_IN_ZONE_C AS RANGE_8_SUCC_IN_ZONE_C,\n");
        sb.append("       WR.RANGE_6_CONS_TREND AS RANGE_6_CONS_TREND,\n");
        sb.append("       WR.RANGE_14_CONS_ALT AS RANGE_14_CONS_ALT,\n");
        sb.append("       WR.RANGE_8_CONS_NOT_IN_ZONE_C AS RANGE_8_CONS_NOT_IN_ZONE_C,\n");
        sb.append("       WR.RANGE_15_CONS_IN_ZONE_C AS RANGE_15_CONS_IN_ZONE_C,\n");
        sb.append("       S.SESSION_DATE AS SESSION_DATE,\n");
        sb.append("       S.MTSN AS MTSN,\n");
        sb.append("       S.MOD_LINK_SN AS MOD_LINK_SN,\n");
        sb.append("       S.MOD_LINK_FROM AS MOD_LINK_FROM,\n");
        sb.append("       X.STEP_ORDER AS STEP_ORDER,\n");
        sb.append("       X.STEP_ORDER_SUB AS STEP_ORDER_SUB,\n");
        sb.append("       C.CRIT_CODE AS CRIT_CODE1,\n");
        sb.append("       " + eitherOr + "(C.CRIT_DESC, CC.CRIT_DESC) AS CRIT_DESC,\n");
        sb.append("       I.PART_DESC AS PART_DESC,\n");
        sb.append("       RI.RECEIVER_NUM AS RECEIVER_NUM,\n");
        sb.append("       A.FIRSTNAME AS FIRSTNAME,\n");
        sb.append("       A.LASTNAME AS LASTNAME,\n");
        sb.append("       " + eitherOr + "(C.AQL, CC.AQL) AS AQL,\n");
        sb.append("       " + eitherOr + "(C.CRIT_DATE, CC.CRIT_DATE) AS CRIT_DATE,\n");
        sb.append("       " + eitherOr + "(C.WHO_MODIFIED, CC.WHO_MODIFIED) AS WHO_MODIFIED,\n");
        sb.append("       " + eitherOr + "(C.SAMPLE_SIZE, CC.SAMPLE_SIZE) AS SAMPLE_SIZE,\n");
        sb.append("       " + eitherOr + "(C.SPEC_MIN, CC.SPEC_MIN) AS SPEC_MIN,\n");
        sb.append("       " + eitherOr + "(C.TARGET, CC.TARGET) AS TARGET,\n");
        sb.append("       " + eitherOr + "(C.SPEC_MAX, CC.SPEC_MAX) AS SPEC_MAX,\n");
        sb.append("       " + eitherOr + "(C.UNITS2, CC.UNITS2) AS UNITS2,\n");
        sb.append("       " + eitherOr + "(C.DISPLAY_ORDER, CC.DISPLAY_ORDER) AS DISPLAY_ORDER,\n");
        sb.append("       " + eitherOr + "(C.INST_MTSN, CC.INST_MTSN) AS INST_MTSN,\n");
        sb.append("       " + eitherOr + "(C.NUM_SUBGROUPS, CC.NUM_SUBGROUPS) AS NUM_SUBGROUPS,\n");
        sb.append("       " + eitherOr + "(C.CHART_LIMIT_STYLE, CC.CHART_LIMIT_STYLE) AS CHART_LIMIT_STYLE,\n");
        sb.append("       " + eitherOr + "(C.CHART_TYPE, CC.CHART_TYPE) AS CHART_TYPE,\n");
        sb.append("       " + eitherOr + "(C.PCHART_FRAC_DEF, CC.PCHART_FRAC_DEF) AS PCHART_FRAC_DEF,\n");
        sb.append("       " + eitherOr + "(C.PCHART_PLOT_LCL, CC.PCHART_PLOT_LCL) AS PCHART_PLOT_LCL,\n");
        sb.append("       " + eitherOr + "(C.CHART_SUBTYPE, CC.CHART_SUBTYPE) AS CHART_SUBTYPE,\n");
        sb.append("       " + eitherOr + "(C.ATTACHMENT_GRP, CC.ATTACHMENT_GRP) AS ATTACHMENT_GRP, \n");
        sb.append("       WR.XBAR_9_SUCC_IN_ZONE_C AS XBAR_9_SUCC_IN_ZONE_C, \n");
        sb.append("       WR.RANGE_9_SUCC_IN_ZONE_C AS RANGE_9_SUCC_IN_ZONE_C, \n");
        sb.append("       CC.CRIT_CODE AS CRIT_CODE2, \n");
        sb.append("       S.WORK_CENTER AS WORK_CENTER\n");
        sb.append("FROM SPC_SESSION S LEFT JOIN SPC_RESULT R ON\n");
        sb.append("         S.BUSINESS_UNIT = R.BUSINESS_UNIT\n");
        sb.append("     AND S.SESSION_SN = R.SESSION_SN\n");
        sb.append("     LEFT JOIN SPC_WECO_RESULT WR ON\n");
        sb.append("         S.BUSINESS_UNIT = WR.BUSINESS_UNIT\n");
        sb.append("     AND S.SESSION_SN = WR.SESSION_SN\n");
        sb.append("     AND R.CRIT_SN = WR.CRIT_SN\n");
        sb.append("     AND R.RESULT_ID = WR.RESULT_ID\n");
        sb.append("     LEFT JOIN SPC_CRITERIA C ON S.BUSINESS_UNIT = C.BUSINESS_UNIT AND R.CRIT_SN = C.CRIT_SN\n");
        sb.append("     LEFT JOIN SPC_COMM_CRIT CC ON S.BUSINESS_UNIT = CC.BUSINESS_UNIT AND R.CRIT_SN = CC.CRIT_SN\n");
        sb.append("     LEFT JOIN SPC_CRITERIA_EXT X ON S.BUSINESS_UNIT = X.BUSINESS_UNIT AND R.CRIT_SN = X.CRIT_SN\n");
        sb.append("     LEFT JOIN RI_RECORD RI ON S.MOD_LINK_SN = RI.RISN AND S.MOD_LINK_FROM = 'RI' AND S.BUSINESS_UNIT = RI.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN G_ITEM_MASTER I ON S.PART_NUMBER = I.PART_NUMBER AND S.BUSINESS_UNIT = I.BUSINESS_UNIT\n");
        sb.append("     LEFT JOIN AC_IDS A ON S.EMPLOYEE = A.LOGINID\n");
        sb.append("WHERE S.BUSINESS_UNIT IN (:businessUnits)\n");
        if (!isNull(request.getSessionSn())) {
            sb.append("      AND S.SESSION_SN = :sessionSn\n");
        }
        if (request.getCritSn() != null && !request.getCritSn().isEmpty()) {
            sb.append("      AND R.CRIT_SN IN (:critSn)\n");
        }
        if (!isNullorEmpty(request.getWorkOrder())) {
            if (request.getWorkOrder().contains("%") || request.getWorkOrder().contains("_")) {
                if (!"%".equals(request.getWorkOrder())) {
                    sb.append("      AND S.WORK_ORDER LIKE :workOrder\n");
                }
            } else {
                sb.append("      AND S.WORK_ORDER = :workOrder\n");
            }
        }
        if (!isNullorEmpty(request.getReceiverNum())) {
            if (request.getReceiverNum().contains("%") || request.getReceiverNum().contains("_")) {
                sb.append("      AND RI.RECEIVER_NUM LIKE :receiverNum\n");
            } else {
                sb.append("      AND RI.RECEIVER_NUM = :receiverNum\n");
            }
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sb.append("      AND S.PART_NUMBER LIKE :partNumber\n");
            } else {
                sb.append("      AND S.PART_NUMBER = :partNumber\n");
            }
        }
        if (!isNullorEmpty(request.getPartRevision())) {
            if (request.getPartRevision().contains("%") || request.getPartRevision().contains("_")) {
                sb.append("      AND S.PART_REVISION LIKE :partRevision\n");
            } else {
                sb.append("      AND S.PART_REVISION = :partRevision\n");
            }
        }
        if (!isNullorEmpty(request.getOperationCode())) {
            if (request.getOperationCode().contains("%") || request.getOperationCode().contains("_")) {
                sb.append("      AND S.OPERATION_CODE LIKE :operationCode\n");
            } else {
                sb.append("      AND S.OPERATION_CODE = :operationCode\n");
            }
        }
        if (!isNullorEmpty(request.getMachine())) {
            if (request.getMachine().contains("%") || request.getMachine().contains("_")) {
                sb.append("      AND S.MACHINE LIKE :machine\n");
            } else {
                sb.append("      AND S.MACHINE = :machine\n");
            }
        }
        Date maxDate = new Date("12/31/9999");
        if (!isNull(request.getSessionDate())) {
            sb.append("      AND S.SESSION_DATE >= :sessionDateFrom\n");
            if (maxDate.compareTo(request.getSessionDate()) > 0) {
                sb.append("      AND S.SESSION_DATE < :sessionDateTo\n");
            }
        }
        if (!isNull(request.getShowSessionUptoDate())) {
            sb.append("      AND S.SESSION_DATE <= :showSessionUptoDate\n");
        }
        if (!isNullorEmpty(request.getEmployee())) {
            if (request.getEmployee().contains("%") || request.getEmployee().contains("_")) {
                sb.append("      AND S.EMPLOYEE LIKE :employee\n");
            } else {
                sb.append("      AND S.EMPLOYEE = :employee\n");
            }
        }
        if (!isNull(request.getStepOrder())) {
            sb.append("      AND X.STEP_ORDER = :stepOrder\n");
        }
        if (!isNull(request.getStepOrderSub())) {
            sb.append("      AND X.STEP_ORDER_SUB = :stepOrderSub\n");
        }
        if (!isNullorEmpty(request.getWorkCenter())) {
            if (request.getWorkCenter().contains("%") || request.getWorkCenter().contains("_")) {
                sb.append("      AND S.WORK_CENTER LIKE :workCenter\n");
            } else {
                sb.append("      AND S.WORK_CENTER = :workCenter\n");
            }
        }
        sb.append("ORDER BY R.RESULT_ID\n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        if (!isNull(request.getSessionSn())) {
            query.setParameter("sessionSn", request.getSessionSn());
        }
        if (request.getCritSn() != null && !request.getCritSn().isEmpty()) {
            query.setParameter("critSn", request.getCritSn());
        }
        if (!isNullorEmpty(request.getWorkOrder()) && !"%".equals(request.getWorkOrder())) {
            query.setParameter("workOrder", request.getWorkOrder());
        }
        if (!isNullorEmpty(request.getReceiverNum())) {
            query.setParameter("receiverNum", request.getReceiverNum());
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if (!isNullorEmpty(request.getPartRevision())) {
            query.setParameter("partRevision", request.getPartRevision());
        }
        if (!isNullorEmpty(request.getOperationCode())) {
            query.setParameter("operationCode", request.getOperationCode());
        }
        if (!isNullorEmpty(request.getMachine())) {
            query.setParameter("machine", request.getMachine());
        }
        if (!isNull(request.getSessionDate())) {
            query.setParameter("sessionDateFrom", request.getSessionDate());
            if (maxDate.compareTo(request.getSessionDate()) > 0) {
                query.setParameter("sessionDateTo", dateUtils.addDay(request.getSessionDate(), 1));
            }
        }
        if (!isNullorEmpty(request.getEmployee())) {
            query.setParameter("employee", request.getEmployee());
        }
        if (!isNull(request.getStepOrder())) {
            query.setParameter("stepOrder", request.getStepOrder());
        }
        if (!isNull(request.getStepOrderSub())) {
            query.setParameter("stepOrderSub", request.getStepOrderSub());
        }
        if (!isNullorEmpty(request.getWorkCenter())) {
            query.setParameter("workCenter", request.getWorkCenter());
        }
        if (!isNull(request.getShowSessionUptoDate())) {
            query.setParameter("showSessionUptoDate", request.getShowSessionUptoDate());
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        
        List<Object[]> results = query.list();
        List<SpcSubgroupDTO> response = new ArrayList<>();
        if (!isNull(results) && !results.isEmpty()) {
            for (Object[] result : results) {
                SpcSubgroupDTO dto = new SpcSubgroupDTO();
                dto.setSessionSn(Long.parseLong(((Number) result[0]).toString()));
                if(isNull(result[1])) {
                    continue;
                }
                dto.setCritSn(Long.parseLong(((Number) result[1]).toString()));
                dto.setWorkOrder((String) result[2]);
                dto.setOperationCode((String) result[3]);
                dto.setPartNumber((String) result[4]);
                dto.setPartRevision((String) result[5]);
                dto.setEmployee((String) result[6]);
                dto.setMachine((String) result[7]);
                dto.setCritRev(!isNull(result[8]) ? Long.parseLong(((Number) result[8]).toString()) : null);
                dto.setCritType((String) result[9]);
                dto.setXbar(!isNull(result[10]) ? new BigDecimal(((Number) result[10]).toString()) : null);
                dto.setRange(!isNull(result[11]) ? new BigDecimal(((Number) result[11]).toString()) : null);
                dto.setRucl(!isNull(result[12]) ? new BigDecimal(((Number) result[12]).toString()) : null);
                dto.setRlcl(!isNull(result[13]) ? new BigDecimal(((Number) result[13]).toString()) : null);
                dto.setClMethod((String) result[14]);
                dto.setXclude((String) result[15]);
                dto.setResultMtsn(!isNull(result[16]) ? Long.parseLong(((Number) result[16]).toString()) : null);
                dto.setRevisionDate((Date) result[17]);
                dto.setMinMeasure(!isNull(result[18]) ? new BigDecimal(((Number) result[18]).toString()) : null);
                dto.setMaxMeasure(!isNull(result[19]) ? new BigDecimal(((Number) result[19]).toString()) : null);
                dto.setXucl(!isNull(result[20]) ? new BigDecimal(((Number) result[20]).toString()) : null);
                dto.setXlcl(!isNull(result[21]) ? new BigDecimal(((Number) result[21]).toString()) : null);
                dto.setResultId(!isNull(result[22]) ? Long.parseLong(((Number) result[22]).toString()) : null);
                dto.setBusinessUnit((String) result[23]);
                dto.setCpClCalc(!isNull(result[24]) ? new BigDecimal(((Number) result[24]).toString()) : null);
                dto.setCpkClCalc(!isNull(result[25]) ? new BigDecimal(((Number) result[25]).toString()) : null);
                dto.setXbarBar(!isNull(result[26]) ? new BigDecimal(((Number) result[26]).toString()) : null);
                dto.setRBar(!isNull(result[27]) ? new BigDecimal(((Number) result[27]).toString()) : null);
                dto.setXbar1OutsideZoneA((String) result[28]);
                dto.setXbar2Of3SuccInZoneA((String) result[29]);
                dto.setXbar4Of5SuccInZoneB((String) result[30]);
                dto.setXbar8SuccInZoneC((String) result[31]);
                dto.setXbar6ConsTrend((String) result[32]);
                dto.setXbar14ConsAlt((String) result[33]);
                dto.setXbar8ConsNotInZoneC((String) result[34]);
                dto.setXbar15ConsInZoneC((String) result[35]);
                dto.setRange1OutsideZoneA((String) result[36]);
                dto.setRange2Of3SuccInZoneA((String) result[37]);
                dto.setRange4Of5SuccInZoneB((String) result[38]);
                dto.setRange8SuccInZoneC((String) result[39]);
                dto.setRange6ConsTrend((String) result[40]);
                dto.setRange14ConsAlt((String) result[41]);
                dto.setRange8ConsNotInZoneC((String) result[42]);
                dto.setRange15ConsInZoneC((String) result[43]);
                dto.setSessionDate((Date) result[44]);
                dto.setMtsn(!isNull(result[45]) ? Long.parseLong(((Number) result[45]).toString()) : null);
                dto.setModLinkSn(!isNull(result[46]) ? Long.parseLong(((Number) result[46]).toString()) : null);
                dto.setModLinkFrom((String) result[47]);
                dto.setStepOrder(!isNull(result[48]) ? Long.parseLong(((Number) result[48]).toString()) : null);
                dto.setStepOrderSub(!isNull(result[49]) ? Long.parseLong(((Number) result[49]).toString()) : null);
                dto.setCritCode((String) result[50]);
                dto.setCritDesc((String) result[51]);
                dto.setPartDesc((String) result[52]);
                dto.setReceiverNum((String) result[53]);
                if (!isNull(result[54]) && !isNull(result[55])) {
                    dto.setEmployeeName((String) result[54] + " " + (String) result[55]);
                } else if (!isNull(result[54])) {
                    dto.setEmployeeName((String) result[54]);
                } else if (!isNull(result[55])) {
                    dto.setEmployeeName((String) result[55]);
                } else {
                    dto.setEmployeeName("");
                }
                dto.setAql(!isNull(result[56]) ? new BigDecimal(((Number) result[56]).toString()) : null);
                dto.setCritDate((Date) result[57]);
                dto.setWhoModified((String) result[58]);
                dto.setSampleSize(!isNull(result[59]) ? Long.parseLong(((Number) result[59]).toString()) : null);
                dto.setSpecMin(!isNull(result[60]) ? new BigDecimal(((Number) result[60]).toString()) : null);
                dto.setTarget(!isNull(result[61]) ? new BigDecimal(((Number) result[61]).toString()) : null);
                dto.setSpecMax(!isNull(result[62]) ? new BigDecimal(((Number) result[62]).toString()) : null);
                dto.setUnits2((String) result[63]);
                dto.setDisplayOrder(!isNull(result[64]) ? Long.parseLong(((Number) result[64]).toString()) : null);
                dto.setInstMtsn(!isNull(result[65]) ? Long.parseLong(((Number) result[65]).toString()) : null);
                dto.setNumSubgroups(!isNull(result[66]) ? Long.parseLong(((Number) result[66]).toString()) : null);
                dto.setChartLimitStyle((String) result[67]);
                dto.setChartType((String) result[68]);
                dto.setPchartFracDef(!isNull(result[69]) ? new BigDecimal(((Number) result[69]).toString()) : null);
                dto.setPchartPlotLcl((String) result[70]);
                dto.setChartSubtype((String) result[71]);
                dto.setAttachmentGrp(!isNull(result[72]) ? Long.parseLong(((Number) result[72]).toString()) : null);
                dto.setXbar9SuccInZoneC((String) result[73]);
                dto.setRange9SuccInZoneC((String) result[74]);
                if(isNull(dto.getCritCode())) {
                    dto.setCritCode((String) result[75]);
                }
                dto.setWorkCenter((String) result[76]);
                response.add(dto);
            }
            return response;
        } else {
            return new ArrayList<>();
        }
    }

    public int countResultsNumResults(String businessUnit, long critSn, Integer count) {
        List<SpcResult> results = listResults(businessUnit, null, critSn, count);
        int numResultCount = 0;
        for (SpcResult result : results) {
            numResultCount += countNumResults(businessUnit, result.getSessionSn(), result.getCritSn());
        }
        return numResultCount;
    }
    
    public SpcCommCrit getComCriteria(String businessUnit, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCommCrit> criteria = builder.createQuery(SpcCommCrit.class);
        Root<SpcCommCrit> root = criteria.from(SpcCommCrit.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("critSn"), critSn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcCommCrit> spcCriteria = session.createQuery(criteria).getResultList();
        if(!spcCriteria.isEmpty()) {
            return spcCriteria.get(0);
        } else {
            return null;
        }
    }
    
    @Transactional
    public List<SpcCommCrit> getComCriteria(String businessUnit, String critCode) {
        Session session = sessionFactory.getCurrentSession();
        return getComCriteria(session, businessUnit, critCode);
    }
    
    public List<SpcCommCrit> getComCriteria(Session session, String businessUnit, String critCode) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCommCrit> criteria = builder.createQuery(SpcCommCrit.class);
        Root<SpcCommCrit> root = criteria.from(SpcCommCrit.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).getResultList();
    }
    
    public SpcCriteria getCriteria(String businessUnit, long critSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcCriteria> criteria = builder.createQuery(SpcCriteria.class);
        Root<SpcCriteria> root = criteria.from(SpcCriteria.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("critSn"), critSn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcCriteria> spcCriteria = session.createQuery(criteria).getResultList();
        if (!spcCriteria.isEmpty()) {
            return spcCriteria.get(0);
        } else {
            return null;
        }
    }

    public void registerNumResult(String businessUnit, long sessionSn, long critSn, BigDecimal measure) {
        List<SpcNumResult> numResults = listNumResults(businessUnit, sessionSn, critSn, 1);
        long resultCounter = 1;
        if (!numResults.isEmpty()) {
            resultCounter = numResults.get(0).getResultCounter() + 1;
        }
        SpcNumResult numResult = new SpcNumResult();
        numResult.setSessionSn(sessionSn);
        numResult.setCritSn(critSn);
        numResult.setMeasure(measure);
        numResult.setDateModified(utilDAO.getCurrentUTCDate());
        numResult.setResultCounter(resultCounter);
        numResult.setBusinessUnit(businessUnit);
        Session session = sessionFactory.getCurrentSession();
        session.save(numResult);
    }

    public long updateSaveCriteria(SpcCriteria criteria, boolean isNew) {
        long response = 0;
        if (criteria.getSpcCriteriaPk() == 0 && isNew) {
            criteria.setCritSn(getNext("SPC_CRITERIA", criteria.getBusinessUnit(), "CRIT_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            SpcCriteriaHist hist = new SpcCriteriaHist();
            copyProperties(criteria, hist);
            session.saveOrUpdate(criteria);
            session.save(hist);
            transaction.commit();
            response = criteria.getCritSn();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            if (session != null && session.isOpen()) {
                session.close();
            }
        }
        return response;
    }

    public long updateSaveComCriteria(SpcCommCrit criteria, boolean isNew) {
        long response = 0;
        if(criteria.getSpcCommCritPk() == 0 && isNew) {
            criteria.setCritSn(getNext("SPC_COMM_CRIT", criteria.getBusinessUnit(), "CRIT_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            SpcCommCritHist hist = new SpcCommCritHist();
            copyProperties(criteria, hist);
            session.saveOrUpdate(criteria);
            session.save(hist);
            transaction.commit();
            response = criteria.getCritSn();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            if (session != null && session.isOpen()) {
                session.close();
            }
        }
        return response;
    }

    public void updateSaveCriteriaExt(SpcCriteriaDTO criteria, boolean isNew) {
        if (criteria.getSpcCriteriaPk() == 0 && isNew) {
            criteria.setCritSn(getNext("SPC_CRITERIA", criteria.getBusinessUnit(), "CRIT_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(!"C".equals(criteria.getCritType())) {
                SpcCriteria criteriaMain = new SpcCriteria();
                copyProperties(criteria, criteriaMain);
                session.saveOrUpdate(criteriaMain);
                SpcCriteriaHist histMain = new SpcCriteriaHist();
                copyProperties(criteriaMain, histMain);
                session.save(histMain);
            } else {
                SpcCommCrit commCritMain = new SpcCommCrit();
                copyProperties(criteria, commCritMain);
                commCritMain.setSpcCommCritPk(criteria.getSpcCriteriaPk());
                session.saveOrUpdate(commCritMain);
                SpcCommCritHist histMain = new SpcCommCritHist();
                copyProperties(commCritMain, histMain);
                session.save(histMain);
            }
            SpcCriteriaExt criteriaExt = new SpcCriteriaExt();
            copyProperties(criteria, criteriaExt);
            session.saveOrUpdate(criteriaExt);
            SpcCriteriaExtHist histExt = new SpcCriteriaExtHist();
            copyProperties(criteriaExt, histExt);
            session.save(histExt);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            if (session != null && session.isOpen()) {
                session.close();
            }
        }
    }

    public void updateSaveSession(SpcSession spcSession, boolean isNew) {
        if (spcSession.getSpcSessionPk() == 0 && isNew) {
            spcSession.setSessionSn(getNext("SPC_SESSION", spcSession.getBusinessUnit(), "SESSION_SN").getNextId());
        }
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            session.saveOrUpdate(spcSession);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            if (session != null && session.isOpen()) {
                session.close();
            }
        }
    }

    public void updateSaveResult(SpcResult result) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(result);
    }

    public void updateSaveWecoResult(SpcWecoResult wecoResult) {
        Session session = sessionFactory.getCurrentSession();
        session.saveOrUpdate(wecoResult);
    }

    public long getNextResultId(String businessUnit, long critSn, String operationCode, String partNumber, String machine) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<SpcResultId> criteria = builder.createQuery(SpcResultId.class);
            Root<SpcResultId> root = criteria.from(SpcResultId.class);
            final List<Predicate> predicates = new ArrayList<>(3);
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(root.get("critSn"), critSn));
//            predicates.add(builder.equal(root.get("operationCode"), operationCode));
//            predicates.add(builder.equal(root.get("partNumber"), partNumber));
//            predicates.add(builder.equal(root.get("machine"), machine));
            criteria.orderBy(builder.asc(root.get("spcResultIdPk")));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            List<SpcResultId> entries = session.createQuery(criteria).getResultList();
            long nextId = 1;
            if (!entries.isEmpty()) {
                SpcResultId entry = entries.get(0);
                nextId = entry.getNextId();
                entry.setNextId(nextId + 1);
                session.update(entry);
            } else {
                SpcResultId newEntry = new SpcResultId();
                newEntry.setCritSn(critSn);
                newEntry.setOperationCode(operationCode);
                newEntry.setPartNumber(partNumber);
                newEntry.setMachine(machine);
                newEntry.setNextId(2);
                newEntry.setBusinessUnit(businessUnit);
                session.save(newEntry);
            }
            transaction.commit();
            return nextId;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw e;
        } finally {
            if (session != null && session.isOpen()) {
                session.close();
            }
        }
    }

    public SpcSession getSessionByModLink(String businessUnit, Long modLinkSn, String modLinkFrom) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("modLinkSn"), modLinkSn));
        predicates.add(builder.equal(root.get("modLinkFrom"), modLinkFrom));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSession> sessions = session.createQuery(criteria).setMaxResults(1).getResultList();
        return (!isNull(sessions) && !sessions.isEmpty()) ? sessions.get(0) : null;
    }

    public List<SpcSession> listSessionsAfter(List<String> businessUnits, long minSessionSn, String partNumber, String partRevision, String operationCode, int count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.greaterThan(root.get("sessionSn"), minSessionSn));
        if (!isNullorEmpty(partNumber)) {
            predicates.add(builder.equal(root.get("partNumber"), partNumber));
        }
        if (!isNullorEmpty(partRevision)) {
            predicates.add(builder.equal(root.get("partRevision"), partRevision));
        }
        if (!isNullorEmpty(operationCode)) {
            predicates.add(builder.equal(root.get("operationCode"), operationCode));
        }
        criteria.orderBy(builder.asc(root.get("sessionSn")));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(criteria).setMaxResults(count).getResultList();
    }

    public List<SpcSession> listSessionsUpTo(List<String> businessUnits, long maxSessionSn, String partNumber, String partRevision, String operationCode, int count) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSession> criteria = builder.createQuery(SpcSession.class);
        Root<SpcSession> root = criteria.from(SpcSession.class);
        List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.lessThanOrEqualTo(root.get("sessionSn"), maxSessionSn));
        if (!isNullorEmpty(partNumber)) {
            predicates.add(builder.equal(root.get("partNumber"), partNumber));
        }
        if (!isNullorEmpty(partRevision)) {
            predicates.add(builder.equal(root.get("partRevision"), partRevision));
        }
        if (!isNullorEmpty(operationCode)) {
            predicates.add(builder.equal(root.get("operationCode"), operationCode));
        }
        criteria.orderBy(builder.desc(root.get("sessionSn")));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSession> results = session.createQuery(criteria).setMaxResults(count).getResultList();
        Collections.reverse(results);
        return results;
    }

    public void deleteSpcSessionList(String businessUnit, Long modLinkSn, String modLinkFrom) {

         List<QueryCondition> conditions = new ArrayList<>();

         conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
         conditions.add(new QueryCondition(ConditionType.EQ, "modLinkSn", modLinkSn));
         conditions.add(new QueryCondition(ConditionType.EQ, "modLinkFrom", modLinkFrom));

         List<SpcSession> spcSessions = queryList(SpcSession.class, conditions);
         List<Object> deleteObjectList = new ArrayList<>();
         deleteObjectList.addAll(spcSessions);
         for(SpcSession spcSession: spcSessions) {
             List<QueryCondition> conditions1 = new ArrayList<>();
             conditions1.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
             conditions1.add(new QueryCondition(ConditionType.EQ, "sessionSn", spcSession.getSessionSn()));
             List<SpcNumResult>  numResults = queryList(SpcNumResult.class, conditions1);
             List<SpcResult> results = queryList(SpcResult.class, conditions1);
             List<SpcWecoResult> wecoResults = queryList(SpcWecoResult.class, conditions1);
             deleteObjectList.addAll(numResults);
             deleteObjectList.addAll(results);
             deleteObjectList.addAll(wecoResults);
         }

         deleteObjects(deleteObjectList);
    }


}
