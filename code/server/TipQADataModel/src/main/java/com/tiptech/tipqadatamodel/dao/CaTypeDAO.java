// LINT_TAG 56DED0DC7AAD3A92BD27F1E01EB96605C38DD757F9AEE334DB2A34096045A58E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.domain.CaProcessReport;
import com.tiptech.tipqadatamodel.domain.CaTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeCaCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCategoryCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeDefectLocationRel;
import com.tiptech.tipqadatamodel.domain.CaTypeExt;
import com.tiptech.tipqadatamodel.domain.CaTypeExtHist;
import com.tiptech.tipqadatamodel.domain.CaTypeFactoryCodeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTypeProcessCdRel;
import com.tiptech.tipqadatamodel.domain.CaTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.CaTypeStdLnRel;
import com.tiptech.tipqadatamodel.domain.CaTypeTaskPlanTemplate;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCategory;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GFactoryCode;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.CaTypeApprGroupRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeFactoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */

@Repository(value = "CaTypeDAO")
@Transactional
public class CaTypeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public CaType getCaType(String aTypeCode, long aTypeRev, List<String> aBusinessUnitList) {
        CaType caType;
        CaTypeExt caTypeExt;

        if (aTypeRev > 0) {
            CaTypeHist caTypeHist = getCaType(aBusinessUnitList, aTypeRev, aTypeCode );
            CaTypeExtHist caTypeExtHist = caTypeHist.getCaTypeExt();
            caType = new CaType();
            caTypeExt = new CaTypeExt();
            BeanUtils.copyProperties(caTypeHist, caType, PropertyHelper.getNullPropertyNames(caTypeHist));
            BeanUtils.copyProperties(caTypeExtHist, caTypeExt, PropertyHelper.getNullPropertyNames(caTypeExtHist));
            caType.setCaTypeExt(caTypeExt);
        } else { //lgh 12/9/2015: get current type from NC_TYPE
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "type", aTypeCode));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", aBusinessUnitList));
            CaType caTypeFromDb = querySingle(CaType.class, conditions);
            caType = setDfltCaTypeExtIfExtIsNull(caTypeFromDb);
        }
        return caType;
    }
     
    public CaTypeHist getCaType(List<String> businessUnitList,long typeRev, String type ){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (typeRev > 0L) {
            conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        CaTypeHist caTypes = querySingle(CaTypeHist.class, conditions);
        CaTypeHist caTypeHistToReturn = setDfltCaTypeExtHistIfExtIsNull(caTypes);
        return caTypeHistToReturn;
    }
    
    public CaTypeHist getCaType(Session session, List<String> businessUnitList,long typeRev, String type ){
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        CaTypeHist caTypes = querySingle(session, CaTypeHist.class, conditions);
        CaTypeHist caTypeHistToReturn = setDfltCaTypeExtHistIfExtIsNull(caTypes);
        return caTypeHistToReturn;
    }
    
    public List<CaType> getCaTypesToCreate(List<String> caTypesToCreate, List<String> businessUnitList, String module){
        if (caTypesToCreate.isEmpty()) {
            return new ArrayList<>();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"type", caTypesToCreate));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnitList));
        if ("PS".equals(module)) {
            conditions.add(new QueryCondition(ConditionType.EQ,"appliesToPs", "T"));
        }
        List<OrderCondition> orders = new ArrayList<>();
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeOrder"));

        List<CaType> CaTypesForCa = queryList(CaType.class, conditions, orders );
        List<CaType> caTypeList = null;
        if (CaTypesForCa != null) {
            caTypeList = new ArrayList<>();
            for (CaType item : CaTypesForCa) {
                CaType caType = setDfltCaTypeExtIfExtIsNull(item);
                caTypeList.add(caType);
            }
        }
        return caTypeList;
    }
    
    public CaType getCaType(List<String> businessUnitList, String type ){
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnitList ));
        conditions.add(new QueryCondition(ConditionType.EQ, "type", type));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "typeRev"));
        List<CaType> caTypes = queryList(CaType.class, conditions, orders);
        if(caTypes != null && !caTypes.isEmpty()) {
            CaType caType = setDfltCaTypeExtIfExtIsNull(caTypes.get(0));
            return  caType;
        } else {
            return null;
        }
    }

    public List<CaType> getCaTypeList(String type, List<String> businessUnitList, boolean ignorePopulatingExtRecordIfNull) {
        return getCaTypeList( type, businessUnitList, ignorePopulatingExtRecordIfNull, null);
    }
    
    public List<CaType> getCaTypeList(String type, List<String> businessUnitList, boolean ignorePopulatingExtRecordIfNull, List<String> viewAllowedCaTypeList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"typeOrder"));
        if(!isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "type", type));
        }
        if(!isNull(viewAllowedCaTypeList) && !viewAllowedCaTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedCaTypeList));
        }
        List<CaType> caTypes = queryList(CaType.class, conditions, orders, session);
        List<CaType> caTypeList = null;
        if (ignorePopulatingExtRecordIfNull) {
            caTypeList = caTypes;
        } else {
            if (caTypes != null) {
                caTypeList = new ArrayList<>();
                for (CaType item : caTypes) {
                    CaType caType = setDfltCaTypeExtIfExtIsNull(item);
                    caTypeList.add(caType);
                }
            }
        }
        return caTypeList;
    }
    
    public List<CaType> getCaTypeListUsingRisk(String type, List<String> businessUnitList, String riskAssesment, boolean ignorePopulatingExtRecordIfNull, List<String> viewAllowedCaTypeList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if(!isNullorEmpty(type)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "type", type));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "useRiskAssessment", riskAssesment));
        if(!isNull(viewAllowedCaTypeList) && !viewAllowedCaTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", viewAllowedCaTypeList));
        }
        List<CaType> caTypes = queryList(CaType.class, conditions, session);
        List<CaType> caTypeList = null;
        if (ignorePopulatingExtRecordIfNull) {
            caTypeList = caTypes;
        } else {
            if (caTypes != null) {
                caTypeList = new ArrayList<>();
                for (CaType item : caTypes) {
                    CaType caType = setDfltCaTypeExtIfExtIsNull(item);
                    caTypeList.add(caType);
                }
            }
        }
        return caTypeList;
    }
    
    public List<CaType> getCaTypeListForBU(String businessUnit, List<String> editAllowedTypes) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(!isNull(editAllowedTypes) && !editAllowedTypes.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "type", businessUnit));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"type"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"typeOrder"));
        List<CaType> caTypeList = queryList(CaType.class, conditions, orders, session);
        List<CaType> response = null;
        if (caTypeList != null) {
            response = new ArrayList<>();
            for (CaType item : caTypeList) {
                CaType caType = setDfltCaTypeExtIfExtIsNull(item);
                response.add(caType);
            }
        }
        return response;
    }
    
    public CaTypeHistDTO getCaTypeHistDTO(String type, Long typeRev, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getCaTypeHistDTO(session, type, typeRev, buList);
    }
    
    public CaTypeHistDTO getCaTypeHistDTO(Session session, String type, Long typeRev, List<String> buList) {
        CaTypeHistDTO response = null;
        CaTypeHist hist = getCaTypeHist(session, type, typeRev, buList);
        if (hist != null) {
            response = new CaTypeHistDTO();
            PropertyHelper.copyProperties(hist, response);
            
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<CaTypeExtHist> criteria = builder.createQuery(CaTypeExtHist.class);
            Root<CaTypeExtHist> root = criteria.from(CaTypeExtHist.class);
            
            final List<Predicate> predicates = new ArrayList<>(1);
            predicates.add(builder.equal(root.get("caTypeHistPk"), response.getCaTypeHistPk()));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            
            List<CaTypeExtHist> recordList = session.createQuery(criteria).getResultList();
            if (!recordList.isEmpty()) {
                CaTypeExtHist ext = recordList.get(0);
                String[] exclude = { "caTypeHistPk", "typeCode", "typeRev", "businessUnit" };
                PropertyHelper.copyProperties(ext, response, exclude);
            } 
        }
        return response;
    }
    
    public CaTypeHist getCaTypeHist(String type, Long typeRev, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        return getCaTypeHist(session, type, typeRev, businessUnitList);
    }
    
    public CaTypeHist getCaTypeHist(Session session, String type, Long typeRev, List<String> businessUnitList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeHist> criteria = builder.createQuery(CaTypeHist.class);
        Root<CaTypeHist> root = criteria.from(CaTypeHist.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(3);
        if(StringUtils.isNotEmpty(type) ) {
            predicates.add(builder.equal(root.get("type"), type));
        }
        if(!isNull(typeRev)) {
            predicates.add(builder.equal(root.get("typeRev"), typeRev));
        }
        if (businessUnitList != null && !businessUnitList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        }
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<CaTypeHist> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            CaTypeHist caTypeHistToReturn = setDfltCaTypeExtHistIfExtIsNull(recordList.get(0));
            return caTypeHistToReturn;
        } else {
            return null;
        }
    }

    public List<CaTypeHist> getCaTypeHistList(String type, List<String> businessUnitList, boolean ignorePopulatingExtRecordIfNull) {
        return getCaTypeHistList( type,  businessUnitList,  ignorePopulatingExtRecordIfNull, null);
    }
    
    public List<CaTypeHist> getCaTypeHistList(String type, List<String> businessUnitList, boolean ignorePopulatingExtRecordIfNull, List<String> viewAllowedCaTypeList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeHist> criteria = builder.createQuery(CaTypeHist.class);
        Root<CaTypeHist> root = criteria.from(CaTypeHist.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if(!isNull(type) && !type.isEmpty()) {
            predicates.add(builder.equal(root.get("type"), type));
        }
        if(!isNull(viewAllowedCaTypeList) && !viewAllowedCaTypeList.isEmpty()) {
            predicates.add(builder.in(root.get("type")).value(viewAllowedCaTypeList));
        }

        if (businessUnitList != null && !businessUnitList.isEmpty()) {
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        }
        /** Build Predicate List Ends */
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("typeRev")));
        List<CaTypeHist> recordList = session.createQuery(criteria).getResultList();
        List<CaTypeHist> caTypeHistListToReturn = null;
        if (ignorePopulatingExtRecordIfNull) {
            caTypeHistListToReturn = !isNull(recordList) ? recordList : new ArrayList<>();
        } else {
            if (recordList != null) {
                caTypeHistListToReturn = new ArrayList<>();
                for (CaTypeHist typeHist : recordList) {
                    CaTypeHist caTypeHist = setDfltCaTypeExtHistIfExtIsNull(typeHist);
                    caTypeHistListToReturn.add(caTypeHist);
                }
            }
        }
        return caTypeHistListToReturn;
    }
    
    public void updateSaveCaTypeRecord(CaType caType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();

        CaTypeExt caExt = caType.getCaTypeExt();
        if(caExt == null){
            caExt = new CaTypeExt();
        }
        caType.setCaTypeExt(caExt);
        caExt.setCaType(caType);
        
        if(isNew) {
            session.save(caType);
        } else {
            session.update(caType);
        }
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(caType.getBusinessUnit());
        CaType caTypeNew = getCaType(businessUnits, caType.getType());
        if(isNull(caTypeNew)) {
            caTypeNew = new CaType();
            caTypeNew.setCaTypePk(caType.getCaTypePk());
        }
        String[] excluded = {"caTypePk"};
        BeanUtils.copyProperties(caType, caTypeNew, excluded);
        CaTypeHist caTypeHist = new CaTypeHist();
        CaTypeExtHist caTypeExtHist = new CaTypeExtHist();
        BeanUtils.copyProperties(caTypeNew, caTypeHist);
        BeanUtils.copyProperties(caTypeNew.getCaTypeExt(), caTypeExtHist);
        caTypeHist.setCaTypeExt(caTypeExtHist);
        caTypeExtHist.setCaTypeHist(caTypeHist);
        session.save(caTypeHist);
    }

    public Boolean deleteCaType(String type, String businessUnit) {
        deleteCaTypeRecord(type, businessUnit, "CA_TYPE", "TYPE");
        deleteCaTypeRecord(type, businessUnit, "CA_TYPE_EXT", "TYPE_CODE");
        return true;
    }
    
    public void deleteCaTypeRecord(String type, String businessUnit, String tableName, String typeFieldName) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE FROM ");
        sb.append(tableName);
        sb.append(" WHERE ").append(typeFieldName).append(" = :type ");
        sb.append(" AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("type", type);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();

    }

    public List<CaTypeApprGroupRelDTO> getCaTypeApprGroupRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeApprGroupRelDTO> criteria = builder.createQuery(CaTypeApprGroupRelDTO.class);
        Root<CaApprovals> caApprovalsRoot = criteria.from(CaApprovals.class);
        Root<GApprGroups> gApprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caApprovalsRoot.get("caType"), caType));
        predicates.add(builder.in(caApprovalsRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caApprovalsRoot.get("groupId"), gApprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(caApprovalsRoot.get("origBusinessUnit"), gApprGroupsRoot.get("businessUnit")));

        criteria.multiselect(caApprovalsRoot, gApprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(caApprovalsRoot.get("asmntOrder")));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeApprGroupRelDTO getCaTypeApprGroupRel(String caType, String groupId, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeApprGroupRelDTO> criteria = builder.createQuery(CaTypeApprGroupRelDTO.class);
        Root<CaApprovals> caApprovalsRoot = criteria.from(CaApprovals.class);
        Root<GApprGroups> gApprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caApprovalsRoot.get("caType"), caType));
        predicates.add(builder.in(caApprovalsRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caApprovalsRoot.get("groupId"), groupId));
        predicates.add(builder.equal(caApprovalsRoot.get("groupId"), gApprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(caApprovalsRoot.get("origBusinessUnit"), gApprGroupsRoot.get("businessUnit")));

        criteria.multiselect(caApprovalsRoot, gApprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(caApprovalsRoot.get("asmntOrder")));
        
        List<CaTypeApprGroupRelDTO> queryList  = session.createQuery(criteria).getResultList();
        CaTypeApprGroupRelDTO response = null;

        if(!queryList.isEmpty()) {
            response = queryList.stream().filter(x -> x.getBusinessUnit().equals(businessUnits.get(0))).findFirst().orElse(null);
            if(isNull(response)) {
                response = queryList.get(0);
            }
        }

        return response;
    }
    
    public boolean verifyCaTypeApprGroupRelRecord(CaApprovals caTypeApprGroupRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caApprovalsPk", caTypeApprGroupRel.getCaApprovalsPk()));
        List<CaApprovals> items = (List<CaApprovals>)queryList(CaApprovals.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeApprGroupRelRecord(CaApprovals caTypeApprGroupRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeApprGroupRel);
        } else {
            session.update(caTypeApprGroupRel);
        }
    }
    
    public Boolean deleteCaTypeApprGroupRelRecord(String caType, String groupId, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_APPROVALS \n");
        sb.append(" WHERE CA_TYPE = :caType \n");
        sb.append(" AND GROUP_ID = :groupId \n");
        sb.append(" AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("groupId", groupId);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeCategoryCdRelDTO> getCaTypeCategoryCdRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCategoryCdRelDTO> criteria = builder.createQuery(CaTypeCategoryCdRelDTO.class);
        Root<CaTypeCategoryCdRel> caTypeCategoryCdRelRoot = criteria.from(CaTypeCategoryCdRel.class);
        Root<GCategory> gCategoryRoot = criteria.from(GCategory.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCategoryCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("caCategory"), gCategoryRoot.get("category")));
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("origBusinessUnit"), gCategoryRoot.get("businessUnit")));
        
        criteria.multiselect(caTypeCategoryCdRelRoot, gCategoryRoot.get("categoryDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeCategoryCdRelDTO getCaTypeCategoryCdRel(String caType, String caCategory, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCategoryCdRelDTO> criteria = builder.createQuery(CaTypeCategoryCdRelDTO.class);
        Root<CaTypeCategoryCdRel> caTypeCategoryCdRelRoot = criteria.from(CaTypeCategoryCdRel.class);
        Root<GCategory> gCategoryRoot = criteria.from(GCategory.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCategoryCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("caCategory"), caCategory));
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("caCategory"), gCategoryRoot.get("category")));
        predicates.add(builder.equal(caTypeCategoryCdRelRoot.get("origBusinessUnit"), gCategoryRoot.get("businessUnit")));
        
        criteria.multiselect(caTypeCategoryCdRelRoot, gCategoryRoot.get("categoryDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeCategoryCdRelRecord(CaTypeCategoryCdRel caTypeCategoryCdRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeCategoryCdRelPk", caTypeCategoryCdRel.getCaTypeCategoryCdRelPk()));
        List<CaTypeCategoryCdRel> items = queryList(CaTypeCategoryCdRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeCategoryCdRelRecord(CaTypeCategoryCdRel caTypeCategoryCdRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeCategoryCdRel);
        } else {
            session.update(caTypeCategoryCdRel);
        }
    }
    
    public Boolean deleteCaTypeCategoryCdRelRecord(String caType, String caCategory, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_CATEGORY_CD_REL \n");
        sb.append(" WHERE CA_TYPE_CATEGORY_CD_REL.CA_TYPE = :caType \n");
        sb.append(" AND CA_TYPE_CATEGORY_CD_REL.CA_CATEGORY = :caCategory \n");
        sb.append(" AND CA_TYPE_CATEGORY_CD_REL.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("caCategory", caCategory);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeCauseCdRelDTO> getCaTypeCauseCdRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCauseCdRelDTO> criteria = builder.createQuery(CaTypeCauseCdRelDTO.class);
        Root<CaTypeCcCdRel> caTypeCcCdRelRoot = criteria.from(CaTypeCcCdRel.class);
        Root<GCauseCodes> gCauseCodesRoot = criteria.from(GCauseCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCcCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("causeCode"), gCauseCodesRoot.get("causeCode")));
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("origBusinessUnit"), gCauseCodesRoot.get("businessUnit")));

        criteria.multiselect(caTypeCcCdRelRoot, gCauseCodesRoot.get("causeLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeCauseCdRelDTO getCaTypeCauseCdRel(String caType, String causeCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCauseCdRelDTO> criteria = builder.createQuery(CaTypeCauseCdRelDTO.class);
        Root<CaTypeCcCdRel> caTypeCcCdRelRoot = criteria.from(CaTypeCcCdRel.class);
        Root<GCauseCodes> gCauseCodesRoot = criteria.from(GCauseCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCcCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("causeCode"), causeCode));
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("causeCode"), gCauseCodesRoot.get("causeCode")));
        predicates.add(builder.equal(caTypeCcCdRelRoot.get("origBusinessUnit"), gCauseCodesRoot.get("businessUnit")));

        criteria.multiselect(caTypeCcCdRelRoot, gCauseCodesRoot.get("causeLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeCauseCdRelRecord(CaTypeCcCdRel caTypeCauseCdRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeCcCdRelPk", caTypeCauseCdRel.getCaTypeCcCdRelPk()));
        List<CaTypeCcCdRel> items = (List<CaTypeCcCdRel>)queryList(CaTypeCcCdRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeCauseCdRelRecord(CaTypeCcCdRel caTypeCauseCdRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeCauseCdRel);
        } else {
            session.update(caTypeCauseCdRel);
        }
    }
    
    public Boolean deleteCaTypeCauseCdRelRecord(String caType, String causeCode, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_CC_CD_REL \n");
        sb.append(" WHERE CA_TYPE_CC_CD_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_CC_CD_REL.CAUSE_CODE = (:causeCode) \n");
        sb.append(" AND CA_TYPE_CC_CD_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("causeCode", causeCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeCorrectCdRelDTO> getCaTypeCorrectCdRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCorrectCdRelDTO> criteria = builder.createQuery(CaTypeCorrectCdRelDTO.class);
        Root<CaTypeCaCdRel> caTypeCaCdRelRoot = criteria.from(CaTypeCaCdRel.class);
        Root<GCaCode> gCaCodeRoot = criteria.from(GCaCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCaCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("correctCode"), gCaCodeRoot.get("correctCode")));
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("origBusinessUnit"), gCaCodeRoot.get("businessUnit")));

        criteria.multiselect(caTypeCaCdRelRoot, gCaCodeRoot.get("correctLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeCorrectCdRelDTO getCaTypeCorrectCdRel(String caType, String correctCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeCorrectCdRelDTO> criteria = builder.createQuery(CaTypeCorrectCdRelDTO.class);
        Root<CaTypeCaCdRel> caTypeCaCdRelRoot = criteria.from(CaTypeCaCdRel.class);
        Root<GCaCode> gCaCodeRoot = criteria.from(GCaCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeCaCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("correctCode"), correctCode));
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("correctCode"), gCaCodeRoot.get("correctCode")));
        predicates.add(builder.equal(caTypeCaCdRelRoot.get("origBusinessUnit"), gCaCodeRoot.get("businessUnit")));

        criteria.multiselect(caTypeCaCdRelRoot, gCaCodeRoot.get("correctLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeCorrectCdRelRecord(CaTypeCaCdRel caTypeCorrectCdRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeCaCdRelPk", caTypeCorrectCdRel.getCaTypeCaCdRelPk()));
        List<CaTypeCaCdRel> items = queryList(CaTypeCaCdRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeCorrectCdRelRecord(CaTypeCaCdRel caTypeCorrectCdRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeCorrectCdRel);
        } else {
            session.update(caTypeCorrectCdRel);
        }
    }
    
    public Boolean deleteCaTypeCorrectCdRelRecord(String caType, String correctCode, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_CA_CD_REL\n");
        sb.append(" WHERE CA_TYPE_CA_CD_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_CA_CD_REL.CORRECT_CODE = (:correctCode) \n");
        sb.append(" AND CA_TYPE_CA_CD_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("correctCode", correctCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeDefectLocRelDTO> getCaTypeDefectLocRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeDefectLocRelDTO> criteria = builder.createQuery(CaTypeDefectLocRelDTO.class);
        Root<CaTypeDefectLocationRel> caTypeDefectLocationRelRoot = criteria.from(CaTypeDefectLocationRel.class);
        Root<GDefectLocation> gDefectLocationRoot = criteria.from(GDefectLocation.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeDefectLocationRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("defectLocation"), gDefectLocationRoot.get("defectLocation")));
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("origBusinessUnit"), gDefectLocationRoot.get("businessUnit")));

        criteria.multiselect(caTypeDefectLocationRelRoot, gDefectLocationRoot.get("defectLocDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeDefectLocRelDTO getCaTypeDefectLocRel(String caType, String defectLocation, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeDefectLocRelDTO> criteria = builder.createQuery(CaTypeDefectLocRelDTO.class);
        Root<CaTypeDefectLocationRel> caTypeDefectLocationRelRoot = criteria.from(CaTypeDefectLocationRel.class);
        Root<GDefectLocation> gDefectLocationRoot = criteria.from(GDefectLocation.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeDefectLocationRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("defectLocation"), defectLocation));
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("defectLocation"), gDefectLocationRoot.get("defectLocation")));
        predicates.add(builder.equal(caTypeDefectLocationRelRoot.get("origBusinessUnit"), gDefectLocationRoot.get("businessUnit")));

        criteria.multiselect(caTypeDefectLocationRelRoot, gDefectLocationRoot.get("defectLocDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeDefectLocRelRecord(CaTypeDefectLocationRel caTypeDefectLocRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeDefectLocRelPk", caTypeDefectLocRel.getCaTypeDefectLocRelPk()));
        List<CaTypeDefectLocationRel> items = queryList(CaTypeDefectLocationRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeDefectLocRelRecord(CaTypeDefectLocationRel caTypeDefectLocRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeDefectLocRel);
        } else {
            session.update(caTypeDefectLocRel);
        }
    }
    
    public Boolean deleteCaTypeDefectLocRelRecord(String caType, String defectLocation, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_DEFECT_LOCATION_REL\n");
        sb.append(" WHERE CA_TYPE_DEFECT_LOCATION_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_DEFECT_LOCATION_REL.DEFECT_LOCATION = (:defectLocation) \n");
        sb.append(" AND CA_TYPE_DEFECT_LOCATION_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("defectLocation", defectLocation);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    public List<CaTypeFactoryCdRelDTO> getCaTypeFactoryCdRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeFactoryCdRelDTO> criteria = builder.createQuery(CaTypeFactoryCdRelDTO.class);
        Root<CaTypeFactoryCodeRel> caTypeFactoryCodeRelRoot = criteria.from(CaTypeFactoryCodeRel.class);
        Root<GFactoryCode> gFactoryCodeRoot = criteria.from(GFactoryCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeFactoryCodeRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("factoryCode"), gFactoryCodeRoot.get("factoryCode")));
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("origBusinessUnit"), gFactoryCodeRoot.get("businessUnit")));

        criteria.multiselect(caTypeFactoryCodeRelRoot, gFactoryCodeRoot.get("factoryDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeFactoryCdRelDTO getCaTypeFactoryCdRel(String caType, String factoryCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeFactoryCdRelDTO> criteria = builder.createQuery(CaTypeFactoryCdRelDTO.class);
        Root<CaTypeFactoryCodeRel> caTypeFactoryCodeRelRoot = criteria.from(CaTypeFactoryCodeRel.class);
        Root<GFactoryCode> gFactoryCodeRoot = criteria.from(GFactoryCode.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeFactoryCodeRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("factoryCode"), factoryCode));
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("factoryCode"), gFactoryCodeRoot.get("factoryCode")));
        predicates.add(builder.equal(caTypeFactoryCodeRelRoot.get("origBusinessUnit"), gFactoryCodeRoot.get("businessUnit")));

        criteria.multiselect(caTypeFactoryCodeRelRoot, gFactoryCodeRoot.get("factoryDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeFactoryCdRelRecord(CaTypeFactoryCodeRel caTypeFactoryCdRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeFactoryCodeRelPk", caTypeFactoryCdRel.getCaTypeFactoryCodeRelPk()));
        List<CaTypeFactoryCodeRel> items = queryList(CaTypeFactoryCodeRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeFactoryCdRelRecord(CaTypeFactoryCodeRel caTypeFactoryCdRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeFactoryCdRel);
        } else {
            session.update(caTypeFactoryCdRel);
        }
    }
    
    public Boolean deleteCaTypeFactoryCdRelRecord(String caType, String factoryCode, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_FACTORY_CODE_REL\n");
        sb.append(" WHERE CA_TYPE_FACTORY_CODE_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_FACTORY_CODE_REL.FACTORY_CODE = (:factoryCode) \n");
        sb.append(" AND CA_TYPE_FACTORY_CODE_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("factoryCode", factoryCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeProcessCdRelDTO> getCaTypeProcessCdRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeProcessCdRelDTO> criteria = builder.createQuery(CaTypeProcessCdRelDTO.class);
        Root<CaTypeProcessCdRel> caTypeProcessCdRelRoot = criteria.from(CaTypeProcessCdRel.class);
        Root<GProcessCodes> gProcessCodesRoot = criteria.from(GProcessCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeProcessCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("processCode"), gProcessCodesRoot.get("processCode")));
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("origBusinessUnit"), gProcessCodesRoot.get("businessUnit")));

        criteria.multiselect(caTypeProcessCdRelRoot, gProcessCodesRoot.get("processDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeProcessCdRelDTO getCaTypeProcessCdRel(String caType, String processCode, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeProcessCdRelDTO> criteria = builder.createQuery(CaTypeProcessCdRelDTO.class);
        Root<CaTypeProcessCdRel> caTypeProcessCdRelRoot = criteria.from(CaTypeProcessCdRel.class);
        Root<GProcessCodes> gProcessCodesRoot = criteria.from(GProcessCodes.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeProcessCdRelRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("processCode"), processCode));
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("processCode"), gProcessCodesRoot.get("processCode")));
        predicates.add(builder.equal(caTypeProcessCdRelRoot.get("origBusinessUnit"), gProcessCodesRoot.get("businessUnit")));

        criteria.multiselect(caTypeProcessCdRelRoot, gProcessCodesRoot.get("processDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeProcessCdRelRecord(CaTypeProcessCdRel caTypeProcessCdRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeProcessCdRelPk", caTypeProcessCdRel.getCaTypeProcessCdRelPk()));
        List<CaTypeProcessCdRel> items = queryList(CaTypeProcessCdRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeProcessCdRelRecord(CaTypeProcessCdRel caTypeProcessCdRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeProcessCdRel);
        } else {
            session.update(caTypeProcessCdRel);
        }
    }
    
    public Boolean deleteCaTypeProcessCdRelRecord(String caType, String processCode, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_PROCESS_CD_REL\n");
        sb.append(" WHERE CA_TYPE_PROCESS_CD_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_PROCESS_CD_REL.PROCESS_CODE = (:processCode) \n");
        sb.append(" AND CA_TYPE_PROCESS_CD_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("processCode", processCode);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeStdLnRelDTO> getCaTypeStdLnRelList(String caType, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CA_TYPE_STD_LN_REL.CA_TYPE, ");
        sql.append(" CA_TYPE_STD_LN_REL.MESSAGENUM, ");
        sql.append(" G_STANDARD_TEXT.STANDARD_TEXT_MTSN, ");
        sql.append(" CA_TYPE_STD_LN_REL.BUSINESS_UNIT, ");
        sql.append(" CA_TYPE_STD_LN_REL.ORIG_BUSINESS_UNIT, ");
        sql.append(" G_STANDARD_TEXT.ATTACHMENT_GRP, ");
        sql.append(" G_STANDARD_TEXT.ATTACHMENT_GRP GRP_TEMPLATE_MOCK, ");
        sql.append(" CA_TYPE_STD_LN_REL.CA_TYPE_STD_LN_REL_PK ");
        sql.append(" FROM CA_TYPE_STD_LN_REL CA_TYPE_STD_LN_REL LEFT JOIN G_STANDARD_TEXT G_STANDARD_TEXT ON CA_TYPE_STD_LN_REL.MESSAGENUM = G_STANDARD_TEXT.SHORT_DESC ");
        sql.append(" AND G_STANDARD_TEXT.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" WHERE CA_TYPE_STD_LN_REL.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND CA_TYPE_STD_LN_REL.CA_TYPE = (:caType) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("caType", caType);

        List<Object[]> queryResponse = query.list();
        List<CaTypeStdLnRelDTO> response = new ArrayList<>();
        if(queryResponse != null && !queryResponse.isEmpty()) {
            for(Object[] entry : queryResponse) {
                CaTypeStdLnRelDTO dto = new CaTypeStdLnRelDTO();
                dto.setCaType((String)entry[0]);
                dto.setMessagenum((String)entry[1]);
                dto.setStandMessMtsn(entry[2] == null ? 0 : Long.parseLong(((Number)entry[2]).toString()));
                dto.setBusinessUnit((String)entry[3]);
                dto.setOrigBusinessUnit((String)entry[4]);
                dto.setAttachmentGrp(entry[5] == null ? 0 : Long.parseLong(((Number)entry[5]).toString()));
                dto.setAttachmentGrpTemplate(entry[6] == null ? 0 : Long.parseLong(((Number)entry[6]).toString()));
                dto.setCaTypeStdLnRelPk(Long.parseLong(((Number)entry[7]).toString()));
                response.add(dto);
            }
        }
        return response;
    }
    
    public CaTypeStdLnRelDTO getCaTypeStdLnRel(String caType, String messagenum, List<String> businessUnits){
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT CA_TYPE_STD_LN_REL.CA_TYPE, ");
        sql.append(" CA_TYPE_STD_LN_REL.MESSAGENUM, ");
        sql.append(" G_STANDARD_TEXT.STANDARD_TEXT_MTSN, ");
        sql.append(" CA_TYPE_STD_LN_REL.BUSINESS_UNIT, ");
        sql.append(" CA_TYPE_STD_LN_REL.ORIG_BUSINESS_UNIT, ");
        sql.append(" G_STANDARD_TEXT.ATTACHMENT_GRP, ");
        sql.append(" G_STANDARD_TEXT.ATTACHMENT_GRP GRP_TEMPLATE_MOCK, ");
        sql.append(" CA_TYPE_STD_LN_REL.CA_TYPE_STD_LN_REL_PK ");
        sql.append(" FROM CA_TYPE_STD_LN_REL CA_TYPE_STD_LN_REL LEFT JOIN G_STANDARD_TEXT G_STANDARD_TEXT ON CA_TYPE_STD_LN_REL.MESSAGENUM = G_STANDARD_TEXT.SHORT_DESC ");
        sql.append(" AND G_STANDARD_TEXT.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" WHERE CA_TYPE_STD_LN_REL.BUSINESS_UNIT IN (:businessUnits) ");
        sql.append(" AND CA_TYPE_STD_LN_REL.CA_TYPE = (:caType) ");
        sql.append(" AND CA_TYPE_STD_LN_REL.MESSAGENUM = (:messagenum) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameterList("businessUnits", businessUnits);
        query.setParameter("caType", caType);
        query.setParameter("messagenum", messagenum);

        Object[] queryResponse = (Object[])query.uniqueResult();
        if (queryResponse != null) {
            CaTypeStdLnRelDTO dto = new CaTypeStdLnRelDTO();
            dto.setCaType((String) queryResponse[0]);
            dto.setMessagenum((String) queryResponse[1]);
            dto.setStandMessMtsn(queryResponse[2] == null ? 0 : Long.parseLong(((Number) queryResponse[2]).toString()));
            dto.setBusinessUnit((String) queryResponse[3]);
            dto.setOrigBusinessUnit((String) queryResponse[4]);
            dto.setAttachmentGrp(queryResponse[5] == null ? 0 : Long.parseLong(((Number) queryResponse[5]).toString()));
            dto.setAttachmentGrpTemplate(queryResponse[6] == null ? 0 : Long.parseLong(((Number) queryResponse[6]).toString()));
            dto.setCaTypeStdLnRelPk(Long.parseLong(((Number) queryResponse[7]).toString()));
            return dto;
        }
        return null;
    }
    
    public boolean verifyCaTypeStdLnRelRecord(CaTypeStdLnRel caTypeStdLnRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeStdLnRelPk", caTypeStdLnRel.getCaTypeStdLnRelPk()));
        List<CaTypeStdLnRel> items = queryList(CaTypeStdLnRel.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeStdLnRelRecord(CaTypeStdLnRel caTypeStdLnRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeStdLnRel);
        } else {
            session.update(caTypeStdLnRel);
        }
    }
    
    public Boolean deleteCaTypeStdLnRelRecord(String caType, String messagenum, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_STD_LN_REL \n");
        sb.append(" WHERE CA_TYPE_STD_LN_REL.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_STD_LN_REL.MESSAGENUM = (:messagenum) \n");
        sb.append(" AND CA_TYPE_STD_LN_REL.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("messagenum", messagenum);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
    
    public List<CaTypeTaskPlanTempRelDTO> getCaTypeTaskPlanTempRelList(String caType, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeTaskPlanTempRelDTO> criteria = builder.createQuery(CaTypeTaskPlanTempRelDTO.class);
        Root<CaTypeTaskPlanTemplate> caTypeTaskPlanTemplateRoot = criteria.from(CaTypeTaskPlanTemplate.class);
        Root<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperRoot = criteria.from(CaTaskPlanTemplateUpper.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeTaskPlanTemplateRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("templateName"), caTaskPlanTemplateUpperRoot.get("templateName")));
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("origBusinessUnit"), caTaskPlanTemplateUpperRoot.get("businessUnit")));

        criteria.multiselect(caTypeTaskPlanTemplateRoot, caTaskPlanTemplateUpperRoot.get("templateDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }
    
    public CaTypeTaskPlanTempRelDTO getCaTypeTaskPlanTempRel(String caType, String templateName, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeTaskPlanTempRelDTO> criteria = builder.createQuery(CaTypeTaskPlanTempRelDTO.class);
        Root<CaTypeTaskPlanTemplate> caTypeTaskPlanTemplateRoot = criteria.from(CaTypeTaskPlanTemplate.class);
        Root<CaTaskPlanTemplateUpper> caTaskPlanTemplateUpperRoot = criteria.from(CaTaskPlanTemplateUpper.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("caType"), caType));
        predicates.add(builder.in(caTypeTaskPlanTemplateRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("templateName"), templateName));
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("templateName"), caTaskPlanTemplateUpperRoot.get("templateName")));
        predicates.add(builder.equal(caTypeTaskPlanTemplateRoot.get("origBusinessUnit"), caTaskPlanTemplateUpperRoot.get("businessUnit")));

        criteria.multiselect(caTypeTaskPlanTemplateRoot, caTaskPlanTemplateUpperRoot.get("templateDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).uniqueResult();
    }
    
    public boolean verifyCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTemplate caTypeTaskPlanTempRel) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "caTypeTaskPlanTemplatePk", caTypeTaskPlanTempRel.getCaTypeTaskPlanTemplatePk()));
        List<CaTypeTaskPlanTemplate> items = queryList(CaTypeTaskPlanTemplate.class, conditions, session);
        return !items.isEmpty();
    }
    
    public void updateSaveCaTypeTaskPlanTempRelRecord(CaTypeTaskPlanTemplate caTypeTaskPlanTempRel, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caTypeTaskPlanTempRel);
        } else {
            session.update(caTypeTaskPlanTempRel);
        }
    }
    
    public Boolean deleteCaTypeTaskPlanTempRelRecord(String caType, String templateName, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append(" FROM CA_TYPE_TASK_PLAN_TEMPLATE \n");
        sb.append(" WHERE CA_TYPE_TASK_PLAN_TEMPLATE.CA_TYPE = (:caType) \n");
        sb.append(" AND CA_TYPE_TASK_PLAN_TEMPLATE.TEMPLATE_NAME = (:templateName) \n");
        sb.append(" AND CA_TYPE_TASK_PLAN_TEMPLATE.BUSINESS_UNIT = (:businessUnit) \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("caType", caType);
        query.setParameter("templateName", templateName);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    public Map<String, CaType> getCaTypeMap(List<String> typeList, List<String> businessUnitList) {

        List<CaType> caTypeList = new ArrayList<>();
        if (!typeList.isEmpty()) {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<CaType> criteria = builder.createQuery(CaType.class);
            Root<CaType> root = criteria.from(CaType.class);
            List<Predicate> predicates = new ArrayList<>(2);

            predicates.add(builder.in(root.get("type")).value(typeList));
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            caTypeList = session.createQuery(criteria).getResultList();
        }

        HashMap<String, CaType> caTypeMap = new HashMap<>();

        for(CaType caType: caTypeList) {
            CaType res = setDfltCaTypeExtIfExtIsNull(caType);
            caTypeMap.put(caType.getType(), res);
        }

        return caTypeMap;
    } 
        
    public Long getDistinctReportRelation(List<String> caTypes, List<String> businessUnitList) {       
        StringBuilder sb = new StringBuilder(2048);
        sb.append("SELECT COUNT(DISTINCT CA_TYPE) as count FROM CA_TYPE_RPT_TYPE_REL WHERE CA_TYPE IN (:caTypes) AND BUSINESS_UNIT IN (:businessUnitList)");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("caTypes", caTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        return ((Number) query.uniqueResult()).longValue();
    }
    
    public List<CaTypeRptTypeRel> getCaReportTypeList(List<String> businessUnitList, List<String> caTypes ){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (caTypes != null && !caTypes.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "caType", caTypes));
        }
        List<CaTypeRptTypeRel> caTypeRptTypeRel =  queryList(CaTypeRptTypeRel.class, conditions, session);
        if (caTypeRptTypeRel == null) {
            caTypeRptTypeRel = new ArrayList<>();
        }
        return caTypeRptTypeRel;
    }
    
    public List<CaTypeRptTypeRel> getCaReportTypeList(List<String> businessUnitList, String caType, String caRptType){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caRptType", caRptType));
        List<CaTypeRptTypeRel> caTypeRptTypeRel =  queryList(CaTypeRptTypeRel.class, conditions, session);
        if(caTypeRptTypeRel == null){
            caTypeRptTypeRel = new ArrayList<>();
        }
        return caTypeRptTypeRel;
    }
    
     public CaTypeRptTypeRel getCaReportType(List<String> businessUnitList, String caType, String caRptType){
        Session session = sessionFactory.getCurrentSession();
         List<QueryCondition> conditions = new ArrayList<>();
         conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
         conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));
         conditions.add(new QueryCondition(ConditionType.EQ, "caRptType", caRptType));
         CaTypeRptTypeRel caTypeRptTypeRel = querySingle(session, CaTypeRptTypeRel.class, conditions);
        return caTypeRptTypeRel;
    }
    
    public List<CaProcessReport> getCaProcessReport(List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(CaProcessReport.class, conditions);
    }

    public CaType getCaTypeByBusinessUnit(Session session, String aTypeCode, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "type", aTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        CaType caType = querySingle(session, CaType.class, conditions);
        CaType caTypeToReturn = setDfltCaTypeExtIfExtIsNull(caType);
        return caTypeToReturn;
    }

    public List<CaType> getCaTypeListByTypes(List<String> caTypes, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "type", caTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<CaType> caTypeList = queryList(CaType.class, conditions);
        List<CaType> response = null;
        if (caTypeList != null) {
            response = new ArrayList<>();
            for (CaType item : caTypeList) {
                CaType caType = setDfltCaTypeExtIfExtIsNull(item);
                response.add(caType);
            }
        }
        return response;
    }

    public <T> List<T> getCaTypeRelDataByCaTypes(List<String> caTypes, List<String> businessUnitList, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "caType", caTypes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }

    public Map<String, RecordIdentityInfo> getCaTypeIdentityInfo(List<String> caTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT TYPE_REV, TYPE, BUSINESS_UNIT, CA_TYPE_PK FROM CA_TYPE WHERE TYPE IN :caTypes AND BUSINESS_UNIT IN :businessUnitList");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("caTypes", caTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addScalar("TYPE_REV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("CA_TYPE_PK", StandardBasicTypes.LONG);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setPk(element[3] == null ? 0L: (Long)element[3]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public Map<String, RecordIdentityInfo> getCaTypeHistIdentityInfo(List<String> caTypes, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, TYPE, BUSINESS_UNIT FROM CA_TYPE_HIST WHERE TYPE IN :caTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY TYPE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("TYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("caTypes", caTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for (Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteCaTypeRelations(List<String> businessUnitList, String fieldValue, String fieldName, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, fieldName, fieldValue));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if (relations != null && !relations.isEmpty()) {
                for (T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if (tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }

    public CaTypeHist setDfltCaTypeExtHistIfExtIsNull(CaTypeHist caTypeHist) {
        if (caTypeHist == null) {
            return null;
        }
        CaTypeHist caTypeHistResponse = new CaTypeHist();
        BeanUtils.copyProperties(caTypeHist, caTypeHistResponse);
        if (caTypeHistResponse.getCaTypeExt() == null) {
            CaTypeExtHist extHist = new CaTypeExtHist(caTypeHistResponse);
            caTypeHistResponse.setCaTypeExt(extHist);
        }
        return caTypeHistResponse;
    }

    public CaType setDfltCaTypeExtIfExtIsNull(CaType caType) {
        if (caType == null) {
            return null;
        }
        CaType caTypeResponse = new CaType();
        BeanUtils.copyProperties(caType, caTypeResponse);
        if (caTypeResponse.getCaTypeExt() == null) {
            CaTypeExt typeExt = new CaTypeExt(caTypeResponse);
            caTypeResponse.setCaTypeExt(typeExt);
        }
        return caTypeResponse;
    }
}
