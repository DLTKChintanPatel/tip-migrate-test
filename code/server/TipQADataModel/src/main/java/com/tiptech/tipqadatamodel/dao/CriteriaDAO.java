// LINT_TAG 3726BFD97F1978032166364C2DC621FB03FDB9FC96395C60E42743EBD78E21A1
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AmAuditToCrit;
import com.tiptech.tipqadatamodel.domain.AmAuditToCritHist;
import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.domain.AmCommToCrit;
import com.tiptech.tipqadatamodel.domain.AmCommToCritHist;
import com.tiptech.tipqadatamodel.domain.AmCriteria;
import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.AmPgrpToCritHist;
import com.tiptech.tipqadatamodel.domain.AmProcessToCrit;
import com.tiptech.tipqadatamodel.domain.AmProcessToCritHist;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.domain.IpCommToCrit;
import com.tiptech.tipqadatamodel.domain.IpCommToCritExt;
import com.tiptech.tipqadatamodel.domain.IpOperationToCrit;
import com.tiptech.tipqadatamodel.domain.IpOperationToCritExt;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.IpPgrpToCritExt;
import com.tiptech.tipqadatamodel.domain.IpProcessToCrit;
import com.tiptech.tipqadatamodel.domain.IpProcessToCritExt;
import com.tiptech.tipqadatamodel.domain.RiClauseToCrit;
import com.tiptech.tipqadatamodel.domain.RiClauseToCritExt;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.domain.RiCommToCrit;
import com.tiptech.tipqadatamodel.domain.RiCommToCritExt;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCrit;
import com.tiptech.tipqadatamodel.domain.RiPgrpToCritExt;
import com.tiptech.tipqadatamodel.domain.facade.CriteriaIntfc;
import com.tiptech.tipqadatamodel.dto.CommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpProcessToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.OperationToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.dto.SingleCommonCriteriaLookupDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.getStringValueFromQueryResult;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "CriteriaDAO")
@Transactional
public class CriteriaDAO extends BaseDAO{

    public List<CommonCriteriaLookupDTO> lookupCommonCriteria(List<String> businessUnits) throws Exception {
        List<CommonCriteriaLookupDTO> response = new ArrayList();
        if (businessUnits != null){
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_DESC, BUSINESS_UNIT, MAX(CRIT_REV) \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE IS NOT NULL \n");
            sql.append("  AND BUSINESS_UNIT IN :businessUnits \n");
            sql.append("  AND CRIT_STATUS = 'A' \n");
            sql.append("  AND EXISTS (SELECT 1 FROM IP_COMM_CRIT \n");
            sql.append("              WHERE IP_COMM_CRIT.CRIT_CODE = IP_COMM_CRIT_HIST.CRIT_CODE \n");
            sql.append("                AND IP_COMM_CRIT.BUSINESS_UNIT = IP_COMM_CRIT_HIST.BUSINESS_UNIT) \n");
            sql.append("GROUP BY CRIT_CODE, BUSINESS_UNIT, CRIT_DESC ORDER BY CRIT_CODE \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);

            //Execute query and get response:
            List<Object[]> queryResponseList = query.list();
            //Convert query response to return type:
            for (Object[] queryResponse : queryResponseList) {
                response.add(new CommonCriteriaLookupDTO(queryResponse));
            }
        }
        return response;
    }

    public boolean commonCriteriaExists(String critCode, List<String> businessUnitList){
        boolean exists = false;
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT CRIT_CODE \n");
        sb.append(",CRIT_DESC \n");
        sb.append("FROM IP_COMM_CRIT \n");
        sb.append("WHERE IP_COMM_CRIT.CRIT_CODE = :critCode \n");
        sb.append("AND IP_COMM_CRIT.BUSINESS_UNIT in :businessUnits \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("critCode", critCode);
        query.setParameter("businessUnits", businessUnitList);
        List response = query.getResultList();
        if(!response .isEmpty()){
            exists = true;
        }

        return exists;
    }

    public SingleCommonCriteriaLookupDTO lookupSingleCommonCriteria(String businessUnit, String critCode, Long critRev) {
        SingleCommonCriteriaLookupDTO response = new SingleCommonCriteriaLookupDTO(null);

        if (businessUnit != null && critCode != null) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT CRIT_CODE, CRIT_REV, CRIT_DESC, BUSINESS_UNIT, MEASUREMENT_REQ, SPEC_MIN, SPEC_MAX, TARGET, PLAN_CODE, PERCENT_QTY, INST_MTSN, SKILL_LEVEL, ATTACHMENT_GRP, MEASUREMENT_TYPE, TOLERANCE_TYPE, PRELOAD_QTY_TYPE, NUMBER_ROWS_PER_PIECE, ATTACHMENT_GRP_VIEWABLE \n");
            sql.append("FROM IP_COMM_CRIT_HIST \n");
            sql.append("WHERE CRIT_CODE = :critCode  \n");
            sql.append("AND BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND CRIT_STATUS = 'A' \n");
            sql.append("AND CRIT_REV = :critRev \n");
            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("critCode", critCode);
            query.setParameter("critRev", critRev);
            //Execute query and get response:
            Object[] queryResponse = (Object[])query.uniqueResult();
            response = new SingleCommonCriteriaLookupDTO(queryResponse);
        }
        return response;
    }

     public List<RiCommCrit> getCriteriaByPGForReceivingInspection(String partGroup, List<String> businessUnits, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RI_COMM_CRIT.* \n");
        sql.append("FROM RI_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM RI_PGRP_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList \n");
        sql.append("            AND PART_GROUP = :pGroup \n");
        sql.append("        GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND SOURCE_INSP = :sourceInsp \n");
        if("T".equals(criteriaCert)) {
            sql.append("    AND APPLIES_TO_CERTIFY = :appliesToCertify \n");
        }
        sql.append("    AND CRIT_STATUS = :critStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("pGroup", partGroup);
        query.setParameter("sourceInsp", "T");
        if("T".equals(criteriaCert)) {
            query.setParameter("appliesToCertify", "T");
        }
        query.setParameter("critStatus", "A");
        query.addEntity(RiCommCrit.class);
        List<RiCommCrit> siComnPgrpCrit = query.list();
        return siComnPgrpCrit;
      }

    public List<AmCommCrit> getCriteriaByPgrpForAudit(String partGroup, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT AM_COMM_CRIT.* \n");
        sql.append("FROM AM_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM AM_PGRP_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList \n");
        sql.append("            AND PART_GROUP = :pGroup \n");
        sql.append("        GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND R_STATUS = :rStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("pGroup", partGroup);
        query.setParameter("rStatus", "A");
        query.addEntity(AmCommCrit.class);
        List<AmCommCrit> commonCrit = query.list();
        return commonCrit;
    }

    public List<AmCommCrit> getCriteriaByCommodityForAudit(String commRefNum, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT AM_COMM_CRIT.* \n");
        sql.append("FROM AM_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM AM_COMM_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList \n");
        sql.append("            AND COMM_REF_NUM = :commRefNum \n");
        sql.append("        GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND R_STATUS = :rStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("commRefNum", commRefNum);
        query.setParameter("rStatus", "A");
        query.addEntity(AmCommCrit.class);
        List<AmCommCrit> commonCrit = query.list();
        return commonCrit;
    }

    public List<AmCommCrit> getCriteriaByProcessForAudit(String processCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT AM_COMM_CRIT.* \n");
        sql.append("FROM AM_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM AM_PROCESS_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList \n");
        sql.append("            AND PROCESS_CODE = :processCode \n");
        sql.append("        GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND R_STATUS = :rStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("processCode", processCode);
        query.setParameter("rStatus", "A");
        query.addEntity(AmCommCrit.class);
        List<AmCommCrit> commonCrit = query.list();
        return commonCrit;
    }

    public List<AmCommCrit> getCriteriaByAuditTypeForAudit(String auditTypeCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT c.AM_COMM_CRIT_PK, c.CRIT_SN, c.CRIT_CODE, c.CRIT_DESC, c.CRIT_REV, c.CRIT_DATE, \n");
        sql.append("       a.CRIT_CODE_ORDER, \n");
        sql.append("       c.WHO_MODIFIED, c.SKILL_LEVEL, c.INST_MTSN, c.MIN_SCORE, c.MAX_SCORE, c.WEIGHT, \n");
        sql.append("       c.PASS_FAIL_REQUIRED, c.R_STATUS, c.ATTACHMENT_GRP, c.BUSINESS_UNIT, c.ATTACHMENT_GRP_TEMPLATE \n");
        sql.append("FROM AM_COMM_CRIT c \n");
        sql.append("INNER JOIN AM_AUDIT_TO_CRIT a \n");
        sql.append("    ON c.CRIT_CODE = a.CRIT_CODE \n");
        sql.append("    AND c.BUSINESS_UNIT = a.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE \n");
        sql.append("    a.BUSINESS_UNIT IN :buList \n");
        sql.append("    AND a.AUDIT_TYPE_CODE = :auditTypeCode \n");
        sql.append("    AND a.R_STATUS = :rStatus \n");
        sql.append("    AND c.R_STATUS = :rStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnitList);
        query.setParameter("auditTypeCode", auditTypeCode);
        query.setParameter("rStatus", "A");
        query.addEntity(AmCommCrit.class);
        List<AmCommCrit> commonCrit = query.list();
        return commonCrit;
    }

    public List<RiCommCrit> getCriteriaByClause (List clauseCodesList, List<String> businessUnits, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RI_COMM_CRIT.* \n");
        sql.append("FROM RI_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM RI_CLAUSE_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList ");
        if (clauseCodesList != null && clauseCodesList.size() > 0) {
            sql.append("\n            AND CLAUSE_CODE IN :clauseCode ");
        }
        sql.append(" GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND SOURCE_INSP = :sourceInsp \n");
        if("T".equals(criteriaCert)) {
            sql.append("    AND APPLIES_TO_CERTIFY = :appliesToCertify \n");
        }
        sql.append("    AND CRIT_STATUS = :critStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        if (clauseCodesList != null && clauseCodesList.size() > 0) {
            query.setParameterList("clauseCode", clauseCodesList);
        }
        query.setParameter("sourceInsp", "T");
        if("T".equals(criteriaCert)) {
            query.setParameter("appliesToCertify", "T");
        }
        query.setParameter("critStatus", "A");
        query.addEntity(RiCommCrit.class);
        List<RiCommCrit> siComnPgrpCrit = query.list();
        return siComnPgrpCrit;
    }

    public List<RiCommCrit> getCriteriaByComm(String commRefNum, List<String> businessUnits, String criteriaCert){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RI_COMM_CRIT.* \n");
        sql.append("FROM RI_COMM_CRIT \n");
        sql.append("WHERE \n");
        sql.append("    CRIT_CODE IN ( \n");
        sql.append("        SELECT CRIT_CODE \n");
        sql.append("        FROM RI_COMM_TO_CRIT \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT IN :buList \n");
        sql.append("            AND COMM_REF_NUM = :commRefNum \n");
        sql.append("        GROUP BY CRIT_CODE ) \n");
        sql.append("    AND BUSINESS_UNIT IN :buList \n");
        sql.append("    AND SOURCE_INSP = :sourceInsp \n");

        if ("T".equals(criteriaCert)) {
            sql.append("    AND APPLIES_TO_CERTIFY = :appliesToCertify \n");
        }
        sql.append("    AND CRIT_STATUS = :critStatus \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", businessUnits);
        query.setParameter("commRefNum", commRefNum);
        query.setParameter("sourceInsp", "T");
        if ("T".equals(criteriaCert)) {
            query.setParameter("appliesToCertify", "T");
        }
        query.setParameter("critStatus", "A");
        query.addEntity(RiCommCrit.class);

        List<RiCommCrit> siComnPgrpCrit = query.list();

        return siComnPgrpCrit;
    }

    public List<RiCriteria> getSpecificCritForSourceInspection(List<String> businessUnits, String supplier, String siteCode,
                                                               String partNumber, long poLine, String poNumber, String partRevision, 
                                                               String ignorePartRev, String substPartRev, String criteriaCert) {

        List<RiCriteria> response = new ArrayList<>();

        // Detect database type for database-specific SQL handling
        boolean isOracle = ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE);

        if (businessUnits == null) {
            throw new IllegalArgumentException("Business units cannot be null or empty");
        }
        if (supplier != null || partNumber != null || poNumber != null || partRevision != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append(" SELECT RI_CRITERIA.* \n");
            sql.append(" FROM RI_CRITERIA \n");
            sql.append(" WHERE \n");

            sql.append(" BUSINESS_UNIT IN (:businessUnits) ");
            sql.append(" AND (RI_CRITERIA.CRIT_STATUS = 'A') ");
            sql.append(" AND (RI_CRITERIA.SOURCE_INSP = 'T') ");
            if(!isNullorEmpty(criteriaCert)){
                sql.append(" AND (RI_CRITERIA.APPLIES_TO_CERTIFY = 'T') ");
            }

            if (!isNullorEmpty(partNumber)) {
                sql.append(" AND ((RI_CRITERIA.PART_NUMBER = :partNumber) ");
                sql.append(" OR (RI_CRITERIA.PART_NUMBER IS NULL)) ");
            }

            if (isNullorEmpty(partRevision)) {
                // Oracle treats empty strings as NULL, so only check IS NULL for Oracle
                // Oracle treats empty strings as NULL, so only check IS NULL for Oracle
                if (isOracle) {
                    sql.append(" AND (((RI_CRITERIA.PART_REVISION IS NULL");
                } else {
                    sql.append(" AND (((RI_CRITERIA.PART_REVISION IS NULL OR RI_CRITERIA.PART_REVISION = ''");
                }
            } else {
                sql.append(" AND (((RI_CRITERIA.PART_REVISION = :partRevision");
                if ("T".equals(ignorePartRev)) {
                    // Oracle treats empty strings as NULL, so only check IS NULL for Oracle
                    if (isOracle) {
                        sql.append(" OR RI_CRITERIA.PART_REVISION IS NULL");
                    } else {
                        sql.append(" OR RI_CRITERIA.PART_REVISION IS NULL OR RI_CRITERIA.PART_REVISION = ''");
                    }
                }
            }
            if (!isNullorEmpty(substPartRev)) {
                sql.append(" OR RI_CRITERIA.PART_REVISION = :substPartRev");
            }
            // Oracle treats empty strings as NULL, comparisons with '' don't work
            if (isOracle) {
                sql.append(") AND RI_CRITERIA.PART_NUMBER IS NOT NULL) ");
                sql.append("OR RI_CRITERIA.PART_NUMBER IS NULL) \n");
            } else {
                sql.append(") AND (RI_CRITERIA.PART_NUMBER IS NOT NULL AND RI_CRITERIA.PART_NUMBER <> '')) ");
                sql.append("OR (RI_CRITERIA.PART_NUMBER IS NULL OR RI_CRITERIA.PART_NUMBER = '')) \n");
            }

            if (!isNullorEmpty(supplier)) {
                sql.append(" AND ((RI_CRITERIA.SUPPLIER = :supplier) ");
                sql.append(" OR (RI_CRITERIA.SUPPLIER IS NULL)) ");
            }

            if (!isNullorEmpty(siteCode)) {
                sql.append(" AND ((RI_CRITERIA.SITE_CODE = :siteCode) ");
                sql.append(" OR (RI_CRITERIA.SITE_CODE IS NULL)) ");
            }
            if (!isNullorEmpty(poNumber)) {
                sql.append(" AND ((RI_CRITERIA.PO_NUMBER = :poNumber) ");
                sql.append(" OR (RI_CRITERIA.PO_NUMBER IS NULL)) ");
            }
            if (poLine >= 0L) {
                sql.append(" AND ((RI_CRITERIA.PO_LINE = :poLine) ");
                sql.append(" OR (RI_CRITERIA.PO_LINE IS NULL)) ");
            }
            sql.append(" AND CRIT_REV = \n"
                    + "  (SELECT MAX (CRIT_REV) \n"
                    + "  FROM RI_CRITERIA b \n"
                    + "  WHERE b.CRIT_SN     = RI_CRITERIA.CRIT_SN \n"
                    + "  AND b.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n"
                    + "  AND CRIT_STATUS     = 'A' \n"
                    + "  ) \n"
                    + " AND EXISTS \n"
                    + "  (SELECT CRIT_SN \n"
                    + "  FROM RI_CRITERIA c \n"
                    + "  WHERE c.CRIT_SN     = RI_CRITERIA.CRIT_SN \n"
                    + "  AND c.BUSINESS_UNIT = RI_CRITERIA.BUSINESS_UNIT \n"
                    + "  AND c.R_STATUS      = 'A' \n"
                    + "  ) \n"
                    + " ORDER BY DISPLAY_ORDER ");

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(RiCriteria.class);
            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);
            if (!isNullorEmpty(partRevision)) {
                query.setParameter("partRevision", partRevision);
            }
            if (!isNullorEmpty(substPartRev)) {
                query.setParameter("substPartRev", substPartRev);
            }
            if (!isNullorEmpty(supplier)) {
                query.setParameter("supplier", supplier);
            }
            if (!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            if (!isNullorEmpty(poNumber)) {
                query.setParameter("poNumber", poNumber);
            }
            if (poLine >= 0L) {
                query.setParameter("poLine", poLine);
            }
            if (!isNullorEmpty(partNumber)) {
                query.setParameter("partNumber", partNumber);
            }

            response = query.list();
        }
        return response;
    }

    public List<AmCriteria> getSpecificCritForAudit(List<String> businessUnits, String supplier, String siteCode, String location, String auditType, List<String> partNumbers, List<String> processCodes){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AM_CRITERIA.AUDIT_TYPE, \n");
        sql.append("       AM_CRITERIA.SUPPLIER, \n");
        sql.append("       AM_CRITERIA.PROCESS_CODE, \n");
        sql.append("       AM_CRITERIA.LOCATION, \n");
        sql.append("       AM_CRITERIA.PART_NUMBER, \n");
        sql.append("       AM_CRITERIA.CRIT_SN, \n");
        sql.append("       AM_CRITERIA.CRIT_CODE, \n");
        sql.append("       AM_CRITERIA.CRIT_DESC, \n");
        sql.append("       AM_CRITERIA.CRIT_REV, \n");
        sql.append("       AM_CRITERIA.CRIT_DATE, \n");
        sql.append("       AM_CRITERIA.CRIT_CODE_ORDER, \n");
        sql.append("       AM_CRITERIA.WHO_MODIFIED, \n");
        sql.append("       AM_CRITERIA.SKILL_LEVEL, \n");
        sql.append("       AM_CRITERIA.INST_MTSN, \n");
        sql.append("       AM_CRITERIA.MIN_SCORE, \n");
        sql.append("       AM_CRITERIA.MAX_SCORE, \n");
        sql.append("       AM_CRITERIA.WEIGHT, \n");
        sql.append("       AM_CRITERIA.PASS_FAIL_REQUIRED, \n");
        sql.append("       AM_CRITERIA.R_STATUS, \n");
        sql.append("       AM_CRITERIA.ATTACHMENT_GRP, \n");
        sql.append("       AM_CRITERIA.BUSINESS_UNIT, \n");
        sql.append("       AM_CRITERIA.ATTACHMENT_GRP_TEMPLATE, \n");
        sql.append("       AM_CRITERIA.SITE_CODE, \n");
        sql.append("       AM_CRITERIA.AM_CRITERIA_PK \n");
        sql.append(" FROM AM_CRITERIA \n");
        sql.append(" WHERE ( \n");
        if(!isNullorEmpty(auditType)){
            sql.append(" (AM_CRITERIA.AUDIT_TYPE = :auditType) OR ");
        }
        sql.append(" (AM_CRITERIA.AUDIT_TYPE IS NULL)  OR  (AM_CRITERIA.AUDIT_TYPE = '')) ");
        sql.append(" AND BUSINESS_UNIT IN (:businessUnits) AND \n");

        if(!isNullorEmpty(supplier)){
            sql.append(" (AM_CRITERIA.SUPPLIER = :supplier OR( AM_CRITERIA.SUPPLIER IS NULL OR AM_CRITERIA.SUPPLIER = '' )) ");
            if(!isNullorEmpty(siteCode)){
                sql.append(" AND (AM_CRITERIA.SITE_CODE = :siteCode OR( AM_CRITERIA.SITE_CODE IS NULL OR AM_CRITERIA.SITE_CODE = '' )) ");
            }
            sql.append(" AND ");
            // sql.append(") or ");
        } else {
            sql.append(" ( AM_CRITERIA.SUPPLIER IS NULL OR AM_CRITERIA.SUPPLIER = '' ) AND ");
        }

        if(!isNull(partNumbers) && !partNumbers.isEmpty()){
            sql.append(" (AM_CRITERIA.PART_NUMBER IN  (:partNumbers) OR ( AM_CRITERIA.PART_NUMBER IS NULL OR AM_CRITERIA.PART_NUMBER = '' ) ) AND ");//or
        } else {
            sql.append(" ( AM_CRITERIA.PART_NUMBER IS NULL OR AM_CRITERIA.PART_NUMBER = '' ) AND ");
        }

        if(!isNull(processCodes) && !processCodes.isEmpty()){
            sql.append(" (AM_CRITERIA.PROCESS_CODE IN  (:processCodes) OR ( AM_CRITERIA.PROCESS_CODE IS NULL OR AM_CRITERIA.PROCESS_CODE = '' ) ) AND "); //or
        } else {
            sql.append(" ( AM_CRITERIA.PROCESS_CODE IS NULL OR AM_CRITERIA.PROCESS_CODE = '' ) AND ");
        }

        if(!isNullorEmpty(location)){
            sql.append(" (AM_CRITERIA.LOCATION = :location OR ( AM_CRITERIA.LOCATION IS NULL OR AM_CRITERIA.LOCATION = '' ) ) AND ");//or
        } else {
            sql.append(" ( AM_CRITERIA.LOCATION IS NULL OR AM_CRITERIA.LOCATION = '' ) AND ");
        }
       // sql.append(" (AM_CRITERIA.LOCATION is null)  or  (AM_CRITERIA.LOCATION = '')) ");
        sql.append(" AM_CRITERIA.R_STATUS = 'A' \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("auditType", auditType);
        if(!isNullorEmpty(supplier)){
            query.setParameter("supplier", supplier);
        }
        if(!isNullorEmpty(siteCode)){
            query.setParameter("siteCode", siteCode);
        }
        if(!isNullorEmpty(location)){
            query.setParameter("location", location);
        }
        if(!isNull(partNumbers) && !partNumbers.isEmpty()){
            query.setParameterList("partNumbers", partNumbers);
        }
        if(!isNull(processCodes) && !processCodes.isEmpty()){
            query.setParameterList("processCodes", processCodes);
        }
        //Execute query and get response:
        List<Object[]> queryResponse = query.list();
        List<AmCriteria> response =  new ArrayList<>();
        for(Object[] resultElement : queryResponse){
            AmCriteria specificCritRecord = new AmCriteria(resultElement);
            response.add(specificCritRecord);
        }

       return response;
    }

    public CriteriaIntfc getDefaultCrit(String businessUnit){
       Session session = sessionFactory.getCurrentSession();

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT RI_CRITERIA.* \n");
        sql.append("FROM RI_CRITERIA \n");
        sql.append("WHERE \n");
        sql.append("    BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND CRIT_CODE = :critCode \n");
        sql.append("    AND CRIT_REV = ( \n");
        sql.append("        SELECT MAX(CRIT_REV) \n");
        sql.append("        FROM RI_CRITERIA \n");
        sql.append("        WHERE \n");
        sql.append("            BUSINESS_UNIT = :businessUnit \n");
        sql.append("            AND CRIT_CODE = :critCode \n");
        sql.append("            AND CRIT_STATUS = :critStatus \n");
        sql.append("            AND SOURCE_INSP = :sourceInsp ) \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("critCode", "DFLT");
        query.setParameter("critStatus", "A");
        query.setParameter("sourceInsp", "T");
        query.addEntity(RiCriteria.class);

       CriteriaIntfc siSuppRecord = (CriteriaIntfc) query.uniqueResult();
       return siSuppRecord;
    }

    public List<AmCommToCrit> getAmCommToCritList(String commRef, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmCommToCrit> criteria = builder.createQuery(AmCommToCrit.class);
        Root<AmCommToCrit> amCommToCritRoot = criteria.from(AmCommToCrit.class);
        Root<AmCommCrit> amCommCritRoot = criteria.from(AmCommCrit.class);
        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<AmCommCrit> subAmCommCritRoot = subquery.from(AmCommCrit.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subAmCommCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        subPredicates.add(builder.equal(subAmCommCritRoot.get("businessUnit"), amCommCritRoot.get("businessUnit")));
        subquery.select(builder.max(subAmCommCritRoot.get("critRev"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(amCommToCritRoot.get("commRefNum"), commRef));
        predicates.add(builder.in(amCommToCritRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(amCommToCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        predicates.add(builder.equal(amCommToCritRoot.get("origBusinessUnit"), amCommCritRoot.get("businessUnit")));
        predicates.add(builder.equal(amCommCritRoot.get("critRev"), subquery));

        criteria.multiselect(amCommToCritRoot, amCommCritRoot.get("critDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(amCommToCritRoot.get("critCodeOrder")), builder.asc(amCommToCritRoot.get("critCode")));

        return session.createQuery(criteria).getResultList();
    }

    public List<AmCommToCrit> getActiveOrDeactiveAmCommToCritList(String commRef, List<String> businessUnits, boolean activatedCriterias) {
        StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT AM_COMM_TO_CRIT.COMM_REF_NUM, AM_COMM_TO_CRIT.CRIT_CODE, \n" +
                        "  AM_COMM_TO_CRIT.CRIT_CODE_ORDER, AM_COMM_TO_CRIT.BUSINESS_UNIT, \n" +
                        "  AM_COMM_TO_CRIT.ORIG_BUSINESS_UNIT, AM_COMM_TO_CRIT.AM_COMM_TO_CRIT_PK,\n" +
                        "  AM_COMM_TO_CRIT.WHO_MODIFIED, AM_COMM_TO_CRIT.DATE_MODIFIED, \n" +
                        "  AM_COMM_TO_CRIT.R_STATUS, AM_COMM_CRIT.CRIT_DESC \n" +
                        " FROM AM_COMM_TO_CRIT\n" +
                        " JOIN AM_COMM_CRIT\n" +
                        " ON AM_COMM_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE\n" +
                        " AND AM_COMM_TO_CRIT.ORIG_BUSINESS_UNIT = AM_COMM_CRIT.BUSINESS_UNIT\n" +
                        " WHERE AM_COMM_CRIT.R_STATUS = 'A' \n" +
                        " AND AM_COMM_TO_CRIT.BUSINESS_UNIT IN (:businessUnitList) \n" +
                        " AND AM_COMM_TO_CRIT.COMM_REF_NUM = :commRef" +
                        " ORDER BY AM_COMM_TO_CRIT.CRIT_CODE_ORDER,AM_COMM_TO_CRIT.CRIT_CODE ");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("commRef", commRef);
//        if (activatedCriterias) {
//            query.setParameter("rStatus", "A");
//        } else{
//            query.setParameter("rStatus", "I");
//        }

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<AmCommToCrit> response = new ArrayList<>();
        for(Object[] element : queryResponseList){
            AmCommToCrit record = new AmCommToCrit();
            record.setCommRefNum((String)element[0]);
            record.setCritCode((String)element[1]);

            if (element[2] != null) {
                record.setCritCodeOrder(((BigDecimal)element[2]).longValue());
            }

            record.setBusinessUnit((String)element[3]);
            record.setOrigBusinessUnit((String)element[4]);
            record.setAmCommToCritPk(((BigDecimal)element[5]).longValue());
            record.setWhoModified((String)element[6]);
            record.setDateModified((Date)element[7]);
            record.setrStatus((String)element[8]);
            record.setCritDesc((String)element[9]);
            response.add(record);
        }
        return response;
    }

    public List<AmCommCrit> getAmCommCritList(String critCode, List<String> businessUnits, String critDesc) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(critCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));
        }
        if(!isNullorEmpty(critDesc)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "critDesc", critDesc));
        }
        return queryList(AmCommCrit.class, conditions);
    }

    public void writeAmCommToCrit(AmCommToCrit amCommToCrit, boolean isNewRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            AmCommToCritHist amCommToCritHist = new AmCommToCritHist();
            copyProperties(amCommToCrit, amCommToCritHist);
            if (isNewRecord) {
                session.save(amCommToCrit);
            } else {
                if(amCommToCrit.getrStatus().equals("I")){
                   session.delete(amCommToCrit);
                }else{
                   session.update(amCommToCrit);
                }

            }
            session.save(amCommToCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

//    public void deleteAmCommToCrit(AmCommToCrit amCommToCrit) {
//        Session session = sessionFactory.openSession();
//        Transaction tx = session.beginTransaction();
//        tx.setTimeout(10000);
//
//        try {
//            session.delete(amCommToCrit);
//            tx.commit();
//            session.close();
//        } catch (Exception e) {
//            tx.rollback();
//            session.close();
//            throw e;
//        }
//    }

    public List<AmProcessToCrit> getAmProcessToCritList(String processCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmProcessToCrit> criteria = builder.createQuery(AmProcessToCrit.class);
        Root<AmProcessToCrit> amProcessToCritRoot = criteria.from(AmProcessToCrit.class);
        Root<AmCommCrit> amCommCritRoot = criteria.from(AmCommCrit.class);
        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<AmCommCrit> subAmCommCritRoot = subquery.from(AmCommCrit.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subAmCommCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        subPredicates.add(builder.equal(subAmCommCritRoot.get("businessUnit"), amCommCritRoot.get("businessUnit")));
        subquery.select(builder.max(subAmCommCritRoot.get("critRev"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(amProcessToCritRoot.get("processCode"), processCode));
        predicates.add(builder.in(amProcessToCritRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(amProcessToCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        predicates.add(builder.equal(amProcessToCritRoot.get("origBusinessUnit"), amCommCritRoot.get("businessUnit")));
        predicates.add(builder.equal(amCommCritRoot.get("critRev"), subquery));

        criteria.multiselect(amProcessToCritRoot, amCommCritRoot.get("critDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(amProcessToCritRoot.get("critCodeOrder")), builder.asc(amProcessToCritRoot.get("critCode")));

        return session.createQuery(criteria).getResultList();
    }

    public List<RiClauseToCrit> getRiClauseToCritList(String clauseCode, List<String> businessUnits){
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
       conditions.add(new QueryCondition(ConditionType.EQ, "clauseCode", clauseCode));
       return queryList(RiClauseToCrit.class, conditions);
    }

    public List<RiCommToCrit> getRiCommodityToCritList(String commRefNum, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commRefNum));
       return queryList(RiCommToCrit.class, conditions);
    }

    public RiCommToCrit getRiCommToCritByPk(long riCommToCritPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riCommToCritPk", riCommToCritPk));
        RiCommToCrit record = querySingle(RiCommToCrit.class, conditions);
        if (record != null) {
            // Detach so the caller's saveOrUpdate() (which opens its own session) doesn't
            // self-deadlock against an auto-flush of this still-managed row.
            session.evict(record);
        }
        return record;
    }

    public List<RiPgrpToCrit> getRiPartGroupToCritList(String partGroup, List<String> businessUnits){
        List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
       conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", partGroup));
       return queryList(RiPgrpToCrit.class, conditions);
    }

    public RiCommCrit getRiCriteria (List<String> businessUnits, String critCode){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
        RiCommCrit comnCrit = querySingle(RiCommCrit.class, conditions);
        return comnCrit;
    }

    public RiClauseToCritExt getRiClauseToCritExt (List<String> businessUnits, long riClauseToCritPk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "riClauseToCritPk", riClauseToCritPk));
        RiClauseToCritExt crit = querySingle(RiClauseToCritExt.class, conditions);
        return crit;
    }

    public RiCommToCritExt getRiCommToCritExt (List<String> businessUnits, long riCommToCritPk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"riCommToCritPk", riCommToCritPk));
        List<RiCommToCritExt> crit = queryList(RiCommToCritExt.class, conditions);
        if(crit.isEmpty()) {
            return null;
        }
        return crit.get(0);
    }

    public RiPgrpToCritExt getRiPgrpToCritExt (List<String> businessUnits, long riPgrpToCritPk){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"riPgrpToCritPk", riPgrpToCritPk));
        RiPgrpToCritExt crit = querySingle(RiPgrpToCritExt.class, conditions);
        return crit;
    }

    public List<AmProcessToCrit> getActiveOrDeactiveAmProcessToCritList(String processCode, List<String> businessUnits, boolean activatedCriterias){
        StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT AM_PROCESS_TO_CRIT.PROCESS_CODE, AM_PROCESS_TO_CRIT.CRIT_CODE,\n" +
                        "  AM_PROCESS_TO_CRIT.CRIT_CODE_ORDER, AM_PROCESS_TO_CRIT.BUSINESS_UNIT, \n" +
                        "  AM_PROCESS_TO_CRIT.ORIG_BUSINESS_UNIT, AM_PROCESS_TO_CRIT.AM_PROCESS_TO_CRIT_PK, \n" +
                        "  AM_PROCESS_TO_CRIT.WHO_MODIFIED, AM_PROCESS_TO_CRIT.DATE_MODIFIED,  \n" +
                        "  AM_PROCESS_TO_CRIT.R_STATUS, AM_COMM_CRIT.CRIT_DESC  \n" +
                        " FROM AM_PROCESS_TO_CRIT \n" +
                        " JOIN AM_COMM_CRIT \n" +
                        " ON AM_PROCESS_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE \n" +
                        " AND AM_PROCESS_TO_CRIT.ORIG_BUSINESS_UNIT = AM_COMM_CRIT.BUSINESS_UNIT \n" +
                        " WHERE AM_COMM_CRIT.R_STATUS        = 'A' \n" +
                        // taken out because legacy does not take rStatus so old records would not appear
                       // " AND AM_PROCESS_TO_CRIT.R_STATUS = :rStatus \n" +
                        " AND AM_PROCESS_TO_CRIT.BUSINESS_UNIT IN (:businessUnitList) \n" +
                        " AND AM_PROCESS_TO_CRIT.PROCESS_CODE = :processCode" +
                        " ORDER BY AM_PROCESS_TO_CRIT.CRIT_CODE_ORDER,AM_PROCESS_TO_CRIT.CRIT_CODE ");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("processCode", processCode);

        //Execute query and get response:
         List<Object[]> queryResponseList = query.list();
        List<AmProcessToCrit> response = new ArrayList<>();
        for(Object[] element : queryResponseList){
            AmProcessToCrit record = new AmProcessToCrit();
            record.setProcessCode((String)element[0]);
            record.setCritCode((String)element[1]);
            record.setCritCodeOrder(element[2] != null? ((BigDecimal)element[2]).longValue() : null);
            record.setBusinessUnit((String)element[3]);
            record.setOrigBusinessUnit((String)element[4]);
            record.setAmProcessToCritPk(((BigDecimal)element[5]).longValue());
            record.setWhoModified((String)element[6]);
            record.setDateModified((Date)element[7]);
            record.setrStatus((String)element[8]);
            record.setCritDesc((String)element[9]);
            response.add(record);
        }
        return response;
    }

//    public void deleteAmProcessToCrit(AmProcessToCrit amProcessToCrit) {
//        Session session = sessionFactory.openSession();
//        Transaction tx = session.beginTransaction();
//        tx.setTimeout(10000);
//
//        try {
//            session.delete(amProcessToCrit);
//            tx.commit();
//            session.close();
//        } catch (Exception e) {
//            tx.rollback();
//            session.close();
//            throw e;
//        }
//    }

    public void writeAmProcessToCrit(AmProcessToCrit amProcessToCrit, boolean isNewRecord){
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            AmProcessToCritHist amProcessToCritHist = new AmProcessToCritHist();
            copyProperties(amProcessToCrit, amProcessToCritHist);
            if (isNewRecord) {
                session.save(amProcessToCrit);
            } else {
                if(amProcessToCrit.getrStatus().endsWith("I")){
                    session.delete(amProcessToCrit);
                }else{
                    session.update(amProcessToCrit);
                }

            }
            session.save(amProcessToCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<AmAuditToCrit> getActiveOrDeactiveAmAuditTypeToCritList(String auditTypeCode, List<String> businessUnits, boolean activatedCriterias){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT AM_AUDIT_TO_CRIT.AUDIT_TYPE_CODE, AM_AUDIT_TO_CRIT.CRIT_CODE, \n" +
                    "  AM_AUDIT_TO_CRIT.CRIT_CODE_ORDER, AM_AUDIT_TO_CRIT.BUSINESS_UNIT, \n" +
                    "  AM_AUDIT_TO_CRIT.ORIG_BUSINESS_UNIT, AM_AUDIT_TO_CRIT.AM_AUDIT_TO_CRIT_PK, \n" +
                    "  AM_AUDIT_TO_CRIT.R_STATUS, AM_AUDIT_TO_CRIT.DATE_MODIFIED, \n" +
                    "  AM_AUDIT_TO_CRIT.WHO_MODIFIED, AM_COMM_CRIT.CRIT_DESC \n" +
                    " FROM AM_AUDIT_TO_CRIT \n" +
                    " JOIN AM_COMM_CRIT \n" +
                    " ON AM_AUDIT_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE \n" +
                    " AND AM_AUDIT_TO_CRIT.ORIG_BUSINESS_UNIT = AM_COMM_CRIT.BUSINESS_UNIT \n" +
                    " WHERE AM_COMM_CRIT.R_STATUS        = 'A' \n" +
                    " AND AM_AUDIT_TO_CRIT.BUSINESS_UNIT IN (:businessUnits) \n" +
                    " AND AM_AUDIT_TO_CRIT.AUDIT_TYPE_CODE = :auditTypeCode" +
                    " ORDER BY AM_AUDIT_TO_CRIT.CRIT_CODE_ORDER,AM_AUDIT_TO_CRIT.CRIT_CODE ");

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("auditTypeCode", auditTypeCode);
//        if(activatedCriterias){
//            query.setParameter("rStatus", "A");
//        }
//        else{
//            query.setParameter("rStatus", "I");
//        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<AmAuditToCrit> response = new ArrayList<>();
        for(Object[] element : queryResponseList){
            AmAuditToCrit record = new AmAuditToCrit();
            record.setAuditTypeCode((String)element[0]);
            record.setCritCode((String)element[1]);
            record.setCritCodeOrder(element[2] != null? ((BigDecimal)element[2]).longValue() : null);
            record.setBusinessUnit((String)element[3]);
            record.setOrigBusinessUnit((String)element[4]);
            record.setAmAuditToCritPk(((BigDecimal)element[5]).longValue());
            record.setrStatus((String)element[6]);
            record.setDateModified((Date)element[7]);
            record.setWhoModified((String)element[8]);
            record.setCritDesc((String)element[9]);
            response.add(record);
        }
        return response;
    }

    public List<AmAuditToCrit> getAmAuditTypeToCritList(String auditTypeCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmAuditToCrit> criteria = builder.createQuery(AmAuditToCrit.class);
        Root<AmAuditToCrit> amAuditToCritRoot = criteria.from(AmAuditToCrit.class);
        Root<AmCommCrit> amCommCritRoot = criteria.from(AmCommCrit.class);
        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<AmCommCrit> subAmCommCritRoot = subquery.from(AmCommCrit.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subAmCommCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        subPredicates.add(builder.equal(subAmCommCritRoot.get("businessUnit"), amCommCritRoot.get("businessUnit")));
        subquery.select(builder.max(subAmCommCritRoot.get("critRev"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(amAuditToCritRoot.get("auditTypeCode"), auditTypeCode));
        predicates.add(builder.in(amAuditToCritRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(amAuditToCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        predicates.add(builder.equal(amAuditToCritRoot.get("origBusinessUnit"), amCommCritRoot.get("businessUnit")));
        predicates.add(builder.equal(amCommCritRoot.get("critRev"), subquery));

        criteria.multiselect(amAuditToCritRoot, amCommCritRoot.get("critDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(amAuditToCritRoot.get("critCodeOrder")), builder.asc(amAuditToCritRoot.get("critCode")));

        List<AmAuditToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public void writeAmAuditTypeToCrit(AmAuditToCrit amAuditToCrit, boolean isNewRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            AmAuditToCritHist amAuditToCritHist = new AmAuditToCritHist();
            copyProperties(amAuditToCrit, amAuditToCritHist);
            if (isNewRecord) {
                session.save(amAuditToCrit);
            } else {
                if(amAuditToCrit.getrStatus().equals("I")){
                    session.delete(amAuditToCrit);
                }else{
                    session.update(amAuditToCrit);
                }

            }
            session.save(amAuditToCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<AmPgrpToCrit> getAmPartGroupToCritList(String partGroup, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<AmPgrpToCrit> criteria = builder.createQuery(AmPgrpToCrit.class);
        Root<AmPgrpToCrit> amPgrpToCritRoot = criteria.from(AmPgrpToCrit.class);
        Root<AmCommCrit> amCommCritRoot = criteria.from(AmCommCrit.class);
        Subquery<Integer> subquery = criteria.subquery(Integer.class);
        Root<AmCommCrit> subAmCommCritRoot = subquery.from(AmCommCrit.class);

        List<Predicate> subPredicates = new ArrayList<>();
        subPredicates.add(builder.equal(subAmCommCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        subPredicates.add(builder.equal(subAmCommCritRoot.get("businessUnit"), amCommCritRoot.get("businessUnit")));
        subquery.select(builder.max(subAmCommCritRoot.get("critRev"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));


        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(amPgrpToCritRoot.get("partGroup"), partGroup));
        predicates.add(builder.in(amPgrpToCritRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(amPgrpToCritRoot.get("critCode"), amCommCritRoot.get("critCode")));
        predicates.add(builder.equal(amPgrpToCritRoot.get("origBusinessUnit"), amCommCritRoot.get("businessUnit")));
        predicates.add(builder.equal(amCommCritRoot.get("critRev"), subquery));

        criteria.multiselect(amPgrpToCritRoot, amCommCritRoot.get("critDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(amPgrpToCritRoot.get("critCodeOrder")), builder.asc(amPgrpToCritRoot.get("critCode")));

        List<AmPgrpToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<AmPgrpToCrit> getActiveOrDeactiveAmPartGroupToCritList(String partGroup, List<String> businessUnits, boolean activatedCriterias) {
        StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT AM_PGRP_TO_CRIT.PART_GROUP, AM_PGRP_TO_CRIT.CRIT_CODE, \n" +
                            "  AM_PGRP_TO_CRIT.CRIT_CODE_ORDER, AM_PGRP_TO_CRIT.BUSINESS_UNIT, \n" +
                            "  AM_PGRP_TO_CRIT.ORIG_BUSINESS_UNIT, AM_PGRP_TO_CRIT.AM_PGRP_TO_CRIT_PK, \n" +
                            "  AM_PGRP_TO_CRIT.WHO_MODIFIED, AM_PGRP_TO_CRIT.DATE_MODIFIED, \n" +
                            "  AM_COMM_CRIT.CRIT_DESC \n" +
                        " FROM AM_PGRP_TO_CRIT \n" +
                        " JOIN AM_COMM_CRIT \n" +
                        " ON AM_PGRP_TO_CRIT.CRIT_CODE = AM_COMM_CRIT.CRIT_CODE \n" +
                        " AND AM_PGRP_TO_CRIT.ORIG_BUSINESS_UNIT = AM_COMM_CRIT.BUSINESS_UNIT \n" +
                        " WHERE AM_COMM_CRIT.R_STATUS        = 'A' \n" +
                        " AND AM_PGRP_TO_CRIT.BUSINESS_UNIT IN (:businessUnitList) \n" +
                        " AND AM_PGRP_TO_CRIT.PART_GROUP = :partGroup"  +
                        " ORDER BY AM_PGRP_TO_CRIT.CRIT_CODE_ORDER,AM_PGRP_TO_CRIT.CRIT_CODE "
                        );

        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnits);
        query.setParameter("partGroup", partGroup);

        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<AmPgrpToCrit> response = new ArrayList<>();
        for(Object[] element : queryResponseList){
            AmPgrpToCrit record = new AmPgrpToCrit();
            record.setPartGroup((String)element[0]);
            record.setCritCode((String)element[1]);
            record.setCritCodeOrder(element[2] != null? ((BigDecimal)element[2]).longValue() : null);
            record.setBusinessUnit((String)element[3]);
            record.setOrigBusinessUnit((String)element[4]);
            record.setAmPgrpToCritPk(((BigDecimal)element[5]).longValue());
            record.setWhoModified((String)element[6]);
            record.setDateModified(element[7] != null ? (Date)element[7] : null);
//            record.setrStatus((String)element[8]);
            record.setCritDesc((String)element[8]);
            response.add(record);
        }
        return response;
    }

    public void writeAmPartGroupToCrit(AmPgrpToCrit amPartGroupToCrit, boolean isNewRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            AmPgrpToCritHist amPgrpToCritHist = new AmPgrpToCritHist();
            BeanUtils.copyProperties(amPartGroupToCrit, amPgrpToCritHist);
            if (isNewRecord) {
                session.save(amPartGroupToCrit);
            } else {
                if(("I").equals(amPartGroupToCrit.getrStatus())){
                    session.delete(amPartGroupToCrit);
                } else {
                    session.update(amPartGroupToCrit);
                }

            }
            session.save(amPgrpToCritHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<IpCommCrit> getIpCommonCriteriaList(List<String> businessUnits, String critCode, String critDesc, String classification){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
       // Criteria cr = session.createCriteria(IpCommCrit.class);
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNullorEmpty(critCode)){
           if(critCode.contains("%") || critCode.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
           }
        }
        if(!isNullorEmpty(critDesc)){
           if(critDesc.contains("%") || critDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "critDesc", critDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"critDesc", critDesc));
           }
        }
        if(!isNullorEmpty(classification)){
           if(classification.contains("%") || classification.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"classification", classification));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"classification", classification));
           }
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"critCode"));
        List<IpCommCrit> response = queryList(IpCommCrit.class, conditions, orderConditions);
        for(IpCommCrit entry : response) {
            entry.setIsReviewTextRevised("F");
        }
        return response;
    }

    public IpCommCritHist getIpCommonCriteriaHistWithMaxRev(String businessUnit, String critCode){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();

        CriteriaQuery<IpCommCritHist> criteriaQuery = builder.createQuery(IpCommCritHist.class);
        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<IpCommCritHist> root = criteriaQuery.from(IpCommCritHist.class);
        Root<IpCommCritHist> subRoot = subquery.from(IpCommCritHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(subRoot.get("critCode"), critCode));
        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        subquery.select(builder.max(subRoot.get("critRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("critCode"), critCode));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("critRev"), subquery));

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        IpCommCritHist response = session.createQuery(criteriaQuery).uniqueResult();

        if(response != null) {
            response.setIsReviewTextRevised("F");
        }

        return response;
    }

    public List<AmCommCrit> getAmCommonCriteriaList(List<String> businessUnits, String critCode, String critDesc){
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT ");
        sb.append("crit.CRIT_SN, crit.CRIT_CODE, crit.CRIT_DESC, crit.CRIT_REV, crit.CRIT_DATE, crit.CRIT_CODE_ORDER, crit.WHO_MODIFIED, \n");
        sb.append("crit.SKILL_LEVEL, crit.INST_MTSN, crit.MIN_SCORE, crit.MAX_SCORE, crit.WEIGHT, crit.PASS_FAIL_REQUIRED, crit.R_STATUS, \n");
        sb.append("crit.ATTACHMENT_GRP, crit.BUSINESS_UNIT, crit.ATTACHMENT_GRP_TEMPLATE, crit.AM_COMM_CRIT_PK \n");
        sb.append("FROM AM_COMM_CRIT crit \n ");
        sb.append("WHERE crit.BUSINESS_UNIT IN :businessUnitList \n");
        sb.append(" AND crit.CRIT_REV = (select max(tr.CRIT_REV) from AM_COMM_CRIT tr where crit.CRIT_CODE = tr.CRIT_CODE and crit.BUSINESS_UNIT = tr.BUSINESS_UNIT) \n");

        if(!isNullorEmpty(critCode)){
           if(critCode.contains("%") || critCode.contains("_")){
                sb.append(" AND crit.CRIT_CODE like :critCode \n");
           }else{
               sb.append(" AND crit.CRIT_CODE = :critCode \n");
           }
        }
        if(!isNullorEmpty(critDesc)){
           if(critDesc.contains("%") || critDesc.contains("_")){
               sb.append(" AND crit.CRIT_DESC like :critDesc \n");
           }else{
               sb.append(" AND crit.CRIT_DESC = :critDesc \n");
           }
        }
        sb.append(" AND crit.R_STATUS = 'A' \n");
        sb.append(" ORDER BY crit.CRIT_CODE ASC \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnits);

        if(!isNullorEmpty(critCode)){
            query.setParameter("critCode", critCode);
        }
        if(!isNullorEmpty(critDesc)){
            query.setParameter("critDesc", critDesc);
        }

        List<Object[]> qlist = query.list();
        List<AmCommCrit> response = new ArrayList<>();
        for ( Object item[] : qlist ){
            AmCommCrit crit = new AmCommCrit();
            crit.setCritSn(((Number) item[0]).longValue() );
            crit.setCritCode(getStringValueFromQueryResult(item[1]));
            crit.setCritDesc(getStringValueFromQueryResult(item[2]));
            crit.setCritRev(((Number) item[3]).longValue() );
            if(item[4] != null) {
                crit.setCritDate((Date) item[4] );
            }
            if(item[5] != null){
               crit.setCritCodeOrder( ((Number) item[5]).longValue() );
            }
            crit.setWhoModified(getStringValueFromQueryResult(item[6]));
            crit.setSkillLevel(getStringValueFromQueryResult(item[7]));
            if(item[8] != null){
                crit.setInstMtsn(((Number) item[8]).longValue() );
            }
            if(item[9] != null){
                crit.setMinScore( (BigDecimal)item[9] );
            }
            if(item[10] != null){
                crit.setMaxScore( (BigDecimal)item[10] );
            }
            if(item[11] != null){
                crit.setWeight( (BigDecimal)item[11] );
            }
            crit.setPassFailRequired(getStringValueFromQueryResult(item[12]));
            crit.setRStatus(getStringValueFromQueryResult(item[13]));
            if(item[14] != null){
                crit.setAttachmentGrp(((Number) item[14]).longValue() );
            }
            crit.setBusinessUnit(getStringValueFromQueryResult(item[15]));
            if(item[16] != null){
                crit.setAttachmentGrpTemplate(((Number) item[16]).longValue() );
            }
            crit.setAmCommCritPk(((Number) item[17]).longValue() );
            response.add(crit);
        }

        return response;
    }

    public List<AmCommCrit> getAmCommonCriteriaList(List<String> businessUnits, String critCode, String critDesc, String RStatus, boolean queryActiveInactive){

        StringBuilder sb = new StringBuilder();

        sb.append("SELECT \n");
        sb.append("ACC.CRIT_SN, \n");
        sb.append("ACC.CRIT_CODE, \n");
        sb.append("ACC.CRIT_DESC, \n");
        sb.append("ACC.CRIT_REV, \n");
        sb.append("ACC.CRIT_DATE, \n");
        sb.append("ACC.CRIT_CODE_ORDER, \n");
        sb.append("ACC.WHO_MODIFIED, \n");
        sb.append("ACC.SKILL_LEVEL, \n");
        sb.append("ACC.INST_MTSN, \n");
        sb.append("ACC.MIN_SCORE, \n");
        sb.append("ACC.MAX_SCORE, \n");
        sb.append("ACC.WEIGHT, \n");
        sb.append("ACC.PASS_FAIL_REQUIRED, \n");
        sb.append("ACC.R_STATUS, \n");
        sb.append("ACC.ATTACHMENT_GRP, \n");
        sb.append("ACC.BUSINESS_UNIT, \n");
        sb.append("ACC.ATTACHMENT_GRP_TEMPLATE, \n");
        sb.append("ACC.AM_COMM_CRIT_PK \n");
        sb.append(" FROM AM_COMM_CRIT  ACC \n");
        sb.append(" WHERE 1 = 1 \n");
        sb.append(" AND ACC.BUSINESS_UNIT IN :businessUnitList \n");

        if(!queryActiveInactive) {
            if(!isNullorEmpty(RStatus)){
                sb.append(" AND ACC.R_STATUS = :RStatus \n");
            } else {
                sb.append(" AND ACC.R_STATUS = 'A' \n");
            }
        }

        sb.append(" AND ACC.CRIT_REV = (select max(tr.CRIT_REV) from AM_COMM_CRIT tr where ACC.CRIT_CODE = tr.CRIT_CODE and ACC.BUSINESS_UNIT = tr.BUSINESS_UNIT) \n");
        if(!isNullorEmpty(critCode)){
           if(critCode.contains("%") || critCode.contains("_")){
                sb.append(" AND ACC.CRIT_CODE like :critCode \n");
           }else{
               sb.append(" AND ACC.CRIT_CODE = :critCode \n");
           }
        }
        if(!isNullorEmpty(critDesc)){
           if(critDesc.contains("%") || critDesc.contains("_")){
               sb.append(" AND ACC.CRIT_DESC like :critDesc \n");
           }else{
               sb.append(" AND ACC.CRIT_DESC = :critDesc \n");
           }
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnits);
        if(!queryActiveInactive && !isNullorEmpty(RStatus)){
            query.setParameter("RStatus", RStatus);
        }

        if(!isNullorEmpty(critCode)){
            query.setParameter("critCode", critCode);
        }
        if(!isNullorEmpty(critDesc)){
            query.setParameter("critDesc", critDesc);
        }

        List<Object[]> qlist = query.list();
        List<AmCommCrit> response = new ArrayList<>();
        for ( Object item[] : qlist ){
            AmCommCrit crit = new AmCommCrit();
            crit.setCritSn(((Number) item[0]).longValue() );
            crit.setCritCode((String) item[1] );
            crit.setCritDesc((String) item[2] );
            crit.setCritRev(((Number) item[3]).longValue() );
            crit.setCritDate((Date) item[4] );
            if(item[5] != null){
               crit.setCritCodeOrder( ((Number) item[5]).longValue() );
            }
            crit.setWhoModified((String) item[6] );
            crit.setSkillLevel((String) item[7] );
            if(item[8] != null){
                crit.setInstMtsn(((Number) item[8]).longValue() );
            }
            if(item[9] != null){
                crit.setMinScore( new BigDecimal(item[9].toString()) );
            }
            if(item[10] != null){
                crit.setMaxScore( new BigDecimal(item[10].toString()) );
            }
            if(item[11] != null){
                crit.setWeight( new BigDecimal(item[11].toString()) );
            }
            crit.setPassFailRequired((String) item[12] );
            crit.setRStatus((String) item[13] );
            if(item[14] != null){
                crit.setAttachmentGrp(((Number) item[14]).longValue() );
            }
            crit.setBusinessUnit((String) item[15] );
            if(item[16] != null){
                crit.setAttachmentGrpTemplate(((Number) item[16]).longValue() );
            }
            crit.setAmCommCritPk(((Number) item[17]).longValue() );
            response.add(crit);
        }

        return response;
    }

    public List<IpCommCrit> queryIpCommonCriteriaList(List<String> businessUnits, String critCode, String skillLevel,String accountability, String defectLocation, String referenceLocation, Date critDate, String whoModified, String critStatus, String approvedBy, String completedBy, Date dateApproved, Date dateCompleted,String classification, String critDesc, String prvntIfPriorCritIncmp, String approved, String completed, boolean requireRevision, String machineDataDeviceId){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!isNullorEmpty(critCode)){
           if(critCode.contains("%") || critCode.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"critCode", critCode));
           }
        }
        if(!isNullorEmpty(skillLevel)){
           if(skillLevel.contains("%") || skillLevel.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", skillLevel));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"skillLevel", skillLevel));
           }
        }
        if(!isNullorEmpty((accountability))) {
            conditions.add(new QueryCondition(ConditionType.EQ,"accountability", accountability));
        }
        if(!isNullorEmpty(classification)){
           if(classification.contains("%") || classification.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"classification", classification));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"classification", classification));
           }
        }
        if(!isNullorEmpty(critDesc)){
           if(critDesc.contains("%") || critDesc.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"critDesc", critDesc));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"critDesc", critDesc));
           }
        }
        if(!isNullorEmpty(defectLocation)){
           if(defectLocation.contains("%") || defectLocation.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"defectLocation", defectLocation));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"defectLocation", defectLocation));
           }
        }
        if(!isNullorEmpty(referenceLocation)){
           if(referenceLocation.contains("%") || referenceLocation.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"referenceLocation", referenceLocation));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"referenceLocation", referenceLocation));
           }
        }
        if(critDate != null){
            conditions.add(new QueryCondition(ConditionType.GE,"critDate", critDate));
            conditions.add(new QueryCondition(ConditionType.LT, "critDate", dateUtils.addDay(critDate, 1)));
        }
        if(!isNullorEmpty(whoModified)){
           if(whoModified.contains("%") || whoModified.contains("_")){
               conditions.add(new QueryCondition(ConditionType.LIKE,"whoModified", whoModified));
           }else{
               conditions.add(new QueryCondition(ConditionType.EQ,"whoModified", whoModified));
           }
        }
        if(!isNullorEmpty(critStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"critStatus", critStatus));
        }
        if(!isNullorEmpty(approvedBy)) {
            if(approvedBy.contains("%") || approvedBy.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE,"approvedBy", approvedBy));
           }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "approvedBy", approvedBy));
           }
        }
        if(!isNullorEmpty(completedBy)) {
            if(completedBy.contains("%") || completedBy.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE,"completedBy", completedBy));
           }else{
                conditions.add(new QueryCondition(ConditionType.EQ,"completedBy", completedBy));
           }
        }
        if(dateApproved != null){
            conditions.add(new QueryCondition(ConditionType.GE,"dateApproved", dateUtils.addDay(dateApproved, -1)));
            conditions.add(new QueryCondition(ConditionType.LT,"dateApproved", dateUtils.addDay(dateApproved, 1)));
        }
        if(dateCompleted != null){
            conditions.add(new QueryCondition(ConditionType.GE, "dateCompleted", dateUtils.addDay(dateCompleted, -1)));
            conditions.add(new QueryCondition(ConditionType.LT,"dateCompleted", dateUtils.addDay(dateCompleted, 1)));
        }
        if(requireRevision) {
            conditions.add(new QueryCondition(ConditionType.EQ,"requireRevision", "T"));
        }
        if(!isNullorEmpty(prvntIfPriorCritIncmp)) {
            if("T".equals(prvntIfPriorCritIncmp)) {
                conditions.add(new QueryCondition(ConditionType.EQ,"prvntIfPriorCritIncmp", "T"));
            } else if ("F".equals(prvntIfPriorCritIncmp)) {
                conditions.add(new QueryCondition(ConditionType.EQ,"prvntIfPriorCritIncmp", "F"));
            }
        }
        if(!isNullorEmpty(approved)) {
            if("T".equals(approved)) {
                conditions.add(new QueryCondition(ConditionType.NOT_NULL, "dateApproved", null));
            } else if("F".equals(approved)) {
                conditions.add(new QueryCondition(ConditionType.NULL,"dateApproved", null));
            }
        }
        if(!isNullorEmpty(completed)) {
            if("T".equals(completed)) {
                conditions.add(new QueryCondition(ConditionType.NOT_NULL,"dateCompleted", null));
            } else if("F".equals(completed)) {
                conditions.add(new QueryCondition(ConditionType.NULL,"dateCompleted", null));
            }
        }
        if(!isNullorEmpty(machineDataDeviceId)) {
            if(machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")){
                conditions.add(new QueryCondition(ConditionType.LIKE,"machineDataDeviceId", machineDataDeviceId));
           }else{
                conditions.add(new QueryCondition(ConditionType.EQ, "machineDataDeviceId", machineDataDeviceId));
           }
        }
        List<IpCommCrit> response = queryList(IpCommCrit.class, conditions);
        for(IpCommCrit entry : response) {
            entry.setIsReviewTextRevised("F");
        }
        return response;
    }

    //grab list of active opToComCriteria
    public OperationCodeToCommonCriteriaResponseListDTO getOperationToCommonCriteriaList(String operationCode, List<String> businessUnits, String critCode, String parentBu){
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT IP_OPERATION_TO_CRIT.CRIT_CODE \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",IP_OPERATION_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_OPERATION_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_OPERATION_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATED_BUSINESS_UNIT \n");
        sb.append(",IP_OPERATION_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_OPERATION_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_OPERATION_TO_CRIT.IP_OPERATION_TO_CRIT_PK \n");
        sb.append("FROM IP_OPERATION_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_OPERATION_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        if(isNullorEmpty(parentBu)) {
            sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        } else {
            sb.append("AND (IP_OPERATION_TO_CRIT.BUSINESS_UNIT = ICC.BUSINESS_UNIT OR ICC.BUSINESS_UNIT = :parentBu ) \n");
        }
        sb.append("LEFT JOIN IP_OPERATION_TO_CRIT_EXT \n");
        sb.append("ON IP_OPERATION_TO_CRIT_EXT.IP_OPERATION_TO_CRIT_PK = IP_OPERATION_TO_CRIT.IP_OPERATION_TO_CRIT_PK \n");
        sb.append("WHERE \n");
        if (!isNullorEmpty(operationCode)) {
            sb.append("IP_OPERATION_TO_CRIT.OPERATION_CODE = :operationCode AND\n");
        }

        sb.append("IP_OPERATION_TO_CRIT.BUSINESS_UNIT in (:businessUnits) \n");
        sb.append("AND (IP_OPERATION_TO_CRIT_EXT.R_STATUS IS NULL OR IP_OPERATION_TO_CRIT_EXT.R_STATUS = 'A')");

        if (!isNullorEmpty(critCode)) {
            sb.append("AND IP_OPERATION_TO_CRIT.CRIT_CODE = :critCode\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!isNullorEmpty(operationCode)) {
            query.setParameter("operationCode", operationCode);
        }

        query.setParameter("businessUnits", businessUnits);

        if (!isNullorEmpty(critCode)) {
            query.setParameter("critCode", critCode);
        }

        if(!isNullorEmpty(parentBu)) {
            query.setParameter("parentBu", parentBu);
        }

        List<Object[]> qlist = query.list();
        OperationCodeToCommonCriteriaResponseListDTO response = new OperationCodeToCommonCriteriaResponseListDTO();
        List<OperationCodeToCommonCriteriaResponseDTO> criteriaList = new ArrayList<OperationCodeToCommonCriteriaResponseDTO>();
        for ( Object item[] : qlist ){
            OperationCodeToCommonCriteriaResponseDTO opCodeComCrit = new OperationCodeToCommonCriteriaResponseDTO();
            opCodeComCrit.setCriteriaCode( (String) item[0] );
            opCodeComCrit.setDescription( (String) item[1] );
            opCodeComCrit.setCritCodeOrder( item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
            opCodeComCrit.setRevisedBy((String) item[3]);
            opCodeComCrit.setDateRevised( (item[4] != null) ? (Date)item[4] : null);
            opCodeComCrit.setOriginatingBusinessUnit( (String) item[5] );
            opCodeComCrit.setBusinessUnit( (String) item[6] );
            opCodeComCrit.setWarehouse( (String) item[7] );
            opCodeComCrit.setIpOperationToCritPk(((BigDecimal) item[8]).longValue());

            criteriaList.add(opCodeComCrit);
        }
        response.setCriteriaList(criteriaList);
        return response;
    }
    //grab singular opToComCriteria
    public IpOperationToCrit getOperationCodeToCommonCriteria(String operationCode, String criteriaCode, List<String> businessUnits){
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();

        sb.append("SELECT DISTINCT IP_OPERATION_TO_CRIT.OPERATION_CODE \n");
        sb.append(",IP_OPERATION_TO_CRIT.CRIT_CODE \n");
        sb.append(",IP_OPERATION_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_OPERATION_TO_CRIT.IP_OPERATION_TO_CRIT_PK \n");
        sb.append(",IP_OPERATION_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_OPERATION_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_OPERATION_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_OPERATION_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATING_BUSINESS_UNIT \n");
        sb.append("FROM IP_OPERATION_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_OPERATION_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append("LEFT JOIN IP_OPERATION_TO_CRIT_EXT \n");
        sb.append("ON IP_OPERATION_TO_CRIT_EXT.IP_OPERATION_TO_CRIT_PK = IP_OPERATION_TO_CRIT.IP_OPERATION_TO_CRIT_PK \n");
        sb.append("WHERE IP_OPERATION_TO_CRIT.OPERATION_CODE = :operationCode \n");
        sb.append("AND IP_OPERATION_TO_CRIT.CRIT_CODE = :criteriaCode \n");
        sb.append("AND IP_OPERATION_TO_CRIT.BUSINESS_UNIT in (:businessUnits) \n");
        sb.append("AND (IP_OPERATION_TO_CRIT_EXT.R_STATUS IS NULL OR IP_OPERATION_TO_CRIT_EXT.R_STATUS = 'A')");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameter("criteriaCode", criteriaCode);
        query.setParameter("businessUnits", businessUnits);

        IpOperationToCrit result = null;

        Object[] qItem = (Object[]) query.uniqueResult();
        if(qItem != null){
            result = new IpOperationToCrit();
            result.setOperationCode((String) qItem[0]);
            result.setCritCode((String) qItem[1]);
            result.setCritCodeOrder(qItem[2] != null ? ((BigDecimal) qItem[2]).longValue() : null);
            result.setIpOperationToCritPk(((BigDecimal) qItem[3]).longValue());
            result.setBusinessUnit((String) qItem[4]);
            result.setWarehouse((String) qItem[5]);
            result.setRevisedBy((String) qItem[6]);
            result.setDateRevised((qItem[7] != null) ? (Date)qItem[7] : null);
            result.setDescription((String) qItem[8]);
            result.setOriginatingBusinessUnit((String) qItem[9]);
        }

        return result;
    }


    //insert/updateRelation any opCodeToComCriteria. if rStatus is "I", sets to "A" and continues
    //save op to common criteria relation, save to op_to_crit_ext in same transaction by grabbing new ip_operation_to_crit_pk
    public boolean createOrUpdateOperationCodeToCommonCriteria(OperationToCommonCriteriaRequestDTO request, List<String> businessUnitList) throws Exception{
        IpOperationToCrit opCrit = new IpOperationToCrit();
        IpOperationToCritExt opCritExt = new IpOperationToCritExt();

        System.out.println("WAREHOUSE: " + request.getWarehouse());

        Transaction tx = null;
        Session session = sessionFactory.openSession();//change to getCurrentSession
        Boolean isSuccess = false;

        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);

            copyProperties(request, opCrit);
            opCrit.setCritCode(request.getCriteriaCode());
            session.saveOrUpdate(opCrit);

            opCritExt.setIpOperationToCritPk(opCrit.getIpOperationToCritPk());
            opCritExt.setRevisedBy(request.getLoginId());
            opCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
            opCritExt.setRStatus("A");
            session.saveOrUpdate(opCritExt);

            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            System.out.println("CREATE/UPDATE FAILED: " + e);
            throw e;
        }

        System.out.println("SUCCESSFULLY CREATED/UPDATED");

        return isSuccess;
    }
    //sets extension table rStatus to "I"
    public boolean deleteOperationCodeToCommonCriteria(OperationToCommonCriteriaRequestDTO request) throws Exception {
        //verify this tomorrow
        IpOperationToCrit opCrit = new IpOperationToCrit();
        IpOperationToCritExt opCritExt = new IpOperationToCritExt();
        List<QueryCondition> conditions = new ArrayList<>();
        List<QueryCondition> conditionsExt = new ArrayList<>();
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        opCrit.setOperationCode(request.getOperationCode());
        opCrit.setCritCode(request.getCriteriaCode());
        opCrit.setBusinessUnit(request.getBusinessUnit());
        try{
            tx = session.beginTransaction();
            tx.setTimeout(10000);
           // Criteria cr = session.createCriteria(IpOperationToCrit.class);
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", request.getOperationCode()));
            conditions.add(new QueryCondition(ConditionType.EQ, "critCode", request.getCriteriaCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));
            if(!isNull(request.getWarehouse())){
                conditions.add(new QueryCondition(ConditionType.EQ,"warehouse", request.getWarehouse()));
            }else{
                conditions.add(new QueryCondition(ConditionType.NULL, "warehouse", null));
            }

            IpOperationToCrit newOpCrit = querySingle(session, IpOperationToCrit.class, conditions);

           // Criteria cr2 = session.createCriteria(IpOperationToCritExt.class);
            conditionsExt.add(new QueryCondition(ConditionType.EQ, "ipOperationToCritPk", newOpCrit.getIpOperationToCritPk(), "ipOperationToCritExtId"));
           // cr2.add(Restrictions.eq("ipOperationToCritPk", newOpCrit.getIpOperationToCritPk()));
            opCritExt = (IpOperationToCritExt) querySingle(session, IpOperationToCritExt.class, conditionsExt);

            session.delete(newOpCrit);
            session.delete(opCritExt);

            tx.commit();
        } catch( Exception e ){
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
            return isSuccess;
    }

    public PartGroupToCommonCriteriaListResponseDTO getPartGroupToCommonCriteriaList(String partGroup, List<String> businessUnitList, String critCode, String parentBu){
        StringBuilder sb = new StringBuilder();

        sb.append("select IP_PGRP_TO_CRIT.CRIT_CODE \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",IP_PGRP_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_PGRP_TO_CRIT.OPERATION_CODE \n");
        sb.append(",IP_PGRP_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_PGRP_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATED_BUSINESS_UNIT \n");
        sb.append(",IP_PGRP_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_PGRP_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_PGRP_TO_CRIT.IP_PGRP_TO_CRIT_PK \n");
        sb.append("FROM IP_PGRP_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_PGRP_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        if(isNullorEmpty(parentBu)) {
            sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        } else {
            sb.append("AND (IP_PGRP_TO_CRIT.BUSINESS_UNIT = ICC.BUSINESS_UNIT OR ICC.BUSINESS_UNIT = :parentBu ) \n");
        }
        sb.append("LEFT JOIN IP_PGRP_TO_CRIT_EXT \n");
        sb.append("ON IP_PGRP_TO_CRIT_EXT.IP_PGRP_TO_CRIT_PK = IP_PGRP_TO_CRIT.IP_PGRP_TO_CRIT_PK \n");
        sb.append("WHERE \n");
        if (!isNullorEmpty(partGroup)) {
            sb.append("IP_PGRP_TO_CRIT.PART_GROUP = :partGroup AND \n");
        }
        sb.append("IP_PGRP_TO_CRIT.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append("AND (IP_PGRP_TO_CRIT_EXT.R_STATUS IS NULL OR IP_PGRP_TO_CRIT_EXT.R_STATUS = 'A') \n");

        if (!isNullorEmpty(critCode)) {
            sb.append("AND IP_PGRP_TO_CRIT.CRIT_CODE = :critCode \n");
        }


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!isNullorEmpty(partGroup)) {
            query.setParameter("partGroup", partGroup);
        }
        query.setParameter("businessUnits", businessUnitList);

        if (!isNullorEmpty(critCode)) {
            query.setParameter("critCode", critCode);
        }
        if(!isNullorEmpty(parentBu)) {
            query.setParameter("parentBu", parentBu);
        }

        List<Object[]> qlist = query.list();
        PartGroupToCommonCriteriaListResponseDTO response = new PartGroupToCommonCriteriaListResponseDTO();
        List<PartGroupToCommonCriteriaResponseDTO> criteriaList = new ArrayList<PartGroupToCommonCriteriaResponseDTO>();
        for ( Object item[] : qlist ){
            PartGroupToCommonCriteriaResponseDTO partGrpComCrit = new PartGroupToCommonCriteriaResponseDTO();
            partGrpComCrit.setCriteriaCode( (String) item[0] );
            partGrpComCrit.setDescription( (String) item[1] );
            partGrpComCrit.setCritCodeOrder( item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
            partGrpComCrit.setOperationCode( (String) item[3]);
            partGrpComCrit.setRevisedBy((String) item[4]);
            partGrpComCrit.setDateRevised( (item[5] != null) ? (Date)item[5] : null);
            partGrpComCrit.setOriginatingBusinessUnit( (String) item[6] );
            partGrpComCrit.setBusinessUnit( (String) item[7] );
            partGrpComCrit.setWarehouse((String) item[8]);
            partGrpComCrit.setIpPgrpToCritPk(item[9] != null ? ((BigDecimal) item[9]).longValue() : 0L);

            criteriaList.add(partGrpComCrit);
        }
        response.setCriteriaList(criteriaList);

        return response;
    }
    //grab singular part group to common criteria record.
    //includes criteria description and extension values.
    public IpPgrpToCrit getPartGroupToCommonCriteria(String partGroup, String criteriaCode, List<String> businessUnitList){
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();

        sb.append("SELECT DISTINCT IP_PGRP_TO_CRIT.PART_GROUP \n");
        sb.append(",IP_PGRP_TO_CRIT.CRIT_CODE \n");
        sb.append(",IP_PGRP_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_PGRP_TO_CRIT.IP_PGRP_TO_CRIT_PK \n");
        sb.append(",IP_PGRP_TO_CRIT.OPERATION_CODE \n");
        sb.append(",IP_PGRP_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_PGRP_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_PGRP_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_PGRP_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATING_BUSINESS_UNIT \n");
        sb.append("FROM IP_PGRP_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_PGRP_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("LEFT JOIN IP_PGRP_TO_CRIT_EXT \n");
        sb.append("ON IP_PGRP_TO_CRIT_EXT.IP_PGRP_TO_CRIT_PK = IP_PGRP_TO_CRIT.IP_PGRP_TO_CRIT_PK \n");
        sb.append("WHERE IP_PGRP_TO_CRIT.PART_GROUP = :partGroup \n");
        sb.append("AND IP_PGRP_TO_CRIT.CRIT_CODE = :criteriaCode \n");
        sb.append("AND IP_PGRP_TO_CRIT.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("AND (IP_PGRP_TO_CRIT_EXT.R_STATUS IS NULL OR IP_PGRP_TO_CRIT_EXT.R_STATUS = 'A') \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("partGroup", partGroup);
        query.setParameter("criteriaCode", criteriaCode);
        query.setParameter("businessUnitList", businessUnitList);

        IpPgrpToCrit result = null;

        Object[] qItem = (Object[]) query.uniqueResult();
        if(qItem != null){
            result = new IpPgrpToCrit();
            result.setPartGroup((String) qItem[0]);
            result.setCritCode((String) qItem[1]);
            result.setCritCodeOrder(qItem[2] != null ? ((BigDecimal) qItem[2]).longValue() : null);
            result.setIpPgrpToCritPk(((BigDecimal) qItem[3]).longValue());
            result.setOperationCode( (String) qItem[4]);
            result.setBusinessUnit((String) qItem[5]);
            result.setWarehouse((String) qItem[6]);
            result.setRevisedBy((String) qItem[7]);
            result.setDateRevised((qItem[8] != null) ? (Date)qItem[8] : null);
            result.setDescription((String) qItem[9]);
            result.setOriginatingBusinessUnit((String) qItem[10]);
        }

        return result;
    }

    public boolean createOrUpdatePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request, List<String> businessUnitList) throws Exception{
        IpPgrpToCrit pGroupCrit = new IpPgrpToCrit();
        IpPgrpToCritExt pGroupCritExt = new IpPgrpToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();//change to getCurrentSession
        Boolean isSuccess = false;

        pGroupCrit.setPartGroup(request.getPartGroup());
        pGroupCrit.setCritCode(request.getCriteriaCode());
        pGroupCrit.setCritCodeOrder(request.getCritCodeOrder());
        pGroupCrit.setOperationCode(request.getOperationCode());
        pGroupCrit.setBusinessUnit(request.getBusinessUnit());
        pGroupCrit.setWarehouse(request.getWarehouse());
        pGroupCrit.setRevisedBy(request.getLoginId());
        pGroupCrit.setDateRevised(dateUtils.getCurrentUTCDate());

        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);
           // Criteria pGroupExistsCrit = session.createCriteria(IpPgrpToCrit.class);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "partGroup", request.getPartGroup()));
            conditions.add(new QueryCondition(ConditionType.EQ, "critCode", request.getCriteriaCode()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));

            IpPgrpToCrit pgCritExists = querySingle(session, IpPgrpToCrit.class, conditions);
            if(pgCritExists != null){
                pgCritExists.setCritCodeOrder(request.getCritCodeOrder());
                pgCritExists.setOperationCode(request.getOperationCode());
                pgCritExists.setWarehouse(request.getWarehouse());
                pgCritExists.setRevisedBy(request.getLoginId());
                pgCritExists.setDateRevised(dateUtils.getCurrentUTCDate());
                session.update(pgCritExists);
            }else{
                session.save(pGroupCrit);
            }
            List<QueryCondition> conditionsPGrp = new ArrayList<>();
            conditionsPGrp.add(new QueryCondition(ConditionType.EQ,"partGroup", request.getPartGroup()));
            conditionsPGrp.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCriteriaCode()));
            conditionsPGrp.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));
            IpPgrpToCrit newPGroupCrit = querySingle(session, IpPgrpToCrit.class, conditionsPGrp);

            pGroupCritExt.setIpPgrpToCritPk(newPGroupCrit.getIpPgrpToCritPk());
            pGroupCritExt.setRevisedBy(request.getLoginId());
            pGroupCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
            pGroupCritExt.setRStatus("A");
            session.saveOrUpdate(pGroupCritExt);

            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    //sets extension table rStatus to "I"
    public boolean deletePartGroupToCommonCriteria(PartGroupToCommonCriteriaRequestDTO request) throws Exception {
        IpPgrpToCrit pGroupCrit = new IpPgrpToCrit();
        IpPgrpToCritExt pGroupCritExt = new IpPgrpToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        pGroupCrit.setPartGroup(request.getPartGroup());
        pGroupCrit.setCritCode(request.getCriteriaCode());
        pGroupCrit.setBusinessUnit(request.getBusinessUnit());
        try{
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"ipPgrpToCritPk", request.getIpPgrpToCritPk()));
            IpPgrpToCrit newOpCrit = querySingle(session, IpPgrpToCrit.class, conditions);

            List<QueryCondition> conditionsPgrp = new ArrayList<>();
            conditionsPgrp.add(new QueryCondition(ConditionType.EQ,"ipPgrpToCritPk", newOpCrit.getIpPgrpToCritPk(), "ipPgrpToCritExtId"));
            pGroupCritExt = querySingle(session, IpPgrpToCritExt.class, conditionsPgrp);

            if(pGroupCritExt != null){
                pGroupCritExt.setRStatus("I");
                pGroupCritExt.setRevisedBy(request.getLoginId());
                pGroupCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                session.update(pGroupCritExt);
            }else{
                pGroupCritExt = new IpPgrpToCritExt();
                pGroupCritExt.setIpPgrpToCritPk(newOpCrit.getIpPgrpToCritPk());
                pGroupCritExt.setRStatus("I");
                pGroupCritExt.setRevisedBy(request.getLoginId());
                pGroupCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                session.saveOrUpdate(pGroupCritExt);
            }

            tx.commit();
        } catch( Exception e ){
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
            return isSuccess;
    }

    //grab list of active IpCommodityToComCriteria
    public IpCommodityCodeToCommonCriteriaResponseListDTO getIpCommodityToCommonCriteriaList(String commRefNum, List<String> businessUnits,String critCode, String parentBu){
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT IP_COMM_TO_CRIT.CRIT_CODE \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",IP_COMM_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_COMM_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_COMM_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATED_BUSINESS_UNIT \n");
        sb.append(",IP_COMM_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_COMM_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_COMM_TO_CRIT.OPERATION_CODE \n");
        sb.append(",IP_COMM_TO_CRIT.IP_COMM_TO_CRIT_PK \n");
        sb.append("FROM IP_COMM_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_COMM_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        if(isNullorEmpty(parentBu)) {
            sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        } else {
            sb.append("AND (IP_COMM_TO_CRIT.BUSINESS_UNIT = ICC.BUSINESS_UNIT OR ICC.BUSINESS_UNIT = :parentBu ) \n");
        }
        sb.append("LEFT JOIN IP_COMM_TO_CRIT_EXT \n");
        sb.append("ON IP_COMM_TO_CRIT_EXT.IP_COMM_TO_CRIT_PK = IP_COMM_TO_CRIT.IP_COMM_TO_CRIT_PK \n");
        sb.append("WHERE \n");
        if (!isNullorEmpty(commRefNum)) {
            sb.append("IP_COMM_TO_CRIT.COMM_REF_NUM = :commRefNum AND\n");
        }
        sb.append("IP_COMM_TO_CRIT.BUSINESS_UNIT in (:businessUnits) \n");
        sb.append("AND (IP_COMM_TO_CRIT_EXT.R_STATUS IS NULL OR IP_COMM_TO_CRIT_EXT.R_STATUS = 'A') \n");

        if (!isNullorEmpty(critCode)) {
            sb.append("AND IP_COMM_TO_CRIT.CRIT_CODE = :critCode \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!isNullorEmpty(commRefNum)) {
            query.setParameter("commRefNum", commRefNum);
        }
        query.setParameterList("businessUnits", businessUnits);
        if (!isNullorEmpty(critCode)) {
            query.setParameter("critCode", critCode);
        }

        if(!isNullorEmpty(parentBu)) {
            query.setParameter("parentBu", parentBu);
        }

        List<Object[]> qlist = query.list();
        IpCommodityCodeToCommonCriteriaResponseListDTO response = new IpCommodityCodeToCommonCriteriaResponseListDTO();
        List<IpCommodityToCommonCritResponseDTO> criteriaList = new ArrayList<>();
        for ( Object item[] : qlist ){
            IpCommodityToCommonCritResponseDTO commCodeComCrit = new IpCommodityToCommonCritResponseDTO();
            commCodeComCrit.setCritCode( (String) item[0] );
            commCodeComCrit.setDescription( (String) item[1] );
            commCodeComCrit.setCritCodeOrder( item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
            commCodeComCrit.setRevisedBy((String) item[3]);
            commCodeComCrit.setDateRevised( (item[4] != null) ? (Date)item[4] : null);
            commCodeComCrit.setOriginatingBusinessUnit( (String) item[5] );
            commCodeComCrit.setBusinessUnit( (String) item[6] );
            commCodeComCrit.setWarehouse((String) item[7] );
            commCodeComCrit.setOperationCode((String) item[8] );
            commCodeComCrit.setIpCommToCritPk(item[9] != null ? ((BigDecimal) item[9]).longValue() : null);
            if (!isNullorEmpty(commRefNum)) {
                commCodeComCrit.setCommRefNum(commRefNum);
            }
            criteriaList.add(commCodeComCrit);
        }
        response.setIpCommodityToCommonCriteriaList(criteriaList);
        return response;
    }

        //grab singular opToComCriteria
    public IpCommodityToCommonCritResponseDTO getIpCommodityToCommonCriteria(String commRefNum, String criteriaCode, List<String> businessUnits){
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();

        sb.append("SELECT DISTINCT IP_COMM_TO_CRIT.OPERATION_CODE \n");
        sb.append(",IP_COMM_TO_CRIT.CRIT_CODE \n");
        sb.append(",IP_COMM_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_COMM_TO_CRIT.IP_COMM_TO_CRIT_PK \n");
        sb.append(",IP_COMM_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_COMM_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_COMM_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_COMM_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATING_BUSINESS_UNIT \n");
        sb.append("FROM IP_COMM_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_COMM_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append("LEFT JOIN IP_COMM_TO_CRIT_EXT \n");
        sb.append("ON IP_COMM_TO_CRIT_EXT.IP_COMM_TO_CRIT_PK = IP_COMM_TO_CRIT.IP_COMM_TO_CRIT_PK \n");
        sb.append("WHERE IP_COMM_TO_CRIT.COMM_REF_NUM = :commRefNum \n");
        sb.append("AND IP_COMM_TO_CRIT.CRIT_CODE = :criteriaCode \n");
        sb.append("AND IP_COMM_TO_CRIT.BUSINESS_UNIT in (:businessUnits) \n");
        sb.append("AND (IP_COMM_TO_CRIT_EXT.R_STATUS IS NULL OR IP_COMM_TO_CRIT_EXT.R_STATUS = 'A')");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("commRefNum", commRefNum);
        query.setParameter("criteriaCode", criteriaCode);
        query.setParameterList("businessUnits", businessUnits);

        IpCommodityToCommonCritResponseDTO result = null;

        Object[] qItem = (Object[]) query.uniqueResult();
        if(qItem != null){
            result = new IpCommodityToCommonCritResponseDTO();
            result.setOperationCode((String) qItem[0]);
            result.setCritCode((String) qItem[1]);
            result.setCritCodeOrder(qItem[2] != null ? ((BigDecimal) qItem[2]).longValue() : null);
            result.setIpCommToCritPk(((BigDecimal) qItem[3]).longValue());
            result.setBusinessUnit((String) qItem[4]);
            result.setWarehouse((String) qItem[5]);
            result.setRevisedBy((String) qItem[6]);
            result.setDateRevised((qItem[7] != null) ? (Date)qItem[7] : null);
            result.setDescription((String) qItem[8]);
            result.setOriginatingBusinessUnit((String) qItem[9]);
        }

        return result;
    }

    public boolean createOrUpdateIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request, List<String> businessUnitList) throws Exception{
        IpCommToCrit ipCommToCrit = new IpCommToCrit();
        IpCommToCritExt ipCommToCritExt = new IpCommToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();//change to getCurrentSession
        Boolean isSuccess = false;

        ipCommToCrit.setIpCommToCritPk(request.getIpCommToCritPk());
        ipCommToCrit.setCommRefNum(request.getCommRefNum());
        ipCommToCrit.setCritCode(request.getCritCode());
        ipCommToCrit.setCritCodeOrder(request.getCritCodeOrder());
        ipCommToCrit.setOperationCode(request.getOperationCode());
        ipCommToCrit.setBusinessUnit(request.getBusinessUnit());
        ipCommToCrit.setWarehouse(request.getWarehouse());

        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"commRefNum", request.getCommRefNum()));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCritCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));

            IpCommToCrit ipCommCritExists = querySingle(session, IpCommToCrit.class, conditions);
            if(ipCommCritExists != null){
                ipCommCritExists.setCritCodeOrder(request.getCritCodeOrder());
                ipCommCritExists.setOperationCode(request.getOperationCode());
                ipCommCritExists.setWarehouse(request.getWarehouse());
                session.update(ipCommCritExists);
            }else{
                session.save(ipCommToCrit);
            }
            System.out.println("ipCommToCrit PK :"+ String.valueOf((ipCommToCrit.getIpCommToCritPk())));
            //Criteria cr = session.createCriteria(IpCommToCrit.class);
            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"commRefNum", request.getCommRefNum()));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCritCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));
            IpCommToCrit newIpCommToCrit = querySingle(session, IpCommToCrit.class, conditions);

            ipCommToCritExt.setIpCommToCritPk(newIpCommToCrit.getIpCommToCritPk());
            ipCommToCritExt.setRevisedBy(request.getLoginId());
            ipCommToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
            ipCommToCritExt.setrStatus("A");
            session.saveOrUpdate(ipCommToCritExt);

            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    //sets extension table rStatus to "I"
    public boolean deleteIpCommodityToCommonCriteria(IpCommodityToCommonCritRequestDTO request) throws Exception {
        IpCommToCritExt ipCommToCritExt = new IpCommToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
//        ipCommToCrit.setCommRefNum(request.getCommRefNum());
//        ipCommToCrit.setCritCode(request.getCritCode());
//        ipCommToCrit.setBusinessUnit(request.getBusinessUnit());
        try{
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"commRefNum", request.getCommRefNum()));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCritCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));
            if(!isNullorEmpty(request.getOperationCode())) {
                conditions.add(new QueryCondition(ConditionType.EQ,"operationCode", request.getOperationCode()));
            }
            if(!isNullorEmpty(request.getWarehouse())) {
                conditions.add(new QueryCondition(ConditionType.EQ,"warehouse", request.getWarehouse()));
            }
            IpCommToCrit newCommCrit = querySingle(session, IpCommToCrit.class, conditions);
            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"ipCommToCritPk", newCommCrit.getIpCommToCritPk(), "ipCommToCritExtId"));
            ipCommToCritExt = querySingle(session, IpCommToCritExt.class, conditions);

            if(ipCommToCritExt != null){
                ipCommToCritExt.setrStatus("I");
                ipCommToCritExt.setRevisedBy(request.getLoginId());
                ipCommToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                session.update(ipCommToCritExt);
            }else{
                ipCommToCritExt = new IpCommToCritExt();
                ipCommToCritExt.setIpCommToCritPk(newCommCrit.getIpCommToCritPk());
                ipCommToCritExt.setrStatus("I");
                ipCommToCritExt.setRevisedBy(request.getLoginId());
                ipCommToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
                session.saveOrUpdate(ipCommToCritExt);
            }

            tx.commit();
        } catch( Exception e ){
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
            return isSuccess;
    }

    public IpProcessToCommonCriteriaListResponseDTO getIpProcessToCommonCriteriaList(String processCode, List<String> businessUnitList, String critCode, String parentBu){
        StringBuilder sb = new StringBuilder();

        sb.append("SELECT IP_PROCESS_TO_CRIT.CRIT_CODE \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",IP_PROCESS_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_PROCESS_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_PROCESS_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATED_BUSINESS_UNIT \n");
        sb.append(",IP_PROCESS_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_PROCESS_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_PROCESS_TO_CRIT.IP_PROCESS_TO_CRIT_PK \n");
        sb.append("FROM IP_PROCESS_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_PROCESS_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        if(isNullorEmpty(parentBu)) {
            sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnits) \n");
        } else {
            sb.append("AND (IP_PROCESS_TO_CRIT.BUSINESS_UNIT = ICC.BUSINESS_UNIT OR ICC.BUSINESS_UNIT = :parentBu ) \n");
        }
        sb.append("LEFT JOIN IP_PROCESS_TO_CRIT_EXT \n");
        sb.append("ON IP_PROCESS_TO_CRIT_EXT.IP_PROCESS_TO_CRIT_PK = IP_PROCESS_TO_CRIT.IP_PROCESS_TO_CRIT_PK \n");
        sb.append("WHERE \n");
        if (!isNullorEmpty(processCode)) {
            sb.append("IP_PROCESS_TO_CRIT.PROCESS_CODE = :processCode AND\n");
        }
        sb.append("IP_PROCESS_TO_CRIT.BUSINESS_UNIT IN (:businessUnits) \n");
        sb.append("AND (IP_PROCESS_TO_CRIT_EXT.R_STATUS IS NULL OR IP_PROCESS_TO_CRIT_EXT.R_STATUS = 'A') \n");

        if (!isNullorEmpty(critCode)) {
            sb.append("AND IP_PROCESS_TO_CRIT.CRIT_CODE = :critCode \n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        if (!isNullorEmpty(processCode)) {
            query.setParameter("processCode", processCode);
        }

        query.setParameter("businessUnits", businessUnitList);

        if (!isNullorEmpty(critCode)) {
            query.setParameter("critCode", critCode);
        }
        if(!isNullorEmpty(parentBu)) {
            query.setParameter("parentBu", parentBu);
        }

        List<Object[]> qlist = query.list();
        IpProcessToCommonCriteriaListResponseDTO response = new IpProcessToCommonCriteriaListResponseDTO();
        List<IpProcessToCommonCriteriaResponseDTO> criteriaList = new ArrayList<IpProcessToCommonCriteriaResponseDTO>();
        for ( Object item[] : qlist ){
            IpProcessToCommonCriteriaResponseDTO IpProcessComCrit = new IpProcessToCommonCriteriaResponseDTO();
            IpProcessComCrit.setCriteriaCode( (String) item[0] );
            IpProcessComCrit.setDescription( (String) item[1] );
            IpProcessComCrit.setCritCodeOrder( item[2] != null ? ((BigDecimal) item[2]).longValue() : null);
            IpProcessComCrit.setRevisedBy((String) item[3]);
            IpProcessComCrit.setDateRevised( item[4] != null ? (Date)item[4] : null);
            IpProcessComCrit.setOriginatingBusinessUnit( (String) item[5] );
            IpProcessComCrit.setBusinessUnit( (String) item[6] );
            IpProcessComCrit.setWarehouse( (String) item[7] );
            IpProcessComCrit.setIpProcessToCritPk(item[8] != null ? ((BigDecimal) item[8]).longValue() : null);
            criteriaList.add(IpProcessComCrit);
        }
        response.setCriteriaList(criteriaList);

        return response;
    }


    public IpProcessToCrit getIpProcessToCommonCriteria(String processCode, String criteriaCode, List<String> businessUnitList){
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();

        sb.append("SELECT DISTINCT IP_PROCESS_TO_CRIT.PROCESS_CODE \n");
        sb.append(",IP_PROCESS_TO_CRIT.CRIT_CODE \n");
        sb.append(",IP_PROCESS_TO_CRIT.CRIT_CODE_ORDER \n");
        sb.append(",IP_PROCESS_TO_CRIT.IP_PROCESS_TO_CRIT_PK \n");
        sb.append(",IP_PROCESS_TO_CRIT.BUSINESS_UNIT \n");
        sb.append(",IP_PROCESS_TO_CRIT.WAREHOUSE \n");
        sb.append(",IP_PROCESS_TO_CRIT_EXT.REVISED_BY \n");
        sb.append(",IP_PROCESS_TO_CRIT_EXT.DATE_REVISED \n");
        sb.append(",ICC.CRIT_DESC \n");
        sb.append(",ICC.BUSINESS_UNIT AS ORIGINATING_BUSINESS_UNIT \n");
        sb.append("FROM IP_PROCESS_TO_CRIT \n");
        sb.append("INNER JOIN IP_COMM_CRIT ICC \n");
        sb.append("ON IP_PROCESS_TO_CRIT.CRIT_CODE = ICC.CRIT_CODE \n");
        sb.append("AND ICC.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("LEFT JOIN IP_PROCESS_TO_CRIT_EXT \n");
        sb.append("ON IP_PROCESS_TO_CRIT_EXT.IP_PROCESS_TO_CRIT_PK = IP_PROCESS_TO_CRIT.IP_PROCESS_TO_CRIT_PK \n");
        sb.append("WHERE IP_PROCESS_TO_CRIT.PROCESS_CODE = :processCode \n");
        sb.append("AND IP_PROCESS_TO_CRIT.CRIT_CODE = :criteriaCode \n");
        sb.append("AND IP_PROCESS_TO_CRIT.BUSINESS_UNIT IN (:businessUnitList) \n");
        sb.append("AND (IP_PROCESS_TO_CRIT_EXT.R_STATUS IS NULL OR IP_PROCESS_TO_CRIT_EXT.R_STATUS = 'A') \n");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("processCode", processCode);
        query.setParameter("criteriaCode", criteriaCode);
        query.setParameter("businessUnitList", businessUnitList);

        IpProcessToCrit result = null;

        Object[] qItem = (Object[]) query.uniqueResult();
        if(qItem != null){
            result = new IpProcessToCrit();
            result.setProcessCode((String) qItem[0]);
            result.setCritCode((String) qItem[1]);
            result.setCritCodeOrder(qItem[2] != null ? ((BigDecimal) qItem[2]).longValue() : null);
            result.setIpProcessToCritPk(((BigDecimal) qItem[3]).longValue());
            result.setBusinessUnit((String) qItem[4]);
            result.setWarehouse((String) qItem[5]);
            result.setRevisedBy((String) qItem[6]);
            result.setDateRevised((qItem[7] != null) ? (Date)qItem[7] : null);
            result.setDescription((String) qItem[8]);
            result.setOriginatingBusinessUnit((String) qItem[9]);
        }

        return result;
    }

    public boolean createOrUpdateIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request, List<String> businessUnitList) throws Exception{
        IpProcessToCrit processCrit = new IpProcessToCrit();
        IpProcessToCritExt processCritExt = new IpProcessToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();//change to getCurrentSession
        Boolean isSuccess = false;

        processCrit.setProcessCode(request.getProcessCode());
        processCrit.setCritCode(request.getCriteriaCode());
        processCrit.setCritCodeOrder(request.getCritCodeOrder());
        processCrit.setBusinessUnit(request.getBusinessUnit());
        processCrit.setWarehouse(request.getWarehouse());

        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "processCode", request.getProcessCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCriteriaCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));

            IpProcessToCrit processCritExists = querySingle(session, IpProcessToCrit.class, conditions);
            if(processCritExists != null){
                processCritExists.setCritCodeOrder(request.getCritCodeOrder());
                processCritExists.setWarehouse(request.getWarehouse());
                session.update(processCritExists);
            }else{
                session.save(processCrit);
            }

            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"processCode", request.getProcessCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"critCode", request.getCriteriaCode()));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", request.getBusinessUnit()));
            IpProcessToCrit newPGroupCrit = querySingle(session, IpProcessToCrit.class, conditions);

            processCritExt.setIpProcessToCritPk(newPGroupCrit.getIpProcessToCritPk());
            processCritExt.setRevisedBy(request.getLoginId());
            processCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
            processCritExt.setRStatus("A");
            session.saveOrUpdate(processCritExt);

            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public void updateIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request) {

        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            IpProcessToCrit processCrit = new IpProcessToCrit();
            copyProperties(request, processCrit);
            processCrit.setCritCode(request.getCriteriaCode());

            IpProcessToCrit previousProcessToCrit = getIpProcessToCrit(request.getProcessCode(),
                    request.getCriteriaCode(), request.getBusinessUnit(), session);
            List<QueryCondition> conditions = new ArrayList<>();
            if(previousProcessToCrit != null){
                conditions.add(new QueryCondition(ConditionType.EQ, "ipProcessToCritPk", previousProcessToCrit.getIpProcessToCritPk(), "ipProcessToCritExtId"));
                IpProcessToCritExt inactiveProcessToCritExt = querySingle(session, IpProcessToCritExt.class, conditions);
                if("I".equals(inactiveProcessToCritExt.getRStatus())) {
                    session.delete(previousProcessToCrit);
                    session.delete(inactiveProcessToCritExt);
                    session.flush(); //by calling flush(), we force hibernate to execute the SQL commands though that changes are not "committed" yet.
                }
                session.clear(); //by calling clear(), all objects which are currently associate with particular session will be removed or no longer associate with that Session instance
            }
            session.update(processCrit);
            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"ipProcessToCritPk", request.getIpProcessToCritPk(), "ipProcessToCritExtId"));
            IpProcessToCritExt ipProcessToCritExt = querySingle(session, IpProcessToCritExt.class, conditions);
            if(ipProcessToCritExt == null) {
                ipProcessToCritExt = new IpProcessToCritExt();
                ipProcessToCritExt.setRStatus("A");
                ipProcessToCritExt.setIpProcessToCritPk(request.getIpProcessToCritPk());
            }
            ipProcessToCritExt.setDateRevised(dateUtils.getCurrentUTCDate());
            ipProcessToCritExt.setRevisedBy(request.getLoginId());
            session.saveOrUpdate(ipProcessToCritExt);

            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;

        } finally {
            if(session != null) {
                session.close();
            }
        }
    }

    public boolean deleteIpProcessToCommonCriteria(IpProcessToCommonCriteriaRequestDTO request) throws Exception {
        IpProcessToCrit ipProcessCrit = new IpProcessToCrit();
        IpProcessToCritExt ipProcessCritExt = new IpProcessToCritExt();

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        ipProcessCrit.setProcessCode(request.getProcessCode());
        ipProcessCrit.setCritCode(request.getCriteriaCode());
        ipProcessCrit.setBusinessUnit(request.getBusinessUnit());
        List<QueryCondition> conditions = new ArrayList<>();
        try{
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            conditions.add(new QueryCondition(ConditionType.EQ, "processCode", request.getProcessCode()));
            conditions.add(new QueryCondition(ConditionType.EQ, "critCode", request.getCriteriaCode()));
            if(!isNull(request.getWarehouse())){
                conditions.add(new QueryCondition(ConditionType.EQ,"warehouse", request.getWarehouse()));
            } else {
                conditions.add((new QueryCondition(ConditionType.NULL, "warehouse", null)));
            }

            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
            IpProcessToCrit newOpCrit = querySingle(session, IpProcessToCrit.class, conditions);

            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ,"ipProcessToCritPk", newOpCrit.getIpProcessToCritPk(), "ipProcessToCritExtId"));
            ipProcessCritExt = querySingle(session, IpProcessToCritExt.class, conditions);

            Date currentDate = isNull(request.getTransactionDate()) ? dateUtils.getCurrentUTCDate() : request.getTransactionDate();
            if(ipProcessCritExt != null){
                ipProcessCritExt.setRStatus("I");
                ipProcessCritExt.setRevisedBy(request.getLoginId());
                ipProcessCritExt.setDateRevised(currentDate);
                session.update(ipProcessCritExt);
            }else{
                ipProcessCritExt = new IpProcessToCritExt();
                ipProcessCritExt.setIpProcessToCritPk(newOpCrit.getIpProcessToCritPk());
                ipProcessCritExt.setRStatus("I");
                ipProcessCritExt.setRevisedBy(request.getLoginId());
                ipProcessCritExt.setDateRevised(currentDate);
                session.saveOrUpdate(ipProcessCritExt);
            }

            tx.commit();
        } catch( Exception e ){
            tx.rollback();
            throw e;
        } finally {
            session.close();
        }
            return isSuccess;
    }

    public IpProcessToCrit getIpProcessToCrit(String processCode, String critCode, String businessUnit, Session session) {
        IpProcessToCrit response;
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.EQ, "processCode", processCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(session != null) {
            response = querySingle(session, IpProcessToCrit.class, conditions);
        } else {
            response = querySingle(IpProcessToCrit.class, conditions);
        }
        return response;
    }

    public AmCommCrit getAmCommCrit(String critCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if(!isNullorEmpty(critCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));
        }
        AmCommCrit amCommCritList = querySingle(AmCommCrit.class, conditions);
        return amCommCritList;
    }

    public AmAuditToCrit getAmToCommCrit(String critCode, String auditTypeCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        if(!isNullorEmpty(critCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", critCode));
        }
        if(!isNullorEmpty(auditTypeCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE,"auditTypeCode", auditTypeCode));
        }
        AmAuditToCrit amCommCritList = querySingle(AmAuditToCrit.class, conditions);
        return amCommCritList;
    }

    public List<GProcessCodes> getAmProcessCode(String processCode, String processDesc, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList();
        List<OrderCondition> orderConditions = new ArrayList();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"appliesToAm", "T"));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC,"processCode"));
        if(!isNullorEmpty(processCode)){
            conditions.add(new QueryCondition(ConditionType.LIKE,"processCode", processCode));
        }
        if(!isNullorEmpty(processDesc)){
            conditions.add(new QueryCondition(ConditionType.LIKE,"processDesc", processDesc));
        }
        List<GProcessCodes> response = queryList(GProcessCodes.class, conditions, orderConditions);
        return response;
    }

    public List<UserSkillLevelAccessInfo> getIpRequiredSkillLevelList(String critCode, Long ipsn, List<String> businessUnits, String loginId) throws SQLException {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT IP_RESULT.SKILL_LEVEL, \n" +
                        " G_INSP_SKILL_LEVEL.SKILL_DESC, \n" +
                        " G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED, \n" +
                        " G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, \n" +
                        " G_SKILLS_TO_EMP.DATE_EXTENDED \n" +
                        " FROM IP_RESULT \n" +
                        " LEFT JOIN G_SKILLS_TO_EMP \n" +
                        " ON IP_RESULT.SKILL_LEVEL    = G_SKILLS_TO_EMP.SKILL_LEVEL \n" +
                        " AND IP_RESULT.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT \n" +
                        " AND G_SKILLS_TO_EMP.R_STATUS  = 'A' "+
                        " AND G_SKILLS_TO_EMP.LOGINID            = :loginId \n" +
                        " LEFT JOIN G_INSP_SKILL_LEVEL \n" +
                        " ON IP_RESULT.SKILL_LEVEL      = G_INSP_SKILL_LEVEL.SKILL_LEVEL \n" +
                        " AND IP_RESULT.BUSINESS_UNIT   = G_INSP_SKILL_LEVEL.BUSINESS_UNIT \n" +
                        " WHERE IP_RESULT.BUSINESS_UNIT IN (:businessUnit) \n" +
                        " AND IP_RESULT.IP_RESULT_PK = :ipsn \n" +
                        " AND IP_RESULT.SKILL_LEVEL IS NOT NULL  \n ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("            AND IP_RESULT.SKILL_LEVEL <> '' \n ");
        }
        sql.append(" AND IP_RESULT.CRIT_CODE  = :critCode ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnits);
        query.setParameter("critCode", critCode);
        query.setParameter("ipsn", ipsn);
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list();
        Date today =  dateUtils.getCurrentUTCDate();
        List<UserSkillLevelAccessInfo> response = new ArrayList<>();
        for(Object[] element : queryResult){
            UserSkillLevelAccessInfo record = new UserSkillLevelAccessInfo(element, today);
            response.add(record);
        }
        return response;
    }

    public List<RiClauseToCrit> getRiClauseToCritList(String clauseCode, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiClauseToCrit> criteria = builder.createQuery(RiClauseToCrit.class);
        Root<RiClauseToCrit> root = criteria.from(RiClauseToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("clauseCode"), clauseCode));
        predicates.add(builder.equal(root.get("critCode"), critCode));

        if(!isNullorEmpty(warehouse)){
            Predicate wareHouseNullPredicate = builder.isNull(root.get("warehouse"));
            Predicate warehouseValueCheckPredicate = builder.equal(root.get("warehouse"), warehouse);
            Predicate warehousePredicate = builder.or(wareHouseNullPredicate, warehouseValueCheckPredicate);

            predicates.add(warehousePredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiClauseToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<RiCommToCrit> getRiCommodityToCritList(String commRefNum, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCommToCrit> criteria = builder.createQuery(RiCommToCrit.class);
        Root<RiCommToCrit> root = criteria.from(RiCommToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("commRefNum"), commRefNum));
        predicates.add(builder.equal(root.get("critCode"), critCode));

        if(!isNullorEmpty(warehouse)){
            Predicate wareHouseNullPredicate = builder.isNull(root.get("warehouse"));
            Predicate warehouseValueCheckPredicate = builder.equal(root.get("warehouse"), warehouse);
            Predicate warehousePredicate = builder.or(wareHouseNullPredicate, warehouseValueCheckPredicate);

            predicates.add(warehousePredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCommToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<RiPgrpToCrit> getRiPartGroupToCritList(String partGroup, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiPgrpToCrit> criteria = builder.createQuery(RiPgrpToCrit.class);
        Root<RiPgrpToCrit> root = criteria.from(RiPgrpToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("partGroup"), partGroup));
        predicates.add(builder.equal(root.get("critCode"), critCode));

        if(!isNullorEmpty(warehouse)){
            Predicate wareHouseNullPredicate = builder.isNull(root.get("warehouse"));
            Predicate warehouseValueCheckPredicate = builder.equal(root.get("warehouse"), warehouse);
            Predicate warehousePredicate = builder.or(wareHouseNullPredicate, warehouseValueCheckPredicate);

            predicates.add(warehousePredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiPgrpToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public List<IpCommToCrit> getIpCommtoCritList(String commRefNum, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" Select iptc.COMM_REF_NUM,\n");
        sql.append(" iptc.CRIT_CODE,\n");
        sql.append(" iptc.CRIT_CODE_ORDER,\n");
        sql.append(" iptc.OPERATION_CODE,\n");
        sql.append(" iptc.BUSINESS_UNIT,\n");
        sql.append(" iptc.IP_COMM_TO_CRIT_PK,\n");
        sql.append(" iptc.WAREHOUSE,\n");
        sql.append(" iptce.REVISED_BY,\n");
        sql.append(" iptce.DATE_REVISED,\n");
        sql.append(" iptce.R_STATUS\n");
        sql.append(" FROM IP_COMM_TO_CRIT iptc\n");
        sql.append(" JOIN IP_COMM_TO_CRIT_EXT iptce\n");
        sql.append(" ON iptc.IP_COMM_TO_CRIT_PK = iptce.IP_COMM_TO_CRIT_PK\n");
        sql.append(" WHERE iptc.COMM_REF_NUM = :commRefNum\n");
        sql.append(" AND iptc.CRIT_CODE = :critCode\n");
        sql.append(" AND iptc.BUSINESS_UNIT in (:businessUnitList)\n");
        if(!isNullorEmpty(warehouse)) {
            sql.append("AND ( iptc.WAREHOUSE is NULL ");
            sql.append(" OR iptc.WAREHOUSE = :warehouse)\n");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("commRefNum", commRefNum);
        query.setParameter("critCode", critCode);
        query.setParameterList("businessUnitList", businessUnits);

        if(!isNullorEmpty(warehouse)) {
            query.setParameter("warehouse", warehouse);
        }
        List<Object[]> queryResponse = query.list();
        List<IpCommToCrit> response = new ArrayList<>();
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] element : queryResponse) {
                IpCommToCrit commToCrit = new IpCommToCrit();
                commToCrit.setCommRefNum((String) element[0]);
                commToCrit.setCritCode((String) element[1]);
                commToCrit.setCritCodeOrder(element[2] != null ? ((Number) element[2]).longValue() : null);
                commToCrit.setOperationCode((String) element[3]);
                commToCrit.setBusinessUnit((String) element[4]);
                commToCrit.setIpCommToCritPk(element[5] != null ? ((Number) element[5]).longValue() : 0);
                commToCrit.setWarehouse((String) element[6]);
                commToCrit.setRevisedBy((String) element[7]);
                commToCrit.setDateRevised(element[8] != null ? (Date) element[8] : null);
                commToCrit.setrStatus((String) element[9]);
                response.add(commToCrit);
            }
        }
        return response;
    }

    public List<IpOperationToCrit> getIpOperationtoCritList(String operationCode, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpOperationToCrit> criteria = builder.createQuery(IpOperationToCrit.class);
        Root<IpOperationToCrit> root = criteria.from(IpOperationToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("operationCode"), operationCode));
        predicates.add(builder.equal(root.get("critCode"), critCode));

        if(!isNullorEmpty(warehouse)){
            Predicate wareHouseNullPredicate = builder.isNull(root.get("warehouse"));
            Predicate warehouseValueCheckPredicate = builder.equal(root.get("warehouse"), warehouse);
            Predicate warehousePredicate = builder.or(wareHouseNullPredicate, warehouseValueCheckPredicate);

            predicates.add(warehousePredicate);
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<IpOperationToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public IpOperationToCrit getIpOperationtoCrit(String operationCode, String critCode, String warehouse, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpOperationToCrit> criteria = builder.createQuery(IpOperationToCrit.class);
        Root<IpOperationToCrit> root = criteria.from(IpOperationToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        predicates.add(builder.equal(root.get("operationCode"), operationCode));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        if(!isNullorEmpty(warehouse)){
            predicates.add(builder.equal(root.get("warehouse"), warehouse));
        }else{
            predicates.add(builder.isNull(root.get("warehouse")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).distinct(true);
        List<IpOperationToCrit> response = session.createQuery(criteria).getResultList();
        return response.get(0);
    }

    public List<IpPgrpToCrit> getIpPgrpToCritList(String partGroup, String critCode, String warehouse, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" Select iptc.PART_GROUP,\n");
        sql.append(" iptc.CRIT_CODE,\n");
        sql.append(" IPTC.CRIT_CODE_ORDER,\n");
        sql.append(" iptc.OPERATION_CODE,\n");
        sql.append(" iptc.BUSINESS_UNIT,\n");
        sql.append(" iptc.IP_PGRP_TO_CRIT_PK,\n");
        sql.append(" iptc.WAREHOUSE,\n");
        sql.append(" iptce.REVISED_BY,\n");
        sql.append(" iptce.DATE_REVISED,\n");
        sql.append(" iptce.R_STATUS\n");
        sql.append(" FROM IP_PGRP_TO_CRIT iptc\n");
        sql.append(" JOIN IP_PGRP_TO_CRIT_EXT iptce\n");
        sql.append(" ON iptc.IP_PGRP_TO_CRIT_PK = iptce.IP_PGRP_TO_CRIT_PK\n");
        sql.append(" WHERE iptc.PART_GROUP = :partGroup\n");
        sql.append(" AND iptc.CRIT_CODE = :critCode\n");
        sql.append(" AND iptc.BUSINESS_UNIT in (:businessUnitList)\n");
        if(!isNullorEmpty(warehouse)) {
            sql.append("AND ( iptc.WAREHOUSE is NULL ");
            sql.append(" OR iptc.WAREHOUSE = :warehouse)\n");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("partGroup", partGroup);
        query.setParameter("critCode", critCode);
        query.setParameterList("businessUnitList", businessUnits);

        if(!isNullorEmpty(warehouse)) {
            query.setParameter("warehouse", warehouse);
        }
        List<Object[]> queryResponse = query.list();
        List<IpPgrpToCrit> response = new ArrayList<>();
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] element : queryResponse) {
                IpPgrpToCrit pgrpToCrit = new IpPgrpToCrit();
                pgrpToCrit.setPartGroup((String) element[0]);
                pgrpToCrit.setCritCode((String) element[1]);
                pgrpToCrit.setCritCodeOrder(element[2] != null ? ((Number) element[2]).longValue() : null);
                pgrpToCrit.setOperationCode((String) element[3]);
                pgrpToCrit.setBusinessUnit((String) element[4]);
                pgrpToCrit.setIpPgrpToCritPk(element[5] != null ? ((Number) element[5]).longValue() : 0);
                pgrpToCrit.setWarehouse((String) element[6]);
                pgrpToCrit.setRevisedBy((String) element[7]);
                pgrpToCrit.setDateRevised(element[8] != null ? (Date) element[8] : null);
                pgrpToCrit.setrStatus((String) element[9]);
                response.add(pgrpToCrit);
            }
        }
        return response;
    }

    public IpPgrpToCrit getIpPgrptoCrit(String partGroup, String critCode, String warehouse, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpPgrpToCrit> criteria = builder.createQuery(IpPgrpToCrit.class);
        Root<IpPgrpToCrit> root = criteria.from(IpPgrpToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        predicates.add(builder.equal(root.get("partGroup"), partGroup));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        if (!isNullorEmpty(warehouse)) {
            predicates.add(builder.equal(root.get("warehouse"), warehouse));
        } else {
            predicates.add(builder.isNull(root.get("warehouse")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).distinct(true);
        List<IpPgrpToCrit> response = session.createQuery(criteria).getResultList();
        return response.get(0);
    }

    public List<IpProcessToCrit> getIpProcessToCritList(String processCode, String critCode, String warehouse, List<String> businessUnits, Long ipProcessToCritPk, boolean exists){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpProcessToCrit> criteria = builder.createQuery(IpProcessToCrit.class);
        Root<IpProcessToCrit> root = criteria.from(IpProcessToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("processCode"), processCode));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        if(ipProcessToCritPk != null && ipProcessToCritPk != 0 && exists) {
            predicates.add(builder.equal(root.get("ipProcessToCritPk"), ipProcessToCritPk));
        } else if(ipProcessToCritPk != null && ipProcessToCritPk != 0 && !exists){
            predicates.add(builder.notEqual(root.get("ipProcessToCritPk"), ipProcessToCritPk));
        }

        if(!exists || ipProcessToCritPk == null || ipProcessToCritPk == 0) {
            //check warehouse if no pk
            if (!isNullorEmpty(warehouse)) {
                Predicate wareHouseNullPredicate = builder.isNull(root.get("warehouse"));
                Predicate warehouseValueCheckPredicate = builder.equal(root.get("warehouse"), warehouse);
                Predicate warehousePredicate = builder.or(wareHouseNullPredicate, warehouseValueCheckPredicate);
                predicates.add(warehousePredicate);
            }
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<IpProcessToCrit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    public IpProcessToCritExt getIpProcessToCritExt(Long ipProcessToCritPk){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpProcessToCritExt> criteria = builder.createQuery(IpProcessToCritExt.class);
        Root<IpProcessToCritExt> root = criteria.from(IpProcessToCritExt.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("ipProcessToCritExtId").get("ipProcessToCritPk"), ipProcessToCritPk));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<IpProcessToCritExt> response = session.createQuery(criteria).getResultList();
        return response.get(0);
    }

    public IpProcessToCrit getIpProcessToCrit(String processCode, String critCode, String warehouse, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<IpProcessToCrit> criteria = builder.createQuery(IpProcessToCrit.class);
        Root<IpProcessToCrit> root = criteria.from(IpProcessToCrit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnit));
        predicates.add(builder.equal(root.get("processCode"), processCode));
        predicates.add(builder.equal(root.get("critCode"), critCode));
        if (!isNullorEmpty(warehouse)) {
            predicates.add(builder.equal(root.get("warehouse"), warehouse));
        } else {
            predicates.add(builder.isNull(root.get("warehouse")));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).distinct(true);
        List<IpProcessToCrit> response = session.createQuery(criteria).getResultList();
        return response.get(0);
    }

    public RiClauseToCrit getRiCritRelRecByquest(RiClauseToCrit requestData)
    {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiClauseToCrit> criteria = builder.createQuery(RiClauseToCrit.class);
        Root<RiClauseToCrit> root = criteria.from(RiClauseToCrit.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(requestData.getBusinessUnit()));
        if(!isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }
        if(!isNullorEmpty(requestData.getClauseCode())){
            predicates.add(builder.equal(root.get("clauseCode"), requestData.getClauseCode()));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiClauseToCrit> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    public RiCommToCrit getRiCommToCritByquest(RiCommToCrit requestData)
    {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCommToCrit> criteria = builder.createQuery(RiCommToCrit.class);
        Root<RiCommToCrit> root = criteria.from(RiCommToCrit.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(requestData.getBusinessUnit()));
        if(!isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }
        if(!isNullorEmpty(requestData.getCommRefNum())){
            predicates.add(builder.equal(root.get("commRefNum"), requestData.getCommRefNum()));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCommToCrit> critList = session.createQuery(criteria).getResultList();

        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    public <T> List<T> getCriteriaCodeRelationList(Class<T> className, String critCode, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }
}
