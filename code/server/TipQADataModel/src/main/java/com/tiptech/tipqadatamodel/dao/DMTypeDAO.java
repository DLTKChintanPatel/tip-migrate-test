// LINT_TAG 2FAE4D3B7AB4DF5B0D2158A8A76E729355D124CEBE12DC80C4F9FED3535F55FF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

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
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmType.class );
        ca.add( Restrictions.in( "businessUnit", businessUnitList ) );
        ca.add( Restrictions.eq( "dmTypeCode", type ) );
        DmType dmTypes = (DmType) ca.uniqueResult();
        return dmTypes;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmType.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        if(allowedTypes != null && !allowedTypes.isEmpty()) {
            ca.add( Restrictions.in( "dmTypeCode", allowedTypes ) );
        }
        if(!isNull(viewAllowedDmTypeList) && !viewAllowedDmTypeList.isEmpty()) {
            ca.add(Restrictions.in("dmTypeCode", viewAllowedDmTypeList));
        }
        List<DmType> dmTypeList = (List<DmType>) ca.list();
        return dmTypeList;
    }

    public List<DmTypeToAprovals> getDmTypeAprovals ( String businessUnit, String typeCode ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmTypeToAprovals.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        ca.add( Restrictions.eq( "dmTypeCode", typeCode ) );
        ca.addOrder( Order.asc( "asmntOrder" ) );
        List<DmTypeToAprovals> resList = (List<DmTypeToAprovals>) ca.list();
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
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmDocument.class);
        if (req.getDmsn() > 0) {
            cr.add(Restrictions.eq("dmsn", req.getDmsn()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocTitle())) {
            cr.add(Restrictions.eq("docTitle", req.getDocTitle()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmReferenceDoc())) {
            cr.add(Restrictions.eq("dmReferenceDoc", req.getDmReferenceDoc()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmCategory())) {
            cr.add(Restrictions.eq("dmCategory", req.getDmCategory()));
        }
        if (!StringHelper.isNullorEmpty(req.getDeptNumber())) {
            cr.add(Restrictions.eq("deptNumber", req.getDeptNumber()));
        }
        if (!StringHelper.isNullorEmpty(req.getDeptNumber())) {
            cr.add(Restrictions.eq("docAuthor", req.getDocAuthor()));
        }
        if (!StringHelper.isNullorEmpty(req.getOwner())) {
            cr.add(Restrictions.eq("owner", req.getOwner()));
        }
        if (!StringHelper.isNullorEmpty(req.getWhoResp())) {
            cr.add(Restrictions.eq("whoResp", req.getWhoResp()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocumentIdentifier())) {
            cr.add(Restrictions.eq("documentIdentifier", req.getDocumentIdentifier()));
        }
        cr.add(Restrictions.in("businessUnit", businessUnit));
        if (req.getDmStatusList().size() > 0) {
            cr.add(Restrictions.in("dmStatus", req.getDmStatusList()));
        }
        if (req.getDmTypeList().size() > 0) {  // this should be multiple
            cr.add(Restrictions.in("dmTypeCode", req.getDmTypeList()));
        }

        if (req.getNextEscDate() != null) {
            cr.add(Restrictions.eq("nextEscDate", req.getNextEscDate()));
        }
        List<DmDocument> dmVoidDocumentList = cr.list();
        return dmVoidDocumentList;
    }

    public List<DmDocument> getDmNumberVoidDocumentList(List<String> businessUnit, GEscalationDocumentQueryRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmDocument.class);
        if (req.getDmsn() > 0) {
            cr.add(Restrictions.eq("dmsn", req.getDmsn()));
        }
        if (!StringHelper.isNullorEmpty(req.getDocTitle())) {
            cr.add(Restrictions.eq("docTitle", req.getDocTitle()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmReferenceDoc())) {
            cr.add(Restrictions.eq("dmReferenceDoc", req.getDmReferenceDoc()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmTypeCode())) {  // this should be multiple
            cr.add(Restrictions.eq("dmTypeCode", req.getDmTypeCode()));
        }
        if (!StringHelper.isNullorEmpty(req.getDmCategory())) {
            cr.add(Restrictions.eq("dmCategory", req.getDmCategory()));
        }

        if (!StringHelper.isNullorEmpty(req.getFactoryCode())) {
            cr.add(Restrictions.eq("factoryCode", req.getFactoryCode()));
        }
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            cr.add(Restrictions.eq("location", req.getLocation()));
        }
        cr.add(Restrictions.in("businessUnit", businessUnit));

        List<DmDocument> dmVoidDocumentList = cr.list();
        return dmVoidDocumentList;
    }

    public List<DmType> getDmTypeDocumentList(List<String> businessUnit, String dmTypeCode, String typeDesc) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmType.class);
        cr.add(Restrictions.in("businessUnit", businessUnit));
        if (!StringHelper.isNullorEmpty(dmTypeCode)) {
            cr.add(Restrictions.eq("dmTypeCode", dmTypeCode));
        }

        if (!StringHelper.isNullorEmpty(typeDesc)) {
            cr.add(Restrictions.eq("typeDesc", typeDesc));
        }
        List<DmType> dmTypeList = (List<DmType>) cr.list();
        return dmTypeList;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmDocument.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if (req.getDmsn() > 0) {
            ca.add(Restrictions.eq("dmsn", req.getDmsn()));
        }
        if (req.getDmDocumentPk() > 0) {
           ca.add(Restrictions.eq("dmDocumentPk", req.getDmDocumentPk()));
        }
        DmDocument dmDocument = (DmDocument) ca.uniqueResult();
        return dmDocument;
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmTypeToAprovals.class);
        ca.add(Restrictions.in("dmTypeCode", dmTypeCode));
        if(!StringHelper.isNullorEmpty(businessUnit)) {
            ca.add(Restrictions.eq("businessUnit", businessUnit));
        }
        if (!StringHelper.isNullorEmpty(approvalGroup)) {
           ca.add(Restrictions.eq("approvalGroup", approvalGroup));
        }
        DmTypeToAprovals dmDocument = (DmTypeToAprovals) ca.uniqueResult();
        return dmDocument;
    }
     
     public Boolean deleteDmTypeToApprovals(String approvalGroup, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_TYPE_TO_APROVALS \n"
                + "WHERE APPROVAL_GROUP = :APPROVAL_GROUP AND BUSINESS_UNIT = :BUSINESS_UNIT");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("APPROVAL_GROUP", approvalGroup);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.executeUpdate();
        return true;
    }
     
     public DmTypeHist getDmTypeHist ( List<String> businessUnitList, String type ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmTypeHist.class );
        ca.add( Restrictions.in( "businessUnit", businessUnitList ) );
        ca.add( Restrictions.eq( "dmTypeCode", type ) );
        ca.addOrder(Order.desc("dmTypeHistPk"));
        //ca.setMaxResults(1);
        List<DmTypeHist> dmTypeHistList = (List<DmTypeHist>) ca.list();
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
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmTypeToCatRel.class);
        ca.add(Restrictions.in("dmTypeCode", dmTypeCode));
        if (!StringHelper.isNullorEmpty(dmCategory)) {
           ca.add(Restrictions.eq("dmCategory", dmCategory));
        }
        if (!StringHelper.isNullorEmpty(businessUnit)) {
            ca.add(Restrictions.eq("businessUnit", businessUnit));
        }
        DmTypeToCatRel dmTypeToCatRel = (DmTypeToCatRel) ca.uniqueResult();
        return dmTypeToCatRel;
    }
     
     public Boolean deleteDmTypeToCatRel(String dmCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM DM_TYPE_TO_CAT_REL \n"
                + "WHERE DM_CATEGORY = :DM_CATEGORY AND BUSINESS_UNIT = :businessUnit");
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("DM_CATEGORY", dmCategory);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }
     
     public List<DmTypeToCategoryRelRequestDTO> getDmTypeToCatRelList(String businessUnit, String typeCode) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DMTC.DM_TYPE_TO_CAT_REL_PK,");
        sql.append("       DMTC.DM_TYPE_CODE,");
        sql.append("       DM.DM_CATEGORY,");
        sql.append("       DMTC.BUSINESS_UNIT,");
        sql.append("       DM.DM_CATEGORY_DESC ");
        sql.append("       FROM DM_TYPE_TO_CAT_REL DMTC ");
        sql.append("       LEFT JOIN DM_CATEGORY DM ");
        sql.append("       ON DMTC.DM_CATEGORY=DM.DM_CATEGORY ");
        sql.append("       AND DMTC.BUSINESS_UNIT = DM.BUSINESS_UNIT ");
        sql.append("       WHERE DMTC.DM_TYPE_CODE = :DM_TYPE_CODE ");
        sql.append("       AND DMTC.BUSINESS_UNIT = :businessUnit");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
         List<DmTypeToCategoryRelRequestDTO> result = new ArrayList<>();
        query.setParameter("DM_TYPE_CODE", typeCode);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> resultList = query.list();
        for(Object[] element: resultList) {
            DmTypeToCategoryRelRequestDTO record = new DmTypeToCategoryRelRequestDTO(element);
            result.add(record);
        }
        return result;
    }
     
     public List<DmTypeHist> getDmTypeHistoryList ( String businessUnit, String typeCode ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmTypeHist.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        ca.add( Restrictions.eq( "dmTypeCode", typeCode ) );
        ca.addOrder(Order.desc("dmTypeHistPk"));
        List<DmTypeHist> resList = (List<DmTypeHist>) ca.list();
        if ( resList == null ) {
            resList = new ArrayList<>();
        }
        return resList;
    }

    public List<DmTypeExtHist> getDmTypeExtHistoryList ( String businessUnit, Long dmTypePk ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria( DmTypeExtHist.class );
        ca.add( Restrictions.eq( "businessUnit", businessUnit ) );
        ca.add( Restrictions.eq( "dmTypePk", dmTypePk ) );
        ca.addOrder(Order.desc("dmTypeHistPk"));
        List<DmTypeExtHist> resList = (List<DmTypeExtHist>) ca.list();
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
        DmTypeHist response = querySingle(DmTypeHist.class, conditions);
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

    public <T> void deleteDmTypeRelations(List<String> businessUnitList, String dmType, String typeField, Class<T> className) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, typeField, dmType));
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
}
