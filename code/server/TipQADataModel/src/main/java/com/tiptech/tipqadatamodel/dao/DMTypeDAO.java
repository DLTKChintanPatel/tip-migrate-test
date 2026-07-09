// LINT_TAG CD3A08348BB12F9EAB7E976007D729FEB81D32B90A25F5095E02BE49A7FF3A6F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmDocumentHist;
import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.domain.DmTypeExtHist;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.DmTypeToAprovals;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.dto.DmTypeToCategoryRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.GEscalationDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.lang.annotation.Native;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static java.util.Objects.isNull;

/**
 *
 * @author Anand
 */
@Repository( value = "DMTypeDAO" )
@Transactional
public class DMTypeDAO extends BaseDAO{

    
    final static Logger logger = LogManager.getLogger(DMTypeDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    public DmType getDmType ( List<String> businessUnitList, String type ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", type));

        return querySingle(DmType.class, conditions);
    }
    
    public DmType getDmType (Session session, long dmTypePk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmType> criteria = builder.createQuery(DmType.class);
        Root<DmType> root = criteria.from(DmType.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("dmTypePk"), dmTypePk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        
        List<DmType> response = session.createQuery(criteria).getResultList();
        if(response.isEmpty()) {
            return null;
        }
        return response.get(0);
    }

    public List<DmType> getDmTypeList ( String businessUnit, List<String> allowedTypes, List<String> viewAllowedDmTypeList ) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        if(allowedTypes != null && !allowedTypes.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", allowedTypes));
        }
        if(!isNull(viewAllowedDmTypeList) && !viewAllowedDmTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", viewAllowedDmTypeList));
        }
        return queryList(DmType.class, conditions);
    }

    public List<DmTypeToAprovals> getDmTypeAprovals ( String businessUnit, String typeCode ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", typeCode));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        List<DmTypeToAprovals> resList = queryList(DmTypeToAprovals.class, conditions, orders);
        if ( resList == null ) {
            resList = new ArrayList<>();
        }
        return resList;
    }

    public List<DmTypeToAprovals> getDmTypeApprovalList(List<String> businessUnitList, List<String> typeCodes ) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", typeCodes));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        List<DmTypeToAprovals> response = queryList(DmTypeToAprovals.class, conditions);
        return response;
    }
    
    public DmType saveOrUpdateDmType(DmType dmType) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (dmType.getDmTypeExt() != null) {
                if (dmType.getDmTypeExt().getReqApprRejectReason() == null) dmType.getDmTypeExt().setReqApprRejectReason("N");
                if (dmType.getDmTypeExt().getReqApprRejectComment() == null) dmType.getDmTypeExt().setReqApprRejectComment("N");
            }
            if (dmType.getIncludeInDela() == null) dmType.setIncludeInDela("N");
            session.saveOrUpdate(dmType);
            DmTypeHist dmTypeHist=new DmTypeHist();
            DmTypeExtHist dmTypeExtHist = new DmTypeExtHist();
            org.apache.commons.beanutils.BeanUtils.copyProperties(dmTypeHist, dmType);
            org.apache.commons.beanutils.BeanUtils.copyProperties(dmTypeExtHist, dmType.getDmTypeExt());
            dmTypeHist.setDmTypeExtHist(dmTypeExtHist);
            dmTypeExtHist.setDmTypeHist(dmTypeHist);
            session.save(dmTypeHist);
            session.save(dmTypeExtHist);
            tx.commit();
        } catch (Throwable e) { 
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return dmType;
    }

    
    public List<DmDocument> getDmVoidDocumentList(List<String> businessUnit, GEscalationDocumentQueryRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (req.getDmsn() > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", req.getDmsn()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocTitle())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "docTitle", req.getDocTitle()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmReferenceDoc())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmReferenceDoc", req.getDmReferenceDoc()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmCategory())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", req.getDmCategory()));
        }
        if (!StringHelper.isNullorEmpty(req.getDeptNumber())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "deptNumber", req.getDeptNumber()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocAuthor())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "docAuthor", req.getDocAuthor()));
        }
        if (!StringHelper.isNullorEmpty(req.getOwner())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "owner", req.getOwner()));
        }
        if (!StringHelper.isNullorEmpty(req.getWhoResp())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "whoResp", req.getWhoResp()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocumentIdentifier())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "documentIdentifier", req.getDocumentIdentifier()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        if (req.getDmStatusList().size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "dmStatus", req.getDmStatusList()));
        }
        if (req.getDmTypeList().size() > 0) {  // this should be multiple
            conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", req.getDmTypeList()));
        }

        if (req.getNextEscDate() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "nextEscDate", req.getNextEscDate()));
        }
        return queryList(DmDocument.class, conditions);
    }

    public List<DmDocument> getDmNumberVoidDocumentList(List<String> businessUnit, GEscalationDocumentQueryRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (req.getDmsn() > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", req.getDmsn()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocTitle())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "docTitle", req.getDocTitle()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmReferenceDoc())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmReferenceDoc", req.getDmReferenceDoc()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmTypeCode())) {  // this should be multiple
            conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", req.getDmTypeCode()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmCategory())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", req.getDmCategory()));
        }

        if (!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "factoryCode", req.getFactoryCode()));
        }
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));

        return queryList(DmDocument.class, conditions);
    }

    public List<DmType> getDmTypeDocumentList(List<String> businessUnit, String dmTypeCode, String typeDesc) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        if (!StringHelper.isNullorEmpty(dmTypeCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        }

        if (!StringHelper.isNullorEmpty(typeDesc)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "typeDesc", typeDesc));
        }
        return queryList(DmType.class, conditions);
    }

    public boolean updateVoidDocument(DmDocument dmDocument) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            DmDocumentHist docHist = new DmDocumentHist();
            org.apache.commons.beanutils.BeanUtils.copyProperties(docHist, dmDocument);
            session.update(dmDocument);
            session.save(docHist);
            tx.commit();
        } catch (Throwable e) {
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public DmDocument getDmDocument(List<String> businessUnitList, GEscalationDocumentQueryRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (req.getDmsn() > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", req.getDmsn()));
        }
        if (req.getDmDocumentPk() > 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmDocumentPk", req.getDmDocumentPk()));
        }
        return querySingle(DmDocument.class, conditions);
    }
    
    public boolean saveOrUpdateDmTypeToApprovals(DmTypeToAprovals dmTypeToAprovals) throws Throwable {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmTypeToAprovals);
            tx.commit();
        } catch (Throwable e) { 
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }
     
     public DmTypeToAprovals getDmTypeToAprovals(String dmTypeCode, String approvalGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", dmTypeCode));
        if(!StringHelper.isNullorEmpty(businessUnit)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        }
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        }
        return querySingle(DmTypeToAprovals.class, conditions);
    }
     
     public Boolean deleteDmTypeToApprovals(String approvalGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_TYPE_TO_APROVALS \n"
                + "WHERE APPROVAL_GROUP = :APPROVAL_GROUP AND BUSINESS_UNIT = :BUSINESS_UNIT");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("APPROVAL_GROUP", approvalGroup);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }
     
     public DmTypeHist getDmTypeHist ( List<String> businessUnitList, String type ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", type));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dmTypeHistPk"));
        List<DmTypeHist> dmTypeHistList = queryList(DmTypeHist.class, conditions, orders);
       // DmTypeHist dmTypesHist = (DmTypeHist) ca.uniqueResult();
       if (dmTypeHistList.size()==0) {
            return null;
        }
        return dmTypeHistList.get(0);
    }
     
      public boolean saveOrUpdateDmTypeToCatRel(DmTypeToCatRel dmTypeToCatRel) throws Throwable {
        Transaction tx = null;
          Session session = sessionFactory.openSession();
          try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(dmTypeToCatRel);
            tx.commit();
        } catch (Throwable e) { 
            if (tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }
     
     public DmTypeToCatRel getDmTypeToCatRel(String dmTypeCode,String dmCategory, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        if (!StringHelper.isNullorEmpty(dmCategory)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", dmCategory));
        }
        if (!StringHelper.isNullorEmpty(businessUnit)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        }
        return querySingle(DmTypeToCatRel.class, conditions);
    }
     
     public Boolean deleteDmTypeToCatRel(String dmCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_TYPE_TO_CAT_REL \n"
                + "WHERE DM_CATEGORY = :DM_CATEGORY AND BUSINESS_UNIT = :businessUnit");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("DM_CATEGORY", dmCategory);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
     
     public List<DmTypeToCategoryRelRequestDTO> getDmTypeToCatRelList(String businessUnit, String dmTypeCode) {
         Session session = sessionFactory.getCurrentSession();
         CriteriaBuilder builder = session.getCriteriaBuilder();
         CriteriaQuery<DmTypeToCategoryRelRequestDTO> criteria = builder.createQuery(DmTypeToCategoryRelRequestDTO.class);
         Root<DmTypeToCatRel> dmTypeToCatRelRoot = criteria.from(DmTypeToCatRel.class);
         Root<DmCategory> dmCategoryRoot = criteria.from(DmCategory.class);

         List<Predicate> predicates = new ArrayList<>();
         predicates.add(builder.equal(dmTypeToCatRelRoot.get("dmTypeCode"), dmTypeCode));
         predicates.add(builder.equal(dmTypeToCatRelRoot.get("businessUnit"), businessUnit));
         predicates.add(builder.equal(dmTypeToCatRelRoot.get("dmCategory"), dmCategoryRoot.get("dmCategory")));
         predicates.add(builder.equal(dmTypeToCatRelRoot.get("origBusinessUnit"), dmCategoryRoot.get("businessUnit")));

         criteria.multiselect(dmTypeToCatRelRoot, dmCategoryRoot.get("dmCategoryDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

         return session.createQuery(criteria).getResultList();
    }
     
     public List<DmTypeHist> getDmTypeHistoryList ( String businessUnit, String typeCode ) {
         List<QueryCondition> conditions = new ArrayList<>();
         List<OrderCondition> orders = new ArrayList<>();

         conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
         conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", typeCode));
         orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dmTypeHistPk"));

         List<DmTypeHist> resList = queryList(DmTypeHist.class, conditions, orders);
         if ( resList == null ) {
             resList = new ArrayList<>();
         }
         return resList;
    }

    public List<DmTypeExtHist> getDmTypeExtHistoryList ( String businessUnit, Long dmTypePk ) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypePk", dmTypePk));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "dmTypeHistPk"));

        List<DmTypeExtHist> resList = queryList(DmTypeExtHist.class, conditions, orders);
        if ( resList == null ) {
            resList = new ArrayList<>();
        }
        return resList;
    }
     
    public DmTypeHist getLatestDmTypeHist(String dmTypeCode, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getDmTypeHistByMaxRevision(session, dmTypeCode, businessUnit);
    }
    
    public DmTypeHist getDmTypeHistByMaxRevision(Session session, String dmTypeCode, String businessUnit) {
        long maxRevision = getMaxRevisionOfDmTypeHist(session, dmTypeCode, businessUnit);
        
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmTypeCode", dmTypeCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "revision", maxRevision));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        DmTypeHist response = querySingle(session, DmTypeHist.class, conditions);
        return response;
    }
    
    public long getMaxRevisionOfDmTypeHist(Session session, String dmTypeCode, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(REVISION) AS MAXREV FROM DM_TYPE_HIST WHERE DM_TYPE_CODE = :dmTypeCode AND BUSINESS_UNIT = :businessUnit ");
 
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.setParameter("dmTypeCode", dmTypeCode);
        query.setParameter("businessUnit", businessUnit);
        Long res = (Long)query.uniqueResult();
        long max = res == null ? 0 : res;
        return max;
    }

    public List<DmType> getDMTypesToCreate(List<String> businessUnit, List<String> dmTypesToCreate) {
        return getDMTypes(businessUnit, dmTypesToCreate, false);
    }

    public List<DmType> getDMTypes(List<String> businessUnit, List<String> dmTypes, boolean forceFilter) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        if (dmTypes.size() > 0 || forceFilter) {
            conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", dmTypes));
        }
        List<DmType> dmTypeList = queryList(DmType.class, conditions);
        return dmTypeList;
    }

    public Map<String, RecordIdentityInfo> getDmTypeHistIdentityInfo(List<String> businessUnit, List<String> dmTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(REVISION) AS MAXREV, DM_TYPE_CODE, BUSINESS_UNIT FROM DM_TYPE_HIST WHERE DM_TYPE_CODE IN :dmTypeCode AND BUSINESS_UNIT IN :businessUnit GROUP BY DM_TYPE_CODE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("DM_TYPE_CODE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("dmTypeCode", dmTypes);
        query.setParameterList("businessUnit", businessUnit);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for(Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }
    public Map<String, RecordIdentityInfo> getDmTypeIdentityInfo(List<String> businessUnit, List<String> dmTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT DM_TYPE.REVISION, DM_TYPE.DM_TYPE_CODE, DM_TYPE.BUSINESS_UNIT, DM_TYPE.DM_TYPE_PK, DM_TYPE_EXT.DM_TYPE_PK EXT_PK FROM DM_TYPE")
                .append(" LEFT JOIN DM_TYPE_EXT ON DM_TYPE_EXT.DM_TYPE_PK = DM_TYPE.DM_TYPE_PK")
        .append(" WHERE DM_TYPE.DM_TYPE_CODE IN :dmTypeCode AND DM_TYPE.BUSINESS_UNIT IN :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("dmTypeCode", dmTypes);
        query.setParameterList("businessUnit", businessUnit);
        query.addScalar("REVISION", StandardBasicTypes.LONG);
        query.addScalar("DM_TYPE_CODE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("DM_TYPE_PK", StandardBasicTypes.LONG);
        query.addScalar("EXT_PK", StandardBasicTypes.LONG);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for(Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setPk(element[3] == null ? 0L: (Long)element[3]);
            identityInfo.setExtPk(element[4] == null ? 0L: (Long)element[4]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }

    public <T> void deleteDmTypeRelations(List<String> businessUnitList, String fieldValue, String fieldName, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, fieldName, fieldValue));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
            List<T> relations = queryList(className, conditions, session);
            if(relations != null && !relations.isEmpty()) {
                for(T record: relations) {
                    session.delete(record);
                }
            }
            tx.commit();
        } catch (Exception ex) {
            if(tx != null) {
                tx.rollback();
            }
            ex.printStackTrace();
        } finally {
            session.close();
        }
    }

    public List<DmType> getDmTypeListForDMViewerQuery(List<String> businessUnitList, boolean userNotLoggedIn, List<String> viewAllowedDmTypeList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (userNotLoggedIn) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToDmViewer", "T"));
        }
        if(!isNull(viewAllowedDmTypeList) && !viewAllowedDmTypeList.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", viewAllowedDmTypeList));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(DmType.class, conditions);
    }

    public List<DmType> getDmTypeList(List<String> businessUnitList, List<String> allowedDmTypes) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", allowedDmTypes));
        return queryList(DmType.class, conditions);
    }
}
