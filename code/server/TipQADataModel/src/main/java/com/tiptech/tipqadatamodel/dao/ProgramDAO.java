// LINT_TAG AE97D7CA9D019F67FE809481D8EE47DE6CE81C1D4881FFA1AF3575B982F7789A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.GContractProgramRel;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.GProgramCodeRel;
import com.tiptech.tipqadatamodel.domain.GProjectProgramRel;
import com.tiptech.tipqadatamodel.dto.FindFormProgramListRequestDTO;
import com.tiptech.tipqadatamodel.util.ProgramAccess;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.NoResultException;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;


/**
 *
 * @author mob
 */

@Repository(value = "ProgramDAO")
@Transactional
public class ProgramDAO extends BaseDAO {

    @Autowired
    private ProgramAccess programAccess;
    
    @Transactional
    public GProgramCode getProgram(String program, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", program));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GProgramCode.class, conditions);
    }
    
    @Transactional
    public List<GProgramCode> getProgramCodesBasedOnModule(List<String> businessUnits, FindFormProgramListRequestDTO req,String loginId ,
                                                           String busUnit) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        return getProgramCodesBasedOnModule(session, businessUnits, req, loginId, busUnit);
    }
    
    public List<GProgramCode> getProgramCodesBasedOnModule(Session session, List<String> businessUnits, FindFormProgramListRequestDTO req,
                                                           String loginId, String busUnit) throws SQLException {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GProgramCode> criteriaQuery = builder.createQuery(GProgramCode.class);
        Root<GProgramCode> root = criteriaQuery.from(GProgramCode.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(root.get("RStatus"), "A"));

        if ("T".equals(req.getUseContractToProgram())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GContractProgramRel> subRoot = subquery.from(GContractProgramRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("contract"), req.getContract()));
            subquery.select(subRoot.get("programCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("programCode"));
            predicates.add(builder.in(root.get("programCode")).value(subquery));
        }

        if ("T".equals(req.getUseProjectToProgram())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<GProjectProgramRel> subRoot = subquery.from(GProjectProgramRel.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("project"), req.getProject()));
            subquery.select(subRoot.get("programCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("programCode"));
            predicates.add(builder.in(root.get("programCode")).value(subquery));
        }
        
        if ("T".equals(req.getUseChTypeToProgram())) {
            Subquery<String> subquery = criteriaQuery.subquery(String.class);
            Root<ChTypeToProgramCode> subRoot = subquery.from(ChTypeToProgramCode.class);
            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.in(subRoot.get("businessUnit")).value(businessUnits));
            subPredicates.add(builder.equal(subRoot.get("chType"), req.getChType()));
            subquery.select(subRoot.get("programCode"))
                    .where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])))
                    .groupBy(subRoot.get("programCode"));
            predicates.add(builder.in(root.get("programCode")).value(subquery));
        }
        
        if(!StringHelper.isNullorEmpty(req.getProgramCode())){
            if((req.getProgramCode().contains("_") || req.getProgramCode().contains("%")) && !req.isIgnoreLikeOp()){
                predicates.add(builder.like(root.get("programCode"), req.getProgramCode()));
            }
            else{
                predicates.add(builder.equal(root.get("programCode"), req.getProgramCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("_") || req.getDescription().contains("%")){
                predicates.add(builder.like(root.get("programDesc"), req.getDescription()));
            }
            else{
                predicates.add(builder.equal(root.get("programDesc"), req.getDescription()));
            }
            
        }
        
        if(!StringHelper.isNullorEmpty(req.getAppliesToFracas())){
            predicates.add(builder.equal(root.get("appliesToFracas"), req.getAppliesToFracas()));
        }
        programAccess.addProgramAccessCriteriaQuery(builder, criteriaQuery, root, predicates, "programCode", loginId, busUnit, businessUnits);

        criteriaQuery.select(root)
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])))
                .orderBy(builder.asc(root.get("programCode")));
        List<GProgramCode> programCodes = session.createQuery(criteriaQuery).getResultList();
        
        return programCodes;
    }
    
    @Transactional
    public GProgramCode getProgramRecord(String program, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", program));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return querySingle(session, GProgramCode.class, conditions);
    }
    
    public void updateSaveProgramCode(GProgramCode programCode, Boolean isNewRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                programCode.setRStatus("A");
                session.save(programCode);
            }
            else{
                session.update(programCode);
            }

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

    @Transactional
    public List<GProgramCode> getProgramCodeList(String programCode, String programDesc, String appliesToFracas, String useAutogenTraceInRi, String useProgramMrbAppr, String rStatus, List<String> businessUnits, String loginId){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT G_PROGRAM_CODE.PROGRAM_CODE,");
        sql.append("                G_PROGRAM_CODE.PROGRAM_DESC,");
        sql.append("                G_PROGRAM_CODE.DATE_REVISED,");
        sql.append("                G_PROGRAM_CODE.BUSINESS_UNIT,");
        sql.append("                G_PROGRAM_CODE.R_STATUS,");
        sql.append("                G_PROGRAM_CODE.APPLIES_TO_FRACAS,");
        sql.append("                G_PROGRAM_CODE.USE_AUTOGEN_TRACE_IN_RI,");
        sql.append("                G_PROGRAM_CODE.USE_PROGRAM_MRB_APPR,");
        sql.append("                G_PROGRAM_CODE.G_PROGRAM_CODE_PK,");
        sql.append("                G_PROGRAM_CODE.REVISED_BY");
        sql.append("                FROM G_PROGRAM_CODE");
        if (!StringHelper.isNullorEmpty(loginId)) {
            sql.append("        LEFT JOIN GD_PROGRAM_TO_LOGIN ");
            sql.append("        ON GD_PROGRAM_TO_LOGIN.PROGRAM_CODE = G_PROGRAM_CODE.PROGRAM_CODE");
            sql.append("        AND GD_PROGRAM_TO_LOGIN.BUSINESS_UNIT = G_PROGRAM_CODE.BUSINESS_UNIT");
        }

        if(!StringHelper.isNullorEmpty(rStatus)){
            sql.append("        WHERE G_PROGRAM_CODE.R_STATUS = :rStatus");
        }else{
            sql.append("        WHERE G_PROGRAM_CODE.R_STATUS = 'A'");
        }

        if (!StringHelper.isNullorEmpty(loginId)) {
            sql.append("        AND GD_PROGRAM_TO_LOGIN.LOGINID = :loginId");
        }

        if(!StringHelper.isNullorEmpty(programCode)){
            if(programCode.contains("%") || programCode.contains("_")){
                sql.append("        AND G_PROGRAM_CODE.PROGRAM_CODE LIKE :programCode");
            }else{
                sql.append("        AND G_PROGRAM_CODE.PROGRAM_CODE = :programCode");
            }
        }

        if(!StringHelper.isNullorEmpty(programDesc)){
            if(programDesc.contains("%") || programDesc.contains("_")){
                sql.append("        AND LOWER(G_PROGRAM_CODE.PROGRAM_DESC) LIKE LOWER(:programDesc)");
            }else{
                sql.append("        AND LOWER(G_PROGRAM_CODE.PROGRAM_DESC) = LOWER(:programDesc)");
            }
        }

        if(!StringHelper.isNullorEmpty(appliesToFracas)){
            sql.append("        AND G_PROGRAM_CODE.APPLIES_TO_FRACAS = :appliesToFracas");
        }

        if(!StringHelper.isNullorEmpty(useAutogenTraceInRi)){
            sql.append("        AND G_PROGRAM_CODE.USE_AUTOGEN_TRACE_IN_RI = :useAutogenTraceInRi");
        }

        if(!StringHelper.isNullorEmpty(useProgramMrbAppr)){
            sql.append("        AND G_PROGRAM_CODE.USE_PROGRAM_MRB_APPR = :useProgramMrbAppr");
        }

        sql.append("        AND G_PROGRAM_CODE.BUSINESS_UNIT IN (:businessUnits)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        if (!StringHelper.isNullorEmpty(loginId)) {
            query.setParameter("loginId", loginId);
        }

        if(!StringHelper.isNullorEmpty(rStatus)){
            query.setParameter("rStatus", rStatus);
        }

        if(!StringHelper.isNullorEmpty(programCode)){
            query.setParameter("programCode", programCode);
        }

        if(!StringHelper.isNullorEmpty(programDesc)){
            query.setParameter("programDesc", programDesc);
        }

        if(!StringHelper.isNullorEmpty(appliesToFracas)){
            query.setParameter("appliesToFracas", appliesToFracas);
        }

        if(!StringHelper.isNullorEmpty(useAutogenTraceInRi)){
            query.setParameter("useAutogenTraceInRi", useAutogenTraceInRi);
        }

        if(!StringHelper.isNullorEmpty(useProgramMrbAppr)){
            query.setParameter("useProgramMrbAppr", useProgramMrbAppr);
        }
        query.setParameter("businessUnits", businessUnits);
        query.addEntity(GProgramCode.class);
        List<GProgramCode> response = query.list();

        return response;
    }

    public List<GProgramCode> getGProgramCodeList(List<String> codes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "programCode", codes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GProgramCode.class, conditions);
    }

    public GProgramCode getProgramCode(String program, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "programCode", program));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GProgramCode response = querySingle(session, GProgramCode.class, conditions);
        return response;
    }

    public GProgramCode getProgramCodeDenied(String programCodeAccess, String loginId, String businessUnit, String programCode, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT gpc.*\n");
        sql.append("FROM G_PROGRAM_CODE gpc\n");
        sql.append("LEFT JOIN G_PROGRAM_CODE_REL gpcr ON\n");
        sql.append("gpcr.PROGRAM_CODE = gpc.PROGRAM_CODE\n");
        sql.append("AND gpcr.LOGINID = :loginId\n");
        sql.append("AND gpcr.BUSINESS_UNIT = :businessUnit\n");
        sql.append("WHERE\n");
        sql.append("gpc.PROGRAM_CODE = :programCode\n");
        sql.append("AND gpc.BUSINESS_UNIT IN (:businessUnitList)\n");
        if ("A".equals(programCodeAccess)) {
            sql.append("AND gpcr.PROGRAM_CODE IS NULL\n");
        } else {
            sql.append("AND gpcr.PROGRAM_CODE IS NOT NULL\n");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("programCode", programCode);
        query.setParameter("businessUnitList", businessUnitList);
        query.addEntity(GProgramCode.class);
        GProgramCode response;
        try {
            response = (GProgramCode) query.getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
        return response;
    }
    
    /**
     * Checks if a user has access to a specific program code across business unit hierarchy
     * @param loginId User's login ID
     * @param businessUnits List of business units to check (includes parent/child relationships)
     * @param programCode The specific program code to check access for
     * @return true if user has access to the specific program code
     */
    public boolean hasUserProgramCodeAccess(String loginId, List<String> businessUnits, String programCode) {
        Session session = sessionFactory.getCurrentSession();
        
        String hql = "SELECT 1 FROM GProgramCodeRel rel " +
                    "WHERE rel.loginid = :loginId " +
                    "AND rel.businessUnit IN (:businessUnits) " +
                    "AND rel.programCode = :programCode";
        
        Query<Integer> query = session.createQuery(hql, Integer.class);
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnits", businessUnits);
        query.setParameter("programCode", programCode);
        query.setMaxResults(1);
        
        try {
            return query.uniqueResult() != null;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Returns all program codes assigned to a user+BU from G_PROGRAM_CODE_REL.
     * Used by DelaController to populate DelaUserContext.programCodeList for filtering with loginId+BU program code access control
     */
    public List<String> getProgramCodesByLoginIdAndBU(String loginId, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String hql = "SELECT rel.programCode FROM GProgramCodeRel rel " +
                     "WHERE rel.loginid = :loginId AND rel.businessUnit = :businessUnit";
        Query<String> query = session.createQuery(hql, String.class);
        query.setParameter("loginId", loginId);
        query.setParameter("businessUnit", businessUnit);
        try {
            return query.getResultList();
        } catch (Exception e) {
            return new java.util.ArrayList<>();
        }
    }
}
