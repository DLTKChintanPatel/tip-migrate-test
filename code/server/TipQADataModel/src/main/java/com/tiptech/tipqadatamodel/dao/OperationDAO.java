// LINT_TAG 9EE661A0E1BB74A971795CAC63B52228EE289CFF965C585B8404C36BB2F3AE21
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInspSkillLevel;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationExt;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;

import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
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
import jakarta.persistence.criteria.Subquery;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Repository(value = "OperationDAO")
@Transactional
public class OperationDAO extends BaseDAO {
    
    @Autowired
    CustomElementDAO customElementDao;
    
    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    public GOperation getOperation(String operationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        GOperation gOp = querySingle(session, GOperation.class, conditions);
        //grab and add any extension parameters (or default the value) to GOperation
        if(gOp != null){
            GOperationExt ext = getOperationCodeExtensionForPlanNumber(gOp);
            if(ext != null) {
                BeanUtils.copyProperties(ext, gOp, "GOperationPk");
            }
            gOp.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N" );
        }
        return gOp;
    }

    public GOperation getOperationByPk(Long gOperationPk) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GOperationPk", gOperationPk));
        return querySingle(session, GOperation.class, conditions);
    }

    public GOperation getOperationByHist(Long gOperationHistPk) {
        return getOperationByHist(gOperationHistPk, sessionFactory.getCurrentSession());
    }

    public GOperation getOperationByHist(Long gOperationHistPk, Session session) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GOperationHistPk", gOperationHistPk));
        GOperationHist gOpHist = querySingle(session, GOperationHist.class, conditions);
        if (!isNull(gOpHist)) {
            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", gOpHist.getOperationCode()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", gOpHist.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", gOpHist.getPlanNumber()));
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", gOpHist.getPlanRevision()));
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", gOpHist.getRevision()));
            GOperationExt gOpExt = querySingle(session, GOperationExt.class, conditions);
            GOperation gOp = new GOperation();
            copyProperties(gOpHist, gOp, new String[]{ "GOperationPk" });
            if(!isNull(gOpHist.getGOperationPk())) {
                gOp.setGOperationPk(gOpHist.getGOperationPk());
            } else {
                GOperation op = querySingle(session, GOperation.class, conditions);
                if(!isNull(op)) {
                    gOp.setGOperationPk(op.getGOperationPk());
                }
            }
            if (!isNull(gOpExt)) {
                copyProperties(gOpExt, gOp, new String[]{ "GOperationPk" });
            }
            if(StringHelper.isNullorEmpty(gOp.getCommonOperation())) {
                gOp.setCommonOperation("T");
            }
            return gOp;
        } else {
            return null;
        }
    }
    
    public GOperation getOperationByRev(String operationCode, List<String> businessUnits, long revision) {
        return getOperationByRev(operationCode, businessUnits, null, null, revision);
    }

    public GOperation getOperationByRev(String operationCode, List<String> businessUnits, Long planNumber, Long planRevision,
                                        long revision) {
        return getOperationByRev(operationCode, businessUnits, planNumber,planRevision, revision, sessionFactory.getCurrentSession());
    }
    
    public GOperation getOperationByRev(String operationCode, List<String> businessUnits, Long planNumber, Long planRevision,
                                        long revision, Session session) {

        GOperation operationObj = new GOperation();
        GOperation operationObjCurrent = getOperation(session, operationCode, planNumber, planRevision, businessUnits);
        
        if(operationObjCurrent != null) {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
            conditions.add(new QueryCondition(ConditionType.EQ, "GOperationPk", operationObjCurrent.getGOperationPk()));
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
            List<GOperationHist> opList = queryList(GOperationHist.class, conditions, session);
            GOperationHist gOp = null;
            if(!opList.isEmpty()) {
                gOp = opList.get(0);
            }
            
            if(gOp == null) {
                gOp = new GOperationHist();
                BeanUtils.copyProperties(operationObjCurrent, gOp, new String[]{ "GOperationHistPk" });
                if(!isNull(operationObjCurrent.getGOperationHistPk())) {
                    gOp.setGOperationHistPk(operationObjCurrent.getGOperationHistPk());
                }
            }
            
            if(gOp != null && operationObjCurrent != null){
                GOperationExt ext = getOperationCodeExtensionByRev(gOp.getOperationCode(), gOp.getBusinessUnit(), planNumber, planRevision, gOp.getRevision());
                String[] propertiesToIgnore = {"GOperationPk", "GOperationHistPk" };
                BeanUtils.copyProperties(gOp, operationObj, propertiesToIgnore);
                operationObj.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N" );
                operationObj.setGOperationPk(operationObjCurrent.getGOperationPk());
                operationObj.setCommonOperation(ext == null ? "F": ext.getCommonOperation());
                operationObj.setCloneAssociatedSpecInst(ext == null ? "F" : ext.getCloneAssociatedSpecInst());
                operationObj.setAllowEditPieceLevelData(ext == null ? "F" : ext.getAllowEditPieceLevelData());
            }
        }
        return operationObj;
    }
    
    public GOperation getOperationByRev(List<String> businessUnits, long gOperationPk, long revision) {
    Session session = sessionFactory.getCurrentSession();

        GOperation operationObj = null;
        GOperation operationObjCurrent = getOperation(gOperationPk);
        
        if(operationObjCurrent != null) {
            operationObj = new GOperation();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
            conditions.add(new QueryCondition(ConditionType.EQ, "GOperationPk", operationObjCurrent.getGOperationPk()));
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
            List<GOperationHist> opList = queryList(GOperationHist.class, conditions, session);
            GOperationHist gOp = null;
            if(!opList.isEmpty()) {
                gOp = opList.get(0);
            }
            
            if(gOp == null) {
                gOp = new GOperationHist();
                BeanUtils.copyProperties(operationObjCurrent, gOp, new String[]{ "GOperationHistPk" });
            }
            
            if(gOp != null && operationObjCurrent != null){
                GOperationExt ext = getOperationCodeExtensionByRev(gOp.getOperationCode(), gOp.getBusinessUnit(), 
                        gOp.getPlanNumber(), gOp.getPlanRevision(), gOp.getRevision());
                String[] propertiesToIgnore = {"GOperationPk", "GOperationHistPk"};
                BeanUtils.copyProperties(gOp, operationObj, propertiesToIgnore);
                if (ext != null) {
                    operationObj.setReqSfeWitness(ext.getReqSfeWitness());
                    operationObj.setApprovalGroup(ext.getApprovalGroup());
                } else {
                    operationObj.setReqSfeWitness("N");
                }

                operationObj.setGOperationPk(operationObjCurrent.getGOperationPk());
            }
        }
        
        return operationObj;
    }

    public GOperation getOperation(String operationCode, List<String> businessUnits, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        if(!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }

        GOperation gOp = querySingle(session, GOperation.class, conditions);
        //grab and add any extension parameters (or default the value) to GOperation
        if(gOp != null){
            GOperationExt ext = getOperationCodeExtension(gOp);
            gOp.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N" );
        }
        return gOp;
    }
    
    public GOperation getOperation(String operationCode, Long planNumber, Long planRevision, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getOperation(session, operationCode, planNumber, planRevision, businessUnits);
    }

    public GOperation getOperation(Session session, String operationCode, Long planNumber, Long planRevision, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        List<GOperation> gOpList = queryList(GOperation.class, conditions, session);
        GOperation gOp = (gOpList != null && !gOpList.isEmpty()) ? gOpList.get(0) : null;
        //grab and add any extension parameters (or default the value) to GOperation
        if(gOp != null){
            conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "GOperationPk", gOp.getGOperationPk()));
            conditions.add(new QueryCondition(ConditionType.EQ, "revision", gOp.getRevision()));
            List<GOperationHist> gOpHistList = queryList(GOperationHist.class, conditions, session);
            GOperationHist gOpHist = (gOpHistList != null && !gOpHistList.isEmpty()) ? gOpHistList.get(0) : null;
            if (!isNull(gOpHist)) {
                gOp.setGOperationHistPk(gOpHist.getGOperationHistPk());
            }
            GOperationExt ext = getOperationCodeExtensionForPlanNumber(gOp);
            if(ext != null) {
                BeanUtils.copyProperties(ext, gOp, "GOperationPk");
            }
            gOp.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N" );
        }
        return gOp;
    }

    public List<GOperation> getOperationList(List<String> operationCodes, Long planNumber, Long planRevision, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationList(session, operationCodes, planNumber, planRevision, businessUnits);
    }

    public List<GOperation> getOperationList(Session session, List<String> operationCodes, Long planNumber, Long planRevision, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperation> criteria = builder.createQuery(GOperation.class);
        Root<GOperation> root = criteria.from(GOperation.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(root.get("businessUnit").in(businessUnits));
        predicates.add(root.get("operationCode").in(operationCodes));

        if (planNumber == null) {
            planNumber = 0L;
        }
        if (planRevision == null) {
            planRevision = 0L;
        }
        predicates.add(builder.equal(root.get("planNumber"), planNumber));
        predicates.add(builder.equal(root.get("planRevision"), planRevision));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[0])));

        List<GOperation> operations = session.createQuery(criteria).getResultList();

        for (GOperation gOp : operations) {
            if (gOp != null) {
                CriteriaQuery<GOperationHist> histCriteria = builder.createQuery(GOperationHist.class);
                Root<GOperationHist> histRoot = histCriteria.from(GOperationHist.class);
                List<Predicate> histPredicates = new ArrayList<>();
                histPredicates.add(builder.equal(histRoot.get("GOperationPk"), gOp.getGOperationPk()));
                histPredicates.add(builder.equal(histRoot.get("revision"), gOp.getRevision()));
                histCriteria.select(histRoot).where(builder.and(histPredicates.toArray(new Predicate[0])));
                GOperationHist gOpHist = session.createQuery(histCriteria).uniqueResult();
                if (!isNull(gOpHist)) {
                    gOp.setGOperationHistPk(gOpHist.getGOperationHistPk());
                }
                GOperationExt ext = getOperationCodeExtensionForPlanNumber(gOp);
                if (ext != null) {
                    BeanUtils.copyProperties(ext, gOp, "GOperationPk");
                }
                gOp.setReqSfeWitness(ext != null ? ext.getReqSfeWitness() : "N");
            }
        }
        return operations;
    }
    
    public GOperation getGOperationByPlanNumber(Session session, String operationCode, Long planNumber, Long planRevision, String businessUnit){
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        GOperation gOp = querySingle(session, GOperation.class, conditions);
        return gOp;
    }
    
    public GOperation getOperationByPlanNumber(Session session, String operationCode, Long planNumber, Long planRevision, String businessUnit) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return querySingle(session, GOperation.class, conditions);
    }

    public List<GOperation> getActiveOperationListByPlanNumber(Long planNumber, Long planRevision, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(GOperation.class, conditions);
    }
    
    public List<GOperation> getOperationListByPlanNumber(Long planNumber, Long planRevision, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GOperation.class, conditions);
    }
    
    public List<GOperationHist> getOperationHistListByPlanNumber(Long planNumber, Long planRevision, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GOperationHist.class, conditions);
    }
    
    public List<GOperation> getOperationListForMfg(Long planNumber, Long planRevision, List<String> businessUnit) {
        List<GOperation> response = getOperationListByPlanNumber(planNumber, planRevision, businessUnit);
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        if(!response.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.NOT_IN, "operationCode", 
                    response.stream()
                    .map(GOperation::getOperationCode)
                    .collect(Collectors.toList())
            )); 
        }
        List<GOperation> blankOperations = queryList(GOperation.class, conditions);
        List<GOperation> common = getCommonOperationCodeList(null, businessUnit);
        blankOperations.addAll(common);
        
        List<Long> pks = response.stream().map(GOperation::getGOperationPk).collect(Collectors.toList());
        blankOperations.forEach(operation -> {
            if(!pks.contains(operation.getGOperationPk())) {
                response.add(operation);
                pks.add(operation.getGOperationPk());
            }
        });
        
        response.forEach(operation -> {
            GOperationExt ext = getOperationCodeExtensionForPlanNumber(operation);
            if(ext != null) {
                BeanUtils.copyProperties(ext, operation, "GOperationPk");
            }
            if(operation.getCommonOperation() == null) {
                operation.setCommonOperation("F");
            }
        });
        return response;
    }
    
    
    public List<GOperation> getOperationCodes(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getOperationCodes(session, request, businessUnitList);
    }

    public List<GOperation> getOperationCodes(Session session, OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        String sqlQuery = getOperationCodeQuerySql(request);
        NativeQuery query = session.createNativeQuery(sqlQuery);
        setParameterForOpCodeQuery(request, businessUnitList, query);
        List<Object[]> rawOperationCodeWithExtList = query.list();
        List<GOperation> operationCodeListWithExt = convertRawDataIntoOpCode(rawOperationCodeWithExtList);

        return operationCodeListWithExt;
    }
    
//    private GOperationExt getOperationCodeExtensionByRev(String operationCode, String businessUnit, long revision){
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GOperationExt.class);
//        
//        DetachedCriteria maxRevisionQuery = DetachedCriteria.forClass(GOperationExt.class);
//        Projection proj = Projections.max("revision");
//        maxRevisionQuery.add(Restrictions.eq("businessUnit", businessUnit));
//        maxRevisionQuery.add(Restrictions.eq("operationCode", operationCode));
//        maxRevisionQuery.add(Restrictions.le("revision", revision));
//        maxRevisionQuery.setProjection(proj);
//
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("operationCode", operationCode));
//        cr.add(Subqueries.propertyEq("revision", maxRevisionQuery));
//        GOperationExt result = (GOperationExt) cr.uniqueResult();
//        return result;
//    }
    
    public GOperationExt getOperationCodeExtensionByRev(String operationCode, String businessUnit, Long planNumber, Long planRevision, long revision){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));

        if (planNumber == null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", 0L));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        }

        if (planRevision == null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", 0L));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));

        GOperationExt result = querySingle(session, GOperationExt.class, conditions);
        return result;
    }
    
    private GOperationExt getOperationCodeExtension(GOperation operation){
        return getOperationCodeExtensionForPlanNumber(operation);
    }

    public List<GOperationExt> getAllOperationCodeExtensionRecordsForPlan(GOperation operation){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", operation.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operation.getOperationCode()));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", operation.getPlanNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", operation.getPlanRevision()));

        List<GOperationExt> result = queryList(GOperationExt.class, conditions, session);
        return result;

    }
    
    public GOperationExt getOperationCodeExtensionForPlanNumber(GOperation operation){
        return getOperationCodeExtensionForPlanNumber(operation, null);
    }
    public GOperationExt getOperationCodeExtensionForPlanNumber(GOperation operation, Session session){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationExt> criteria = builder.createQuery(GOperationExt.class);
        Root<GOperationExt> root = criteria.from(GOperationExt.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<GOperationExt> subRoot = subquery.from(GOperationExt.class);
        List<Predicate> subPredicates = new ArrayList<>();

        subPredicates.add(builder.equal(subRoot.get("businessUnit"), operation.getBusinessUnit()));
        subPredicates.add(builder.equal(subRoot.get("operationCode"), operation.getOperationCode()));
        subPredicates.add(builder.equal(subRoot.get("planNumber"), operation.getPlanNumber()));
        subPredicates.add(builder.equal(subRoot.get("planRevision"), operation.getPlanRevision()));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), operation.getBusinessUnit()));
        predicates.add(builder.equal(root.get("operationCode"), operation.getOperationCode()));
        predicates.add(builder.equal(root.get("planNumber"), operation.getPlanNumber()));
        predicates.add(builder.equal(root.get("planRevision"), operation.getPlanRevision()));
        predicates.add(builder.equal(root.get("revision"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        GOperationExt result = session.createQuery(criteria).uniqueResult();
        return result;
    }

    public List<GOperationExt> getOperationCodeExtensionList(List<String> businessUnitList, List<String> operationCodeIds) {
        Session session = sessionFactory.getCurrentSession();
        return getOperationCodeExtensionList(session, businessUnitList, operationCodeIds);
    }
    
    private List<GOperationExt> getOperationCodeExtensionList(Session session, List<String> businessUnitList, List<String> operationCodeIds){
        
        
        List<GOperationExt> extensionList = new ArrayList<GOperationExt>();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT "
                + " A.OPERATION_CODE, \n"
                + " A.BUSINESS_UNIT, \n"
                + " A.REVISION, \n"
                + " A.REQ_SFE_WITNESS, \n"
                + " A.PLAN_NUMBER, \n"
                + " A.COMMON_OPERATION, \n"
                + " A.PLAN_APPROVAL_STATUS, \n"
                + " A.PLAN_REVISION, \n"
                + " A.G_OPERATION_PK, \n"
                + " A.APPROVAL_MTSN, \n"
                + " A.ATTACH_GRP_APPR, \n"
                + " A.ALLOW_PROCESS_PRERELEASE_TCM, \n"
                + " A.ALLOW_GROUP_OP_COMPLETION, \n"
                + " A.APPROVAL_GROUP, \n"
                +"  A.CLONE_ASSOCIATED_SPEC_INST, \n"
                + " A.APPLIES_TO_TC, \n"
                +"  A.APPLIES_TO_MFG \n"
                + " FROM G_OPERATION_EXT A\n"
                + " INNER JOIN(\n"
                    + "SELECT OPERATION_CODE\n"
                    + ",BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION \n"
                    + ",MAX(REVISION) AS REVISION\n"
                + "FROM G_OPERATION_EXT B\n"
                + "GROUP BY B.OPERATION_CODE, B.BUSINESS_UNIT, B.PLAN_NUMBER, B.PLAN_REVISION) C\n"
                + "ON A.OPERATION_CODE = C.OPERATION_CODE AND A.BUSINESS_UNIT = C.BUSINESS_UNIT and A.REVISION = C.REVISION "
                + " AND (A.PLAN_NUMBER = C.PLAN_NUMBER) "
                + " AND (A.PLAN_REVISION = C.PLAN_REVISION) "
                + " AND A.BUSINESS_UNIT IN (:businessUnitList)");
        
        if(operationCodeIds != null && operationCodeIds.size() > 0) {
            sb.append(" WHERE A.OPERATION_CODE IN ( :operationCodeIds )");
        }
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        if(operationCodeIds != null && operationCodeIds.size() > 0) {
           query.setParameterList("operationCodeIds", operationCodeIds); 
        }
        List<Object[]> objectList = query.list();
        for(Object[] element: objectList) {
            GOperationExt ext = new GOperationExt();
            int i = 0;
            ext.setOperationCode((String) element[i++]);
            ext.setBusinessUnit((String ) element[i++]);
            ext.setRevision(element[i] == null ? null : ((Number) element[i]).longValue()); i++;
            ext.setReqSfeWitness((String) element[i++]);
            ext.setPlanNumber(((Number) element[i++]).longValue());
            ext.setCommonOperation((String) element[i++]);
            ext.setPlanApprovalStatus((String ) element[i++]);
            ext.setPlanRevision(((Number) element[i++]).longValue());
            ext.setGOperationPk( element[i] == null ? null : ((Number) element[i]).longValue()); i++;
            ext.setApprovalMtsn(element[i] == null ? null : ((Number) element[i]).longValue()); i++;
            ext.setAttachGrpAppr(element[i] == null ? null : ((Number) element[i]).longValue()); i++;
            ext.setAllowProcessPreReleaseTcm((String )element[i++]);
            ext.setAllowGroupOpCompletion((String) element[i++]);
            ext.setApprovalGroup((String) element[i++]);
            ext.setCloneAssociatedSpecInst((String) element[i++]);
            ext.setAppliesToTc((String) element[i++]);
            ext.setAppliesToMfg((String) element[i++]);
            extensionList.add(ext);
        }
        return extensionList;
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        return getOperationCodeQueryResult(session, request, businessUnitList);
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(Session session, OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        List<GOperation> operations = getOperationCodes(session, request, businessUnitList);
        List<GManufacturingPlan> manufacturingPlans = manufacturingPlanDAO.getManufacturingPlans(null,
                null, null, "A", businessUnitList);

        for(GOperation gOp : operations){
            for(GManufacturingPlan plan : manufacturingPlans) {
                if(gOp.getPlanNumber() != 0 && plan.getPlanNumber() == gOp.getPlanNumber()
                        && gOp.getPlanRevision() != 0 && plan.getPlanRevision() == gOp.getPlanRevision()) {
                    gOp.setPlanningApprovalType(plan.getPlanningApprovalType());
                    break;
                }
            }
            
            //set any null extension parameters to default values
            if(StringHelper.isNullorEmpty(gOp.getReqSfeWitness())){
                gOp.setReqSfeWitness("N");
            }
        }
        
        if(request.getPlanNumber() != null){
            operations = operations.stream()
                .filter(item -> { return request.getPlanNumber().equals(item.getPlanNumber()); })
                .collect(Collectors.toList());
        }
        if(request.getCommonOperation() != null){
            operations = operations.stream()
                .filter(item -> {
                    if(item.getCommonOperation() == null){
                        return false;
                    } else {
                        return item.getCommonOperation().equals(request.getCommonOperation());
                    }
                })
                .collect(Collectors.toList());
        }

        if (request.getCloneAssociatedSpecInst() != null) {
            operations = operations.stream().filter(item -> {
                if (item.getCloneAssociatedSpecInst() == null) {
                    return false;
                } else {
                    return item.getCloneAssociatedSpecInst().equals(request.getCloneAssociatedSpecInst());
                }
            }).collect(Collectors.toList());
        }
        
        if(request.getAllowProcessPreReleaseTcm()!= null){
            operations = operations.stream()
                .filter(item -> { return request.getAllowProcessPreReleaseTcm().equals(item.getAllowProcessPreReleaseTcm()); })
                .collect(Collectors.toList());
        }

        if(request.getAllowGrpOpCompletion() != null){
            operations = operations.stream()
                    .filter(item -> request.getAllowGrpOpCompletion().equals(item.getAllowGroupOpCompletion()))
                    .collect(Collectors.toList());
        }
        
        List<Long> operationPkList = operations.stream().map(GOperation::getGOperationPk).collect(Collectors.toList());
        List<GUiCustomRecords> customRecords = new ArrayList<>();
        if(!operationPkList.isEmpty()){
            customRecords = customElementDao.getCustomRecordsByList(session, operationPkList, "SN");
        }
//        List<GOperation> respOperations = new ArrayList<>();
        for(GOperation gOperation : operations){
            for(GUiCustomRecords customRecord : customRecords){
                if(customRecord.getModuleFk() == gOperation.getGOperationPk() && "T".equals(customRecord.getEnableCustomDataCapture())){
                    gOperation.setCustomDataCaptureEnabled("T");
                } 
            }
            if(StringHelper.isNullorEmpty(gOperation.getCustomDataCaptureEnabled())) {
                gOperation.setCustomDataCaptureEnabled("F");
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getCustomDataCaptureEnabled())){//remove any that do not have the right custom data capture status
            for(Iterator<GOperation> iterator = operations.iterator(); iterator.hasNext(); ){            
                GOperation currentGOp = iterator.next();
                if(!currentGOp.getCustomDataCaptureEnabled().equals(request.getCustomDataCaptureEnabled())){
                    iterator.remove();
                }
            }
        }
        
        if(!StringHelper.isNullorEmpty(request.getReqSfeWitness())){//remove any that do not have the right extension parameters
            for(Iterator<GOperation> iterator = operations.iterator(); iterator.hasNext(); ){            
                GOperation currentGOp = iterator.next();
                if(!currentGOp.getReqSfeWitness().equals(request.getReqSfeWitness())){
                    iterator.remove();
                }
            }
        }
        
        if(!operations.isEmpty() && (!StringHelper.isNullorEmpty(request.getSegmentName()) || !StringHelper.isNullorEmpty(request.getSegmentType()) || !StringHelper.isNullorEmpty(request.getDefaultSegmentLabel()))){
            //Find pk of all elements which are matched with query criteria
            List<GUiElements> customElements = customElementDao.findCustomElements(
                    session, request.getSegmentName(), request.getDefaultSegmentLabel(), request.getSegmentType(), request.getBusinessUnit(), "T", "F", "F","F", "F", "F","F","F","F","F", "F", "F", "F", "F", "F", "F", "", false, null, null, null);
            List<Long> elementsList = customElements.stream().map(GUiElements::getGUiElementsPk).collect(Collectors.toList());
            List<Long> operationElements = new ArrayList<>();
            Set<Long> operationToKeep = new  HashSet<>();
            for(GUiCustomRecords customRecord : customRecords){
                //Find list of elements for each operation
                List<GUiRecordsToElements> recordsToElementsRel = customElementDao.getElementsByCustomRecord(session, customRecord.getGUiCustomRecordsPk(), "");
                operationElements = recordsToElementsRel.stream().map(GUiRecordsToElements::getGUiElementsPk).collect(Collectors.toList());
                //Remove those which didn't match with query criteria from operationElements
                operationElements.retainAll(elementsList);
                if(!operationElements.isEmpty()) {
                    for(GOperation currentGOp : operations){            
                        if(currentGOp.getGOperationPk() == customRecord.getModuleFk()){
                            //Create list of operation which has valid custom data segment as per query criteria
                            operationToKeep.add(currentGOp.getGOperationPk());
                        }
                    }
                }
            }
            //remove any that do not have the right Data Segment 
            for(Iterator<GOperation> iterator = operations.iterator(); iterator.hasNext(); ){            
                GOperation currentGOp = iterator.next();
                if(!operationToKeep.contains(currentGOp.getGOperationPk())){
                    iterator.remove();
                }
            }
        }
        
        response.setOperationCodeList(operations);        
        return response;    
    }
    
    public OperationSkillRelationListResponseDTO getOperationSkillRelationList(String operationCode, List<String> businessUnitList){
        return getOperationSkillRelationList(operationCode, null, null, businessUnitList);
    }
    public OperationSkillRelationListResponseDTO getOperationSkillRelationList(String operationCode, Long planNumber, Long planRevision, List<String> businessUnitList){
        OperationSkillRelationListResponseDTO  response = new OperationSkillRelationListResponseDTO();

        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<OperationSkillRelationDTO> criteria = builder.createQuery(OperationSkillRelationDTO.class);
        Root<GOperationToSkill> gOperationToSkillRoot = criteria.from(GOperationToSkill.class);
        Root<GInspSkillLevel> gInspSkillLevelRoot = criteria.from(GInspSkillLevel.class);

        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(gOperationToSkillRoot.get("planNumber"), Objects.requireNonNullElse(planNumber, 0)));
        predicates.add(builder.equal(gOperationToSkillRoot.get("planRevision"), Objects.requireNonNullElse(planRevision, 0)));

        predicates.add(builder.equal(gOperationToSkillRoot.get("operationCode"), operationCode));
        predicates.add(builder.in(gOperationToSkillRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(gOperationToSkillRoot.get("origBusinessUnit"), gInspSkillLevelRoot.get("businessUnit")));
        predicates.add(builder.equal(gOperationToSkillRoot.get("skillLevel"), gInspSkillLevelRoot.get("skillLevel")));

        criteria.orderBy(builder.asc(gOperationToSkillRoot.get("operationCode")));

        criteria.multiselect(gOperationToSkillRoot, gInspSkillLevelRoot.get("skillDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        response.setGOpSkillRelationList(session.createQuery(criteria).getResultList());

        return response;    
    }
    
//    public List<OperationCustomRecordDTO> getMaxedCustomRecordForOperations(List<Long> operationCodesPk, List<String> businessUnitList){
//        List<OperationCustomRecordDTO>  response = new ArrayList<>();
//        StringBuilder sb = new StringBuilder(1024);
//        sb.append("SELECT \n" +
//                    "  OP.OPERATION_CODE,\n" +
//                    "  OP.G_OPERATION_PK,\n" +
//                    "  CR.G_UI_CUSTOM_RECORDS_PK,\n" +
//                    "  CR.REVISION\n" +
//                    "FROM G_OPERATION OP\n" +
//                    "INNER JOIN G_UI_CUSTOM_RECORDS CR\n" +
//                    "    ON CR.MODULE_FK   = OP.G_OPERATION_PK\n" +
//                    "    AND CR.MODULE_REV = OP.REVISION\n" +
//                    "INNER JOIN\n" +
//                    "  (SELECT MODULE_FK,\n" +
//                    "    MAX(REVISION) REVISION\n" +
//                    "      FROM G_UI_CUSTOM_RECORDS\n" +
//                    "        WHERE MODULE_FK IN (:operationCodesPk)\n" +
//                    "        GROUP BY MODULE_FK\n" +
//                    "      ) MAXED_RECORD\n" +
//                    "ON CR.MODULE_FK        = MAXED_RECORD.MODULE_FK\n" +
//                    "AND CR.REVISION        = MAXED_RECORD.REVISION\n" +
//                    "WHERE OP.BUSINESS_UNIT IN (:businessUnitList)");
//                
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery query = session.createNativeQuery(sb.toString());
//        query.setParameter("operationCodesPk", operationCodesPk);
//        query.setParameterList("businessUnitList", businessUnitList);
//        List<Object[]> results = query.list();        
//        for(Object[] result : results){            
//            OperationCustomRecordDTO temp = new OperationCustomRecordDTO();
//            temp.setOperationCode((String)result[0]);
//            temp.setGOperationPk(((BigDecimal)result[1]).longValue());
//            temp.setGUiCustomRecordsPk(((BigDecimal)result[2]).longValue());
//            temp.setRevision(((BigDecimal)result[3]).longValue());
//            response.add(temp);
//        }        
//        return response;    
//    }
    
    public OperationDefectRelationListResponseDTO getOperationDefectRelationList(String operationCode, List<String>businessUnitList) {
        return getOperationDefectRelationList(operationCode, null, null, businessUnitList);
    }
    public OperationDefectRelationListResponseDTO getOperationDefectRelationList(String operationCode, Long planNumber, Long planRevision, List<String>businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GOperationToSnDefect> criteria = builder.createQuery(GOperationToSnDefect.class);
        Root<GOperationToSnDefect> GOperationToSnDefectRoot = criteria.from(GOperationToSnDefect.class);
        Root<GDefectCodes> GDefectCodesRoot = criteria.from(GDefectCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(GOperationToSnDefectRoot.get("defectCode"), GDefectCodesRoot.get("defectCode") ));
        predicates.add(builder.equal(GOperationToSnDefectRoot.get("operationCode"), operationCode));
        predicates.add(builder.in(GOperationToSnDefectRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(GDefectCodesRoot.get("businessUnit"), GOperationToSnDefectRoot.get("origBusinessUnit")));

        if(planNumber == null) {
            predicates.add(builder.equal(GOperationToSnDefectRoot.get("planNumber"), 0));
        } else {
            predicates.add(builder.equal(GOperationToSnDefectRoot.get("planNumber"), planNumber));
        }
        if(planRevision == null) {
            predicates.add(builder.equal(GOperationToSnDefectRoot.get("planRevision"), 0));
        } else {
            predicates.add(builder.equal(GOperationToSnDefectRoot.get("planRevision"), planRevision));
        }


        criteria.multiselect(GOperationToSnDefectRoot, GDefectCodesRoot.get("defLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(GOperationToSnDefectRoot.get("operationCode")));

        List<GOperationToSnDefect>  GOperationToSnDefects =session.createQuery(criteria).getResultList();
        List<OperationDefectRelationDTO> gOperationDefectList = new ArrayList<>();
        for( GOperationToSnDefect GOperationToSnDefect: GOperationToSnDefects){
            OperationDefectRelationDTO OperationDefectRelation = new OperationDefectRelationDTO();
            OperationDefectRelation.setgOperationDefect(GOperationToSnDefect);
            OperationDefectRelation.setDefectCodeDesc(GOperationToSnDefect.getDefLongDesc());
            gOperationDefectList.add(OperationDefectRelation);
        }
        OperationDefectRelationListResponseDTO  OperationDefectRelationListResponse = new OperationDefectRelationListResponseDTO();
        OperationDefectRelationListResponse.setDefectRelationList(gOperationDefectList);
        return OperationDefectRelationListResponse;

    }

    public Boolean saveOrUpdateOperationCode(GOperation operationRecord, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateOperationCode(session, operationRecord, isNew);
    }
    
    public Boolean saveOrUpdateOperationCode(Session session, GOperation operationRecord, boolean isNew) {
        GOperationHist gOperationHist = new GOperationHist();

        GOperationExt extensionProperties = new GOperationExt();
            
        if(isNew) {
            session.save(operationRecord);
        } else {
            session.update(operationRecord);
        }
        BeanUtils.copyProperties(operationRecord, gOperationHist, new String[]{ "GOperationHistPk" });
        BeanUtils.copyProperties(operationRecord, extensionProperties, new String[]{ "GOperationHistPk" });
        session.saveOrUpdate(extensionProperties);//changed to saveOrUpdate to handle sql exception where operation is not updating in revision
        session.save(gOperationHist);
        
        return Boolean.TRUE;
    }

    public Boolean updateOperationCode(Session session, GOperation operationRecord, List<OpCritRequiredTools> requiredToolList) {
        GOperationHist gOperationHist = new GOperationHist();

        GOperationExt extensionProperties = new GOperationExt();
        session.update(operationRecord);
        BeanUtils.copyProperties(operationRecord, gOperationHist, new String[]{ "GOperationHistPk" });
        BeanUtils.copyProperties(operationRecord, extensionProperties, new String[]{ "GOperationHistPk" });
        session.saveOrUpdate(extensionProperties);//changed to saveOrUpdate to handle sql exception where operation is not updating in revision
        session.save(gOperationHist);

        if(requiredToolList != null && requiredToolList.size() > 0) {
            for(OpCritRequiredTools item : requiredToolList){
                item.setOperationCode(operationRecord.getOperationCode());
                item.setRevision(operationRecord.getRevision());
                item.setBusinessUnit(operationRecord.getBusinessUnit());
                item.setPlanNumber(operationRecord.getPlanNumber());
                item.setPlanRevision(operationRecord.getPlanRevision());
                session.save(item);
            }
        }

        return Boolean.TRUE;
    }
    
    public Boolean saveOrUpdateOperationCode(GOperation operationRecord, boolean isNew, GManufacturingChangeRecord changeEvent, List<OpCritRequiredTools> requiredToolList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveOrUpdateOperationCodeCommon(session, operationRecord, isNew, changeEvent, requiredToolList);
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

    public Boolean saveOrUpdateOperationCodeInCurrentTransaction(GOperation operationRecord, boolean isNew, GManufacturingChangeRecord changeEvent, List<OpCritRequiredTools> requiredToolList) {
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        try {
            saveOrUpdateOperationCodeCommon(session, operationRecord, isNew, changeEvent, requiredToolList);
            isSuccess = true;
        } catch (Exception e) {
            throw e;
        }
        return isSuccess;
    }

    public void saveOrUpdateOperationCodeCommon(Session session, GOperation operationRecord, boolean isNew, GManufacturingChangeRecord changeEvent, List<OpCritRequiredTools> requiredToolList) {
        GOperationHist gOperationHist = new GOperationHist();
        GOperationExt extensionProperties = new GOperationExt();

        BeanUtils.copyProperties(operationRecord, extensionProperties, new String[]{ "GOperationHistPk" });
        GOperationExt OldExtProperties = getGRoutingExt(operationRecord);

        if (isNew) {
            session.save(operationRecord);
        } else {
            session.update(operationRecord);
        }

        extensionProperties.setGOperationPk(operationRecord.getGOperationPk());
        BeanUtils.copyProperties(operationRecord, gOperationHist, new String[]{ "GOperationHistPk" });
        if(OldExtProperties != null){
            extensionProperties.setOperationExtId(OldExtProperties.getOperationExtId());
        }

        if (StringHelper.isNullorEmpty(extensionProperties.getAppliesToTc())) {
            extensionProperties.setAppliesToTc("F");
        }

        if (StringHelper.isNullorEmpty(extensionProperties.getAppliesToMfg())) {
            extensionProperties.setAppliesToMfg("T");
        }

        if (StringHelper.isNullorEmpty(extensionProperties.getCloneAssociatedSpecInst())) {
            extensionProperties.setCloneAssociatedSpecInst("T");
        }

        if (StringHelper.isNullorEmpty(extensionProperties.getAllowEditPieceLevelData())) {
            extensionProperties.setAllowEditPieceLevelData("F");
        }

        session.saveOrUpdate(extensionProperties);//changed to saveOrUpdate to handle sql exception where operation is not updating in revision
        session.save(gOperationHist);
        operationRecord.setGOperationHistPk(gOperationHist.getGOperationHistPk());
        if(requiredToolList != null && requiredToolList.size() > 0) {
            for(OpCritRequiredTools item : requiredToolList){
                item.setOperationCode(operationRecord.getOperationCode());
                item.setRevision(operationRecord.getRevision());
                item.setBusinessUnit(operationRecord.getBusinessUnit());
                item.setPlanNumber(operationRecord.getPlanNumber());
                item.setPlanRevision(operationRecord.getPlanRevision());
                session.save(item);
            }
        }

        if(changeEvent != null) {
            session.saveOrUpdate(changeEvent);
        }
    }
    
    public Boolean UpdateOperationCodePlanApprovalStatus(GOperationExt routingExt){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
         try { 
            
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            
            routingExt.setPlanApprovalStatus("APPROVED");
            session.saveOrUpdate(routingExt);

            tx.commit();
            session.close(); 
            isSuccess = true;         
            
         }catch (Exception e) { 
            if (tx != null) {
                tx.rollback();
            }            
            isSuccess = false;
            throw e; 
        }finally{
             session.close(); 
         } 
        return isSuccess;
    }
    
    public GOperationExt getGRoutingExt(GOperation operationRecord){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", operationRecord.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationRecord.getOperationCode()));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", operationRecord.getRevision()));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", operationRecord.getPlanNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", operationRecord.getPlanRevision()));

        GOperationExt routingExt = querySingle(session, GOperationExt.class, conditions);
        return routingExt;
    }
    
    public void deleteOpCodeToSkillLevelRecord(GOperationToSkill operationToSkillRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {  
            session.delete(operationToSkillRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }   
    }
    
    public Boolean saveOrUpdateOpCodeToSkill(GOperationToSkill operationToSkillRecord, boolean isNew){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationToSkillRecord);
            }
            else{
                session.update(operationToSkillRecord);
            }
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
    
    public void deleteOpCodeToDefectCodeRecord(GOperationToSnDefect operationToDefectRecord) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {  
            session.delete(operationToDefectRecord);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }   
    }
    
    public Boolean saveOrUpdateOpCodeToDefect(GOperationToSnDefect operationToDefectRecord, boolean isNew){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(operationToDefectRecord);
            }
            else{
                session.update(operationToDefectRecord);
            }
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
    
    public OperationCodeQueryResponseDTO getOperationCodeDetailsList(Session session, OperationCodeQueryRequestDTO request, List<String> businessUnitList) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        if(request == null) {
            request = new OperationCodeQueryRequestDTO();
        }
        List<GOperation> operations = getOperationCodes(session, request, businessUnitList);
        List<String> operationCodeIds = new ArrayList<>();
        operations.forEach((gOp) -> {
            operationCodeIds.add(gOp.getOperationCode());
        });
        List<GOperationExt> extensions = getOperationCodeExtensionList(session, businessUnitList, operationCodeIds);
        for(GOperation gOp : operations){
            for(GOperationExt ext : extensions){
                if(ext.getOperationCode().equals(gOp.getOperationCode())
                   && ext.getBusinessUnit().equals(gOp.getBusinessUnit())){
                   //set extension parameters
                    BeanUtils.copyProperties(ext, gOp, "GOperationPk");
                   break;
                }
            }
            //set any null extension parameters to default values
            if(StringHelper.isNullorEmpty(gOp.getReqSfeWitness())){
                gOp.setReqSfeWitness("N");
            }
            if(StringHelper.isNullorEmpty(gOp.getCommonOperation())){
                gOp.setCommonOperation("F");
            }
        }
        response.setOperationCodeList(operations);
        return response;
    }
    
    public List<GOperationToSkill> getOperationToSkillList(String operationCode, Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GOperationToSkill.class, conditions);
    }
    
    public List<GOperationToSnDefect> getOperationToDefectList(String operationCode, Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        return queryList(GOperationToSnDefect.class, conditions);
    }
    
    public GOperation cloneOperationCodeForPlan(GOperation gOp, List<String> businessUnitList, 
            Long planNumber, Long planRevision, String whoModified,
            boolean cloneRelations, List<Object> saveObjectList, List<GUiCustomRecords> captureList, String currentBu) throws SQLException {
        GRouteOperationSteps operationStepMock = new GRouteOperationSteps();
        operationStepMock.setOperationCode(gOp.getOperationCode());
        operationStepMock.setPlanNumber(gOp.getPlanNumber());
        operationStepMock.setPlanRevision(gOp.getPlanRevision());
        operationStepMock.setGOperationHistPk(gOp.getGOperationHistPk());
        return cloneOperationCodeForPlan(operationStepMock, businessUnitList, planNumber, planRevision, whoModified, cloneRelations, saveObjectList, captureList, currentBu);
    }
    
    public GOperationToSnDefect getOperationToDefect(String operationCode, Long planNumber, Long planRevision, 
            String businessUnit, String defectCode) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "defectCode", defectCode));
        return querySingle(GOperationToSnDefect.class, conditions);
    }
    
    public GOperationToSkill getOperationToSkill(String operationCode, Long planNumber, Long planRevision, 
            String businessUnit, String skillLevel) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        if(planNumber == null) {
            planNumber = 0L;
        }
        if(planRevision == null) {
            planRevision = 0L;
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", planNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", planRevision));
        conditions.add(new QueryCondition(ConditionType.EQ,"skillLevel", skillLevel));
        return querySingle(GOperationToSkill.class, conditions);
    }
    
    /**
     * Clone an operation associated to step and populate the plan number plan revision with {@code planNumber, planRevision} of the cloned operation.
     * If the associated operation is common then it will not clone the operation
     * @see #cloneOperationCodeForPlan(com.tiptech.tipqadatamodel.domain.GRouteOperationSteps, java.util.List, java.lang.Long, java.lang.Long, java.lang.String, boolean, java.util.List, java.util.List, boolean) 
     */
    public GOperation cloneOperationCodeForPlan(GRouteOperationSteps opStep, List<String> businessUnitList,
            Long planNumber, Long planRevision, String whoModified,
            boolean cloneRelations, List<Object> saveObjectList, List<GUiCustomRecords> captureList, String currentBu) throws SQLException {
        return cloneOperationCodeForPlan(opStep, businessUnitList, planNumber, planRevision, whoModified, cloneRelations, saveObjectList, captureList, false, currentBu);
    }
    
    /**
     * Clone an operation associated to step and populate the plan number plan revision with {@code planNumber, planRevision} of the cloned operation.
     * If such operation ({@code opStep.operationCode, planNumber, planRevision}) already exists, 
     * then it will not clone the operation and return the existed operation with incremented revision (req# WR-2019-MFG-PLAN-0013.07).
     * 
     * @param opStep the operation step whose operation code need to be cloned (used properties: operationCode, planNumber, planRevision, businessUnit)
     * @param businessUnitList
     * @param planNumber plan number for the new cloned operation code
     * @param planRevision plan revision for the new cloned operation code
     * @param whoModified current logged in user
     * @param cloneRelations if true, then will clone all the relations (skill level, defect code, custom element) of the operation code too
     * @param saveObjectList list of all entities (excluding custom element) that needs to be saved
     * @param captureList if cloneRelation true, then it will contain all the cloned custom element list
     * @param cloneCommon if true, then operation will be cloned even if the step's operation is common, otherwise it will not clone common operation
     * @return new cloned operation entity if the opStep operation code is not common operation and if the cloned operation does not exist in DB, or
     *         new cloned operation entity if the opStep operation code is common operation but parameter cloneCommon is
     *              true and if the cloned operation does not exist in DB, or
     *         existed operation if the cloned operation already exists in DB, or
     *         null otherwise
     * @throws SQLException 
     */
    public GOperation cloneOperationCodeForPlan(GRouteOperationSteps opStep, List<String> businessUnitList,
            Long planNumber, Long planRevision, String whoModified,
            boolean cloneRelations, List<Object> saveObjectList, List<GUiCustomRecords> captureList, boolean cloneCommon, String currentBu) throws SQLException {
        // If cloneOperation is true then it will clone the operation even if the operaiton is common and will set the common operation value to false for the new operation
        if("N/A".equals(opStep.getOperationCode())) {
            return null;
        }
        GOperation sourceOperation = new GOperation();
        GOperation sourceOperationEntity = getOperationByHist(opStep.getGOperationHistPk());
//        GOperation sourceOperationEntity = getOperation(opStep.getOperationCode(), opStep.getPlanNumber(), opStep.getPlanRevision(), businessUnitList);
//        if(sourceOperationEntity == null) {
//            sourceOperationEntity = getOperation(opStep.getOperationCode(), 0L, 0L, businessUnitList);
//        }

        
        GOperation gOperationByPlanCheck = getOperation(opStep.getOperationCode(), planNumber, planRevision, businessUnitList);
        // If the operation code is already under this plan number plan revision, we should not clone the operation code
        // Otherwise, it will violate unique constraint
        if(gOperationByPlanCheck != null) {
            if(cloneCommon && "T".equals(gOperationByPlanCheck.getCommonOperation())) {
                gOperationByPlanCheck.setCommonOperation("F");
            }
            if ("I".equals(gOperationByPlanCheck.getRStatus())) {
                gOperationByPlanCheck.setRStatus("A");
                gOperationByPlanCheck.setRevision(gOperationByPlanCheck.getRevision() + 1);
                gOperationByPlanCheck.setWhoModified(whoModified);
                gOperationByPlanCheck.setDateModified(dateUtils.getCurrentUTCDate());
                gOperationByPlanCheck.setGOperationHistPk(null); // we do not know the histPk, as we are updating
            }
            return gOperationByPlanCheck;
        }

        if(sourceOperationEntity != null){
            BeanUtils.copyProperties(sourceOperationEntity, sourceOperation);
        }

        Long oldOpPk = sourceOperation.getGOperationPk();
        Long oldRevision = sourceOperation.getRevision();
        
        GOperation returnOperation = null;
        
        // If the operation is already added to the planNumber(comes as parameter in this funciton), then we donot need to add this operation to plan (it will violates unique constraint)
        if(sourceOperation.getOperationCode() != null 
                && (cloneCommon == true || !"T".equals(sourceOperation.getCommonOperation()))) {
            GOperation newOperation = new GOperation();
            copyProperties(sourceOperation, newOperation);
            newOperation.setCommonOperation("F");
            newOperation.setRevision(1);
            newOperation.setPlanNumber(planNumber);
            newOperation.setPlanRevision(planRevision);
            newOperation.setPlanApprovalStatus("NEW");
            newOperation.setWhoModified(whoModified);
            newOperation.setBusinessUnit(currentBu);
            newOperation.setDateModified(dateUtils.getCurrentUTCDate());
            newOperation.setGOperationPk(0);
            newOperation.setGOperationHistPk(null); // we do not know the histPk, as we are creating
            newOperation.setRStatus("A");
            if(captureList == null) {
                captureList = new ArrayList<>();
            }
            if(cloneRelations == true) {
                List<GOperationToSkill> skillList;
                skillList = getOperationToSkillList(opStep.getOperationCode(), sourceOperation.getPlanNumber(), sourceOperation.getPlanRevision(), businessUnitList);
                skillList.forEach(skill -> {
                    GOperationToSkill newSkill = getOperationToSkill(newOperation.getOperationCode(), planNumber, 
                            planRevision, skill.getBusinessUnit(), skill.getSkillLevel());
                    if(newSkill == null) {
                        newSkill = new GOperationToSkill();
                        BeanUtils.copyProperties(skill, newSkill);
                        newSkill.setOperationCode(newOperation.getOperationCode());
                        newSkill.setPlanNumber(planNumber);
                        newSkill.setPlanRevision(planRevision);
                        newSkill.setBusinessUnit(currentBu);
                        newSkill.setGOperationToSkillPk(0);
                        saveObjectList.add(newSkill);
                    }
                });
                List<GOperationToSnDefect> defectList;
                defectList = getOperationToDefectList(opStep.getOperationCode(), sourceOperation.getPlanNumber(), sourceOperation.getPlanRevision(), businessUnitList);
                defectList.forEach(defect -> {
                    GOperationToSnDefect newDefect = getOperationToDefect(newOperation.getOperationCode(), planNumber, planRevision,
                            defect.getBusinessUnit(), defect.getDefectCode());
                    if(newDefect == null) {
                        newDefect = new GOperationToSnDefect();
                        BeanUtils.copyProperties(defect, newDefect);
                        newDefect.setOperationCode(newOperation.getOperationCode());
                        newDefect.setPlanNumber(planNumber);
                        newDefect.setPlanRevision(planRevision);
                        newDefect.setGOperationToSnDefectPk(0);
                        newDefect.setBusinessUnit(currentBu);
                        saveObjectList.add(newDefect);
                    }
                });
                // mocking to reuse the previous parameter to reduce changes
                // cloning data segment will be handled in different function
                GUiCustomRecords customRecord = new GUiCustomRecords();
                customRecord.setModuleFk(oldOpPk);
                customRecord.setModuleRev(oldRevision);
                captureList.add(customRecord);
            }
            returnOperation = newOperation;
        }
        return returnOperation;
    }

    public GOperation getOpertionForRouteStep(GRouteOperationSteps opStep, List<String> businessUnitList) {
//        GOperation returnOperation = getOperation(opStep.getOperationCode(), opStep.getPlanNumber(), opStep.getPlanRevision(), businessUnitList);
//        if(returnOperation == null) {
//            returnOperation = getOperation(opStep.getOperationCode(), 0L, 0L, businessUnitList);
//        }
//        return returnOperation;
        return getOperationByHist(opStep.getGOperationHistPk());
    }
    
    public boolean saveObjectListOfOperationWithCapture(List<Object> saveObjectList, List<GOperation> operationList, List<List<GUiCustomRecords> > captureList,
                                                        List<GRouteOperationSteps> operationStepsToSave, Map<String, GOperation> updatedOperationByStep) {
        return saveObjectListOfOperationWithCapture(saveObjectList, operationList, captureList, null, operationStepsToSave, updatedOperationByStep);
    }
    public boolean saveObjectListOfOperationWithCapture(List<Object> saveObjectList, List<GOperation> operationList, List<List<GUiCustomRecords> > captureList,
            List<SnSpecInstructions> instructions, List<GRouteOperationSteps> operationStepsToSave, Map<String, GOperation> updatedOperationByStep) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(3000);
            saveObjectListOfOperationWithCaptureCommon(session, saveObjectList, operationList, captureList, instructions, operationStepsToSave, updatedOperationByStep);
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

    public boolean saveObjectListOfOperationWithCaptureInCurrentTransaction(List<Object> saveObjectList, List<GOperation> operationList, List<List<GUiCustomRecords> > captureList,
                                                        List<SnSpecInstructions> instructions, List<GRouteOperationSteps> operationStepsToSave, Map<String, GOperation> updatedOperationByStep) {
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        try {
            saveObjectListOfOperationWithCaptureCommon(session, saveObjectList, operationList, captureList, instructions, operationStepsToSave, updatedOperationByStep);
            isSuccess = true;
        } catch (Exception e) {
            throw e;
        }
        return isSuccess;
    }

    public void saveObjectListOfOperationWithCaptureCommon(Session session, List<Object> saveObjectList, List<GOperation> operationList, List<List<GUiCustomRecords> > captureList,
                                                        List<SnSpecInstructions> instructions, List<GRouteOperationSteps> operationStepsToSave, Map<String, GOperation> updatedOperationByStep) {

        saveObjectList.forEach(obj -> {
            session.saveOrUpdate(obj);
        });
        for(int i=0;i<operationList.size();i++) {
            GOperation gOp = operationList.get(i);
            gOp.setCommonOperation("F");
            GOperationExt ext = new GOperationExt();
            BeanUtils.copyProperties(gOp, ext, new String[]{ "GOperationHistPk" });
            if(StringHelper.isNullorEmpty(ext.getAppliesToTc())) {
                ext.setAppliesToTc("T");
            }
            if(StringHelper.isNullorEmpty(ext.getAppliesToMfg())) {
                ext.setAppliesToMfg("T");
            }
            if (StringHelper.isNullorEmpty(ext.getCloneAssociatedSpecInst())) {
                ext.setCloneAssociatedSpecInst("T");
            }
            if (StringHelper.isNullorEmpty(ext.getAllowEditPieceLevelData())) {
                ext.setAllowEditPieceLevelData("F");
            }
            session.saveOrUpdate(gOp);

            gOp = getOperationByPlanNumber(session, gOp.getOperationCode(), gOp.getPlanNumber(), gOp.getPlanRevision(), gOp.getBusinessUnit());

            ext.setGOperationPk(gOp.getGOperationPk());
            ext.setPlanNumber(gOp.getPlanNumber());
            ext.setPlanRevision(gOp.getPlanRevision());
            ext.setRevision(gOp.getRevision());

            GOperationHist hist = new GOperationHist();
            BeanUtils.copyProperties(gOp, hist, new String[]{ "GOperationHistPk" });

            session.save(ext);
            session.save(hist);
            gOp.setGOperationHistPk(hist.getGOperationHistPk());
            // process of clone data capture has been changed.
//                if(captureList != null){
//                    List<GUiCustomRecords> customRecords = captureList.get(i);
//                    if(customRecords != null) {
//                        for(GUiCustomRecords capture: customRecords) {
//                            capture.setModuleFk(gOp.getGOperationPk());
//                            session.save(capture);
//                        }
//                    }
//                }
        }
        if(operationStepsToSave != null && updatedOperationByStep != null) {
            for (GRouteOperationSteps step : operationStepsToSave) {
                String stepKey = step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode();
                GOperation operation = updatedOperationByStep.get(stepKey);
                if (operation != null) {
                    step.setGOperationHistPk(operation.getGOperationHistPk());
                }
                session.saveOrUpdate(step);
            }
        }
        if(instructions != null && !instructions.isEmpty()) {
            for(SnSpecInstructions instruction: instructions) {
                List<String> businessUnitList = new ArrayList<>();
                businessUnitList.add(instruction.getBusinessUnit());
                SnSpecInstructionsExt ext = new SnSpecInstructionsExt();
                BeanUtils.copyProperties(instruction, ext);
                session.saveOrUpdate(instruction);
                SnSpecInstructions newInstruction = gRouteCodeDAO.getSnSpecInstructionBySnAndRev(
                        session,
                        instruction.getSpecInstSn(),
                        instruction.getSpecInstRev(),
                        businessUnitList);
                ext.setSnSpecInstructionsPk(newInstruction.getSnSpecInstructionsPk());
                session.saveOrUpdate(ext);
            }
        }
    }
    
    public List<GOperation> getOperationCodeListByPlanNumber(Session session, List<String> businessUnitList, Long planNumber, Long planRevision){
        return getOperationCodeListByPlanNumber(session, businessUnitList, planNumber, planRevision, null);
    }
    public List<GOperation> getOperationCodeListByPlanNumber(List<String> businessUnitList, Long planNumber, Long planRevision, String operationCode){
        Session session = sessionFactory.openSession();
        return getOperationCodeListByPlanNumber(session, businessUnitList, planNumber, planRevision, operationCode);
    }
    public List<GOperation> getOperationCodeListByPlanNumber(Session session, List<String> businessUnitList,
           Long planNumber, Long planRevision,
           String operationCode){
        List<GOperation> operationList = new ArrayList<GOperation>();
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT A.*\n"
                + " FROM G_OPERATION A "
                + " LEFT JOIN G_OPERATION_EXT C "
                + " ON A.G_OPERATION_PK = C.G_OPERATION_PK "
                + " AND A.OPERATION_CODE = C.OPERATION_CODE "
                + " AND A.BUSINESS_UNIT = C.BUSINESS_UNIT "
                + " AND A.REVISION = C.REVISION ");
        
        sb.append(" WHERE A.R_STATUS = 'A' ");
        sb.append(" AND A.BUSINESS_UNIT IN (:businessUnitList) ");
        
        if(StringHelper.isNullorEmpty(operationCode)){
            sb.append(" AND C.COMMON_OPERATION <> 'T' ");
        } else {
            sb.append(" AND A.OPERATION_CODE = :operationCode ");
        }
        
        if(planNumber == null) {
            sb.append(" AND C.PLAN_NUMBER = 0 ");
        } else {
            sb.append(" AND C.PLAN_NUMBER = :planNumber ");
        }
        
        if(planRevision == null) {
            sb.append(" AND C.PLAN_REVISION = 0 ");
        } else {
            sb.append(" AND C.PLAN_REVISION = :planRevision ");
        }
        NativeQuery query = session.createNativeQuery(sb.toString()).addEntity(GOperation.class);
        query.setParameterList("businessUnitList", businessUnitList);
        if(planNumber != null) {            
            query.setParameter("planNumber", planNumber);
        }
        if(planRevision != null) {            
            query.setParameter("planRevision", planRevision);
        }
        if(!StringHelper.isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        operationList = query.list();
        return operationList;
    }
    
    public List<GOperation> getCommonOperationCodeList(Session session, List<String> businessUnitList){
        List<GOperation> operationList = new ArrayList<GOperation>();
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT A.*\n"
                + " FROM G_OPERATION A "
                + " LEFT JOIN G_OPERATION_EXT C "
                + " ON A.G_OPERATION_PK = C.G_OPERATION_PK "
                + " AND A.OPERATION_CODE = C.OPERATION_CODE "
                + " AND A.BUSINESS_UNIT = C.BUSINESS_UNIT "
                + " AND A.REVISION = C.REVISION ");
        
        sb.append(" WHERE A.R_STATUS = 'A' ");
        sb.append(" AND A.BUSINESS_UNIT IN (:businessUnitList) ");
        sb.append(" AND C.COMMON_OPERATION = 'T' ");
        NativeQuery query = session.createNativeQuery(sb.toString()).addEntity(GOperation.class);
        query.setParameterList("businessUnitList", businessUnitList);
        
        operationList = query.list();
        return operationList;
    }
    
    public List<OpCritRequiredTools> getOpCriteriaReqToolList(String operationCode, long revision, String businessUnit){
        return getOpCriteriaReqToolList(operationCode, revision, businessUnit, null, null);
    }

    public List<OpCritRequiredTools> getOpCriteriaReqToolList(String operationCode, long revision, String businessUnit, Long planNumber, Long planRevision){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "operationCode", operationCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", revision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "planNumber", Objects.requireNonNullElse(planNumber, 0L)));
        conditions.add(new QueryCondition(ConditionType.EQ, "planRevision", Objects.requireNonNullElse(planRevision, 0L)));
        List<OpCritRequiredTools> response = queryList(OpCritRequiredTools.class, conditions);
        return response;
    }

    public List<OpCritRequiredTools> getOpCriteriaReqToolListPerWo(String workOrder, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT DISTINCT OP_CRIT_REQ_TOOLS.* FROM OP_CRIT_REQ_TOOLS\n" +
                "LEFT JOIN G_WORK_ORDER_OPERATION_STEPS "+getNolockString() +
                "ON OP_CRIT_REQ_TOOLS.OPERATION_CODE = G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE \n" +
                "AND OP_CRIT_REQ_TOOLS.REVISION = G_WORK_ORDER_OPERATION_STEPS.OPCODE_REVISION \n" +
                "AND G_WORK_ORDER_OPERATION_STEPS.STEP_SN IN (SELECT MAX(STEP_SN)\n" +
                "       FROM G_WORK_ORDER_OPERATION_STEPS G_WORK_ORDER_OPERATION_STEPS_1 "+getNolockString() +
                "       WHERE G_WORK_ORDER_OPERATION_STEPS_1.WORK_ORDER = :workOrder \n" +
                "       AND G_WORK_ORDER_OPERATION_STEPS_1.BUSINESS_UNIT IN (:businessUnitList) \n" +
                "       GROUP BY GROUP_ID)\n" +
                "WHERE G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = :workOrder \n" +
                "AND OP_CRIT_REQ_TOOLS.BUSINESS_UNIT IN (:businessUnitList) \n" +
                "AND G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER IS NOT NULL");
        NativeQuery query = session.createNativeQuery(sb.toString()).addEntity(OpCritRequiredTools.class);
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("workOrder", workOrder);
        List<OpCritRequiredTools> response = query.list();
        return response;
    }
    
    public GOperation getOperation(long gOperationPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GOperationPk", gOperationPk));
        GOperation gOp = querySingle(session, GOperation.class, conditions);
        return gOp;
    }

    public GOperation getOperationCodeForStep(String operationCode, List<String> businessUnitList, Long planNumber,
                                              Long planRevision, long opcodeRevision) {
        return getOperationCodeForStep(operationCode, businessUnitList,
                planNumber, planRevision, opcodeRevision, sessionFactory.getCurrentSession());
    }

    public GOperation getOperationCodeForStep(String operationCode, List<String> businessUnitList, Long planNumber,
                                              Long planRevision, long opcodeRevision, Session session) {
        GOperation operation = getOperationByRev(operationCode, businessUnitList, planNumber, planRevision, opcodeRevision, session);
        if (isNull(operation) || operation.getGOperationPk() == 0) {
            operation = getOperationByRev(operationCode, businessUnitList, 0L, 0L, opcodeRevision, session);
        }
        return operation;
    }

    public List<GOperationHist> getOperationCodeAuditTrail(String operationCode, long planNumber, long planRevision, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        String sqlQuery = getOperationHistQuerySql(operationCode, planNumber, planRevision, businessUnit);
        NativeQuery query = session.createNativeQuery(sqlQuery);
        setParameterForOpCodeQuery(operationCode, planNumber, planRevision, businessUnit, query);
        List<Object[]> rawOperationCodeHistWithExtList = query.list();
        List<GOperationHist> operationCodeListWithExt = convertRawDataIntoOpCodeHist(rawOperationCodeHistWithExtList);

        return operationCodeListWithExt;
    }

    public String getGOperationSelectFields(String nameSpace){
        List<String> columnNames = new ArrayList<>(Arrays.asList("OPERATION_CODE", "OPERATION_DESC", "PASS_FAIL",
                "WARN_OF_OPEN_NC", "ALLOW_PRO_W_OPENNC", "ALLOW_MODS_BY_USR", "OPERATION_OFFSET", "OPERATION_ORDER",
                "R_STATUS", "DEFECT_POPUP_SN", "APPLIES_TO_IP", "APPLIES_TO_ROUTING", "APPLIES_TO_NC", "APPLIES_TO_SPC",
                "BUSINESS_UNIT", "USE_AS_DEVHIST_REC", "PREVENT_IF_PRIOR_INCOMPLETE", "WHO_MODIFIED", "DATE_MODIFIED",
                "SN_POPUP_TYPE", "ATTACHMENT_GRP_TEMPLATE", "ROUTE_CODE", "REQ_TOOL_USAGE", "MIN_TOOLS_REQUIRED",
                "LIMIT_CONFIG_ACCESS", "HOST_MRP_TYPE", "HOST_ORGANIZATION", "HOST_LAST_IMPORT_DATE", "LAUNCH_EXTERNAL_TYPE",
                "OP_CONTROL_FROM_HOST", "OP_CONTROL_INSPECTION", "OP_CONTROL_MANUFACTURING", "OP_CONTROL_OSP",
                "G_OPERATION_PK", "REVISION", "CUSTOM_POPUP_REVISION", "REWORK_STEP", "USE_FOR_FAI_PROCESSING",
                "PLAN_NUMBER", "PLAN_REVISION"));
        return convertColumnsToSelectQueryString(columnNames, nameSpace);
    }

    public String getGOperationExtSelectFields(String nameSpace){
        List<String> columnNames = new ArrayList<>(Arrays.asList("REQ_SFE_WITNESS", "COMMON_OPERATION", "PLAN_APPROVAL_STATUS",
                "APPROVAL_MTSN", "ATTACH_GRP_APPR", "OPERATION_EXT_ID", "ALLOW_PROCESS_PRERELEASE_TCM", "ALLOW_GROUP_OP_COMPLETION",
                "APPLIES_TO_TC", "APPLIES_TO_MFG", "CLONE_ASSOCIATED_SPEC_INST", "APPROVAL_GROUP", "ALLOW_EDIT_PIECE_LEVEL_DATA",
                "WITNESS_EMAIL_TEMPLT", "INSPECT_APPROVAL_GRP", "ACTION_ITEM_EMAIL_TEMPLT", "ALW_PROC_OPEN_ACTION_ITEM"));
        return convertColumnsToSelectQueryString(columnNames, nameSpace);
    }

    public String getGOperationHistSelectFields(String nameSpace){
        List<String> columnNames = new ArrayList<>(Arrays.asList("OPERATION_CODE", "OPERATION_DESC", "PASS_FAIL",
                "WARN_OF_OPEN_NC", "ALLOW_PRO_W_OPENNC", "ALLOW_MODS_BY_USR", "OPERATION_OFFSET", "OPERATION_ORDER",
                "R_STATUS", "DEFECT_POPUP_SN", "APPLIES_TO_IP", "APPLIES_TO_ROUTING", "APPLIES_TO_NC", "APPLIES_TO_SPC",
                "BUSINESS_UNIT", "USE_AS_DEVHIST_REC", "PREVENT_IF_PRIOR_INCOMPLETE", "WHO_MODIFIED", "DATE_MODIFIED",
                "SN_POPUP_TYPE", "ATTACHMENT_GRP_TEMPLATE", "ROUTE_CODE", "REQ_TOOL_USAGE", "MIN_TOOLS_REQUIRED",
                "LIMIT_CONFIG_ACCESS", "HOST_MRP_TYPE", "HOST_ORGANIZATION", "HOST_LAST_IMPORT_DATE", "LAUNCH_EXTERNAL_TYPE",
                "OP_CONTROL_FROM_HOST", "OP_CONTROL_INSPECTION", "OP_CONTROL_MANUFACTURING", "OP_CONTROL_OSP",
                "G_OPERATION_PK", "REVISION", "CUSTOM_POPUP_REVISION", "G_OPERATION_HIST_PK", "REWORK_STEP", "USE_FOR_FAI_PROCESSING",
                "PLAN_NUMBER", "PLAN_REVISION"));
        return convertColumnsToSelectQueryString(columnNames, nameSpace);
    }

    public String getGOperationExtSelectFields(String nameSpace, List<String> columnNames){
        return convertColumnsToSelectQueryString(columnNames, nameSpace);
    }

    private String convertColumnsToSelectQueryString(List<String> columnNameList, String nameSpace){
        StringBuilder sb = new StringBuilder();
        for(String columnName : columnNameList){
            sb.append( (!StringHelper.isNullorEmpty(nameSpace) ? nameSpace + "." : "" ) + columnName + ", ");
        }
        sb.replace(sb.length() - 2, sb.length(),  " ");
        return sb.toString();
    }

    public String getGOperationHistJoinWithGoperation(String opHistNameSpace, String opCodeNameSpace){
        return createLeftJoinClause("G_OPERATION_HIST", opHistNameSpace, opCodeNameSpace
                , new String[]{"BUSINESS_UNIT", "REVISION", "OPERATION_CODE", "PLAN_NUMBER", "PLAN_REVISION"});
    }

    public String getGOperationExtJoinWithGoperation(String opExtNameSpace, String opCodeNameSpace){
        return createLeftJoinClause("G_OPERATION_EXT", opExtNameSpace, opCodeNameSpace
                , new String[]{"G_OPERATION_PK", "REVISION"});
    }

    public String getGOperationExtJoinWithGoperationHist(String opExtNameSpace, String opCodeNameSpace){
        return createLeftJoinClause("G_OPERATION_EXT", opExtNameSpace, opCodeNameSpace
                , new String[]{"OPERATION_CODE", "REVISION", "PLAN_NUMBER", "PLAN_REVISION", "BUSINESS_UNIT"});
    }

    public String createLeftJoinClause(String joiningTable, String nameSpaceJoiningTable,
                                       String nameSpaceToBeJoinedTable, String[] joinColumns){
        StringBuilder sb = new StringBuilder();
        sb.append("LEFT JOIN " +
                joiningTable +
                (!StringHelper.isNullorEmpty(nameSpaceJoiningTable) ? " " + nameSpaceJoiningTable : "" ) + " \n");
        String joinClause = "";
        String conjunction = "ON ";
        for(int idx=0; idx<joinColumns.length; idx++){
            joinClause = conjunction
                    + (!StringHelper.isNullorEmpty(nameSpaceJoiningTable) ? nameSpaceJoiningTable + "." : "" ) + joinColumns[idx]
                    + " = "
                    + (!StringHelper.isNullorEmpty(nameSpaceToBeJoinedTable) ? nameSpaceToBeJoinedTable + "." : "" ) + joinColumns[idx]
                    + " \n";
            sb.append(joinClause);
            conjunction = "AND ";
        }
        return sb.toString();
    }

    private String getOperationCodeQuerySql(OperationCodeQueryRequestDTO request){
        StringBuilder sb = new StringBuilder();
        sb.append(  "SELECT " +
                    getGOperationSelectFields("gOp") +
                    ", gOpHist.G_OPERATION_HIST_PK, " +
                    getGOperationExtSelectFields("gOpExt") +
                    "FROM G_OPERATION gOp \n" +
                    getGOperationHistJoinWithGoperation("gOpHist", "gOp") +
                    getGOperationExtJoinWithGoperation("gOpExt", "gOp"));

        if (shouldFilterByFactor(request)) {
            sb.append(" LEFT JOIN G_FACTORY_OPERATION_REL G_FACTORY_OPERATION_REL" +
                    "       ON G_FACTORY_OPERATION_REL.OPERATION_CODE = gOp.OPERATION_CODE" +
                    "       AND G_FACTORY_OPERATION_REL.BUSINESS_UNIT in ( :businessUnit ) ");
        }

        sb.append("WHERE 1=1 ");

        //G_Operation fields

        sb.append(" AND gOp.BUSINESS_UNIT IN ( :businessUnit ) ");

        if(request.getGOperationPk() != 0){
            sb.append(" AND gOp.G_OPERATION_PK = :GOperationPk ");
        }

        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")){
                sb.append(" AND gOp.OPERATION_CODE LIKE :operationCode ");
            }
            else{
                sb.append(" AND gOp.OPERATION_CODE = :operationCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(request.getOperationDesc())){
            if(request.getOperationDesc().contains("%") || request.getOperationDesc().contains("_")){
                sb.append(" AND gOp.OPERATION_DESC LIKE :operationDesc ");
            }
            else{
                sb.append(" AND gOp.OPERATION_DESC = :operationDesc ");
            }
        }

        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            sb.append(" AND gOp.R_STATUS = :RStatus ");
        }

        if(!StringHelper.isNullorEmpty(request.getRouteCode())){
            if(request.getRouteCode().contains("%") || request.getRouteCode().contains("_")){
                sb.append(" AND gOp.ROUTE_CODE LIKE :routeCode ");
            }
            else{
                sb.append(" AND gOp.ROUTE_CODE = :routeCode ");
            }
        }

        if(!StringHelper.isNullorEmpty(request.getFilterOpcodeFindForm()) && request.getFilterOpcodeFindForm().equals("T")){
            sb.append(" AND gOp.OPERATION_CODE in ( :opCodeList ) ");
        }

        if(!StringHelper.isNullorEmpty(request.getLaunchExternalType())){
            sb.append(" AND gOp.LAUNCH_EXTERNAL_TYPE = :launchExternalType ");
        }


        if(!StringHelper.isNullorEmpty(request.getOpControlFromHost())){
            sb.append(" AND gOp.OP_CONTROL_FROM_HOST = :opControlFromHost ");
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlInspection())){
            sb.append(" AND gOp.OP_CONTROL_INSPECTION = :opControlInspection ");
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlManufacturing())){
            sb.append(" AND gOp.OP_CONTROL_MANUFACTURING = :opControlManufacturing ");
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlOsp())){
            sb.append(" AND gOp.OP_CONTROL_OSP = :opControlOsp ");
        }

        if(!StringHelper.isNullorEmpty(request.getReworkStep())){
            sb.append(" AND gOp.REWORK_STEP = :reworkStep ");
        }

        if(!StringHelper.isNullorEmpty(request.getUseForFaiProcessing())){
            sb.append(" AND gOp.USE_FOR_FAI_PROCESSING = :useForFaiProcessing ");
        }

        if(!StringHelper.isNullorEmpty(request.getUseAsDevhistRec())){
            sb.append(" AND gOp.USE_AS_DEVHIST_REC = :useAsDevhistRec ");
        }

        if(request.getPlanNumber() != null) {
            sb.append(" AND gOp.PLAN_NUMBER = :planNumber ");
        }

        if(request.getPlanRevision() != null) {
            sb.append(" AND gOp.PLAN_REVISION = :planRevision ");
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToIp())){
            sb.append(" AND gOp.APPLIES_TO_IP = :appliesToIp ");
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToRouting())){
            sb.append(" AND gOp.APPLIES_TO_ROUTING = :appliesToRouting ");
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToNc())){
            sb.append(" AND gOp.APPLIES_TO_NC = :appliesToNc ");
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToSpc())){
            sb.append(" AND gOp.APPLIES_TO_SPC = :appliesToSpc ");
        }

        if(!isNull(request.getLaunchExternalTypeList()) && request.getLaunchExternalTypeList().size() > 0) {
            sb.append(" AND gOp.LAUNCH_EXTERNAL_TYPE IN ( :launchExternalTypeList ) ");
        }

        //G_Operation_Ext fields

        if(!StringHelper.isNullorEmpty(request.getAppliesToTc())){
            sb.append(" AND gOpExt.APPLIES_TO_TC = :appliesToTc ");
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToMfg())){
            sb.append(" AND gOpExt.APPLIES_TO_MFG = :appliesToMfg ");
        }

        if(!StringHelper.isNullorEmpty(request.getApprovalGroup())){
            if(request.getApprovalGroup().contains("%") || request.getApprovalGroup().contains("_")){
                sb.append(" AND gOpExt.APPROVAL_GROUP LIKE :approvalGroup ");
            }
            else{
                sb.append(" AND gOpExt.APPROVAL_GROUP = :approvalGroup ");
            }
        }

        if (!StringHelper.isNullorEmpty(request.getInspectApprovalGrp())) {
            if (request.getInspectApprovalGrp().contains("%") || request.getInspectApprovalGrp().contains("_")) {
                sb.append(" AND gOpExt.INSPECT_APPROVAL_GRP LIKE :inspectApprovalGrp ");
            } else {
                sb.append(" AND gOpExt.INSPECT_APPROVAL_GRP = :inspectApprovalGrp ");
            }
        }

        if(!StringHelper.isNullorEmpty(request.getAlwProcOpenActionItem())) {
            sb.append(" AND gOpExt.ALW_PROC_OPEN_ACTION_ITEM = :alwProcOpenActionItem ");
        }

        if (shouldFilterByFactor(request)) {
            sb.append(" AND G_FACTORY_OPERATION_REL.FACTORY_CODE = :factoryCode ");
        }


        sb.append(" ORDER BY gOp.OPERATION_CODE ");

        return sb.toString();
    }

    private void setParameterForOpCodeQuery(OperationCodeQueryRequestDTO request, List<String> businessUnitList, NativeQuery query) {
        query.setParameterList("businessUnit", businessUnitList);

        if(request.getGOperationPk() != 0){
            query.setParameter("GOperationPk", request.getGOperationPk());
        }

        if(!StringHelper.isNullorEmpty(request.getOperationCode())){
            query.setParameter("operationCode", request.getOperationCode());
        }

        if(!StringHelper.isNullorEmpty(request.getOperationDesc())){
            query.setParameter("operationDesc", request.getOperationDesc());
        }

        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            query.setParameter("RStatus", request.getrStatus());
        }

        if(!StringHelper.isNullorEmpty(request.getRouteCode())){
            query.setParameter("routeCode", request.getRouteCode());
        }

        if(!StringHelper.isNullorEmpty(request.getFilterOpcodeFindForm()) && request.getFilterOpcodeFindForm().equals("T")){
            query.setParameter("opCodeList", (request.getOpCodeList() != null && request.getOpCodeList().size() > 0) ?
                    request.getOpCodeList(): "");
        }

        if(!StringHelper.isNullorEmpty(request.getLaunchExternalType())){
            query.setParameter("launchExternalType", request.getLaunchExternalType());
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlFromHost())){
            query.setParameter("opControlFromHost", request.getOpControlFromHost());
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlInspection())){
            query.setParameter("opControlInspection", request.getOpControlInspection());
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlManufacturing())){
            query.setParameter("opControlManufacturing", request.getOpControlManufacturing());
        }

        if(!StringHelper.isNullorEmpty(request.getOpControlOsp())){
            query.setParameter("opControlOsp", request.getOpControlOsp());
        }

        if(!StringHelper.isNullorEmpty(request.getReworkStep())){
            query.setParameter("reworkStep", request.getReworkStep());
        }

        if(!StringHelper.isNullorEmpty(request.getUseForFaiProcessing())){
            query.setParameter("useForFaiProcessing", request.getUseForFaiProcessing());
        }

        if(!StringHelper.isNullorEmpty(request.getUseAsDevhistRec())){
            query.setParameter("useAsDevhistRec", request.getUseAsDevhistRec());
        }

        if(request.getPlanNumber() != null) {
            query.setParameter("planNumber", request.getPlanNumber());
        }

        if(request.getPlanRevision() != null) {
            query.setParameter("planRevision", request.getPlanRevision());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToIp())){
            query.setParameter("appliesToIp", request.getAppliesToIp());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToRouting())){
            query.setParameter("appliesToRouting", request.getAppliesToRouting());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToNc())){
            query.setParameter("appliesToNc", request.getAppliesToNc());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToSpc())){
            query.setParameter("appliesToSpc", request.getAppliesToSpc());
        }

        if(!isNull(request.getLaunchExternalTypeList()) && request.getLaunchExternalTypeList().size() > 0) {
            query.setParameterList("launchExternalTypeList", request.getLaunchExternalTypeList());
        }

        if(!StringHelper.isNullorEmpty(request.getInspectApprovalGrp())){
            query.setParameter("inspectApprovalGrp", request.getInspectApprovalGrp());
        }

        if(!StringHelper.isNullorEmpty(request.getAlwProcOpenActionItem())){
            query.setParameter("alwProcOpenActionItem", request.getAlwProcOpenActionItem());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToTc())){
            query.setParameter("appliesToTc", request.getAppliesToTc());
        }

        if(!StringHelper.isNullorEmpty(request.getAppliesToMfg())){
            query.setParameter("appliesToMfg", request.getAppliesToMfg());
        }

        if(!StringHelper.isNullorEmpty(request.getApprovalGroup())){
            query.setParameter("approvalGroup", request.getApprovalGroup());
        }

        if (shouldFilterByFactor(request)) {
            query.setParameter("factoryCode", request.getFactory());
        }
    }

    public List<GOperation> convertRawDataIntoOpCode(List<Object[]> rawOperationCodeWithExtList){
        List<GOperation> operationList = new ArrayList<>();

        for(Object[] queryResult: rawOperationCodeWithExtList){
            GOperation opCode = new GOperation();
            int index = 0;

            //G_OPERATION field
            opCode.setOperationCode((String) queryResult[index++]);
            opCode.setOperationDesc((String) queryResult[index++]);
            opCode.setPassFail((String) queryResult[index++]);
            opCode.setWarnOfOpenNc((String) queryResult[index++]);
            opCode.setAllowProWOpennc((String) queryResult[index++]);
            opCode.setAllowModsByUsr((String) queryResult[index++]);
            opCode.setOperationOffset(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ) : null);
            index++;
            opCode.setOperationOrder(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCode.setRStatus((String) queryResult[index++]);
            opCode.setDefectPopupSn(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCode.setAppliesToIp((String) queryResult[index++]);
            opCode.setAppliesToRouting((String) queryResult[index++]);
            opCode.setAppliesToNc((String) queryResult[index++]);
            opCode.setAppliesToSpc((String) queryResult[index++]);
            opCode.setBusinessUnit((String) queryResult[index++]);
            opCode.setUseAsDevhistRec((String) queryResult[index++]);
            opCode.setPreventIfPriorIncomplete((String) queryResult[index++]);
            opCode.setWhoModified((String) queryResult[index++]);
            opCode.setDateModified((Date) queryResult[index++]);
            opCode.setSnPopupType((String) queryResult[index++]);
            opCode.setAttachmentGrpTemplate(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCode.setRouteCode((String) queryResult[index++]);
            opCode.setReqToolUsage((String) queryResult[index++]);
            opCode.setMinToolsRequired(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCode.setLimitConfigAccess((String) queryResult[index++]);
            opCode.setHostMrpType((String) queryResult[index++]);
            opCode.setHostOrganization((String) queryResult[index++]);
            opCode.setHostLastImportDate((Date) queryResult[index++]);
            opCode.setLaunchExternalType((String) queryResult[index++]);
            opCode.setOpControlFromHost((String) queryResult[index++]);
            opCode.setOpControlInspection((String) queryResult[index++]);
            opCode.setOpControlManufacturing((String) queryResult[index++]);
            opCode.setOpControlOsp((String) queryResult[index++]);
            opCode.setGOperationPk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCode.setRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCode.setCustomPopupRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCode.setReworkStep((String) queryResult[index++]);
            opCode.setUseForFaiProcessing((String) queryResult[index++]);
            opCode.setPlanNumber(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCode.setPlanRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;

            //G_OPERATION_HIST fields
            opCode.setGOperationHistPk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;

            //G_OPERATION_EXT fields
            opCode.setReqSfeWitness((String) queryResult[index++]);
            opCode.setCommonOperation((String) queryResult[index++]);
            opCode.setPlanApprovalStatus((String) queryResult[index++]);
            opCode.setApprovalMtsn(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCode.setAttachGrpAppr(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index += 2; // Skipping OPERATION_EXT_ID
            opCode.setAllowProcessPreReleaseTcm((String) queryResult[index++]);
            opCode.setAllowGroupOpCompletion((String) queryResult[index++]);
            opCode.setAppliesToTc((String) queryResult[index++]);
            opCode.setAppliesToMfg((String) queryResult[index++]);
            opCode.setCloneAssociatedSpecInst((String) queryResult[index++]);
            opCode.setApprovalGroup((String) queryResult[index++]);
            opCode.setAllowEditPieceLevelData((String) queryResult[index++]);
            opCode.setWitnessEmailTemplt((String) queryResult[index++]);
            opCode.setInspectApprovalGrp((String) queryResult[index++]);
            opCode.setActionItemEmailTemplt((String) queryResult[index++]);
            opCode.setAlwProcOpenActionItem((String) queryResult[index++]);

            operationList.add(opCode);
        }

        return operationList;
    }

    private boolean shouldFilterByFactor(OperationCodeQueryRequestDTO requestDTO) {
        return "T".equals(requestDTO.getUseFactoryToOperation()) && !StringHelper.isNullorEmpty(requestDTO.getFactory());
    }

    String getOperationHistQuerySql(String operationCode, long planNumber, long planRevision, String businessUnit) {
        List<String> extTableColumnNames = new ArrayList<>(Arrays.asList("WITNESS_EMAIL_TEMPLT", "INSPECT_APPROVAL_GRP",
                "ACTION_ITEM_EMAIL_TEMPLT", "ALW_PROC_OPEN_ACTION_ITEM"));
        StringBuilder sb = new StringBuilder();
        sb.append(  "SELECT " +
                getGOperationHistSelectFields("gOpHist") +
                ", " +
                getGOperationExtSelectFields("gOpExt", extTableColumnNames) +
                "FROM G_OPERATION_HIST gOpHist \n" +
                getGOperationExtJoinWithGoperationHist("gOpExt", "gOpHist"));

        sb.append("WHERE 1=1 \n");
        sb.append(" AND gOpHist.OPERATION_CODE = :operationCode \n");
        sb.append(" AND gOpHist.PLAN_NUMBER = :planNumber \n");
        sb.append(" AND gOpHist.PLAN_REVISION = :planRevision \n");
        sb.append(" AND gOpHist.BUSINESS_UNIT = :businessUnit \n");

        return sb.toString();
    }

    private void setParameterForOpCodeQuery(String operationCode, long planNumber, long planRevision, String businessUnit,
                                            NativeQuery query) {
        query.setParameter("operationCode", operationCode);
        query.setParameter("planNumber", planNumber);
        query.setParameter("planRevision", planRevision);
        query.setParameter("businessUnit", businessUnit);
    }

    public List<GOperationHist> convertRawDataIntoOpCodeHist(List<Object[]> rawOperationCodeHistWithExtList){
        List<GOperationHist> operationHistList = new ArrayList<>();

        for(Object[] queryResult: rawOperationCodeHistWithExtList){
            GOperationHist opCodeHist = new GOperationHist();
            int index = 0;

            //G_OPERATION_HIST field
            opCodeHist.setOperationCode((String) queryResult[index++]);
            opCodeHist.setOperationDesc((String) queryResult[index++]);
            opCodeHist.setPassFail((String) queryResult[index++]);
            opCodeHist.setWarnOfOpenNc((String) queryResult[index++]);
            opCodeHist.setAllowProWOpennc((String) queryResult[index++]);
            opCodeHist.setAllowModsByUsr((String) queryResult[index++]);
            opCodeHist.setOperationOffset(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ) : null);
            index++;
            opCodeHist.setOperationOrder(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCodeHist.setRStatus((String) queryResult[index++]);
            opCodeHist.setDefectPopupSn(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCodeHist.setAppliesToIp((String) queryResult[index++]);
            opCodeHist.setAppliesToRouting((String) queryResult[index++]);
            opCodeHist.setAppliesToNc((String) queryResult[index++]);
            opCodeHist.setAppliesToSpc((String) queryResult[index++]);
            opCodeHist.setBusinessUnit((String) queryResult[index++]);
            opCodeHist.setUseAsDevhistRec((String) queryResult[index++]);
            opCodeHist.setPreventIfPriorIncomplete((String) queryResult[index++]);
            opCodeHist.setWhoModified((String) queryResult[index++]);
            opCodeHist.setDateModified((Date) queryResult[index++]);
            opCodeHist.setSnPopupType((String) queryResult[index++]);
            opCodeHist.setAttachmentGrpTemplate(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCodeHist.setRouteCode((String) queryResult[index++]);
            opCodeHist.setReqToolUsage((String) queryResult[index++]);
            opCodeHist.setMinToolsRequired(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCodeHist.setLimitConfigAccess((String) queryResult[index++]);
            opCodeHist.setHostMrpType((String) queryResult[index++]);
            opCodeHist.setHostOrganization((String) queryResult[index++]);
            opCodeHist.setHostLastImportDate((Date) queryResult[index++]);
            opCodeHist.setLaunchExternalType((String) queryResult[index++]);
            opCodeHist.setOpControlFromHost((String) queryResult[index++]);
            opCodeHist.setOpControlInspection((String) queryResult[index++]);
            opCodeHist.setOpControlManufacturing((String) queryResult[index++]);
            opCodeHist.setOpControlOsp((String) queryResult[index++]);
            opCodeHist.setGOperationPk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCodeHist.setRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCodeHist.setCustomPopupRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCodeHist.setGOperationHistPk(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : null);
            index++;
            opCodeHist.setReworkStep((String) queryResult[index++]);
            opCodeHist.setUseForFaiProcessing((String) queryResult[index++]);
            opCodeHist.setPlanNumber(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;
            opCodeHist.setPlanRevision(( queryResult[index] != null ) ? ( (BigDecimal) queryResult[index] ).longValue() : 0L);
            index++;

            //G_OPERATION_EXT fields
            opCodeHist.setWitnessEmailTemplt((String) queryResult[index++]);
            opCodeHist.setInspectApprovalGrp((String) queryResult[index++]);
            opCodeHist.setActionItemEmailTemplt((String) queryResult[index++]);
            opCodeHist.setAlwProcOpenActionItem((String) queryResult[index++]);

            operationHistList.add(opCodeHist);
        }

        return operationHistList;
    }
}
