// LINT_TAG 4DA12973BC45C4451830B1F154DA847D2A3780F154654AC4CF68863A8B1BAEB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.DmCategoryExt;
import com.tiptech.tipqadatamodel.domain.DmTypeToCatRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author Ryali
 */
@Repository(value = "DMCategoryDAO")
@Transactional
public class DMCategoryDAO extends BaseDAO {

//    @Autowired
//    private DmCatToApprovalDAO dmCatToApprovalDAO;
    //#DM CATEGORY CRUDE
    public List<DmCategory> getDMCategoryList(
            List<String> businessUnitList,
            String dmCategory,
            String dmCategoryDesc,
            String dmType,
            String rStatus) {
        return getDMCategoryList(sessionFactory.getCurrentSession(), businessUnitList, dmCategory,dmCategoryDesc, dmType, rStatus);
    }
    public List<DmCategory> getDMCategoryList(
            Session session,
            List<String> businessUnitList,
            String dmCategory,
            String dmCategoryDesc,
            String dmType,
            String rStatus) {
        
        boolean hasType = StringUtils.isNotBlank(dmType);

        StringBuilder sb = new StringBuilder();
        buildDmCatagoryDataSelectSql(sb);
        sb.append(" FROM DM_CATEGORY \n");
        sb.append(" LEFT JOIN DM_CATEGORY_EXT \n");
        sb.append(" ON DM_CATEGORY.DM_CATEGORY_PK = DM_CATEGORY_EXT.DM_CATEGORY_PK \n");
        if (hasType) {
            sb.append(" INNER JOIN DM_TYPE_TO_CAT_REL ON DM_TYPE_TO_CAT_REL.DM_CATEGORY = DM_CATEGORY.DM_CATEGORY ");
            sb.append("   AND DM_TYPE_TO_CAT_REL.BUSINESS_UNIT IN (:businessUnits) ");
            sb.append("   AND DM_TYPE_TO_CAT_REL.DM_TYPE_CODE = :type \n");
        }
        sb.append(" WHERE DM_CATEGORY.BUSINESS_UNIT IN (:businessUnits) \n");

        sb.append("AND DM_CATEGORY.R_STATUS = :rStatus \n");

        if (StringUtils.isNotBlank(dmCategory)) {
            if (dmCategory.contains("%") || dmCategory.contains("_")) {
                sb.append("AND DM_CATEGORY.DM_CATEGORY LIKE :dmCategory \n");
            } else {
                sb.append("AND DM_CATEGORY.DM_CATEGORY = :dmCategory \n");
            }
        }

        if (StringUtils.isNotBlank(dmCategoryDesc)) {
            if (dmCategoryDesc.contains("%") || dmCategoryDesc.contains("_")) {
                sb.append("AND DM_CATEGORY.DM_CATEGORY_DESC LIKE :dmCategoryDesc \n");
            } else {
                sb.append("AND DM_CATEGORY.DM_CATEGORY_DESC = :dmCategoryDesc \n");
            }
        }
        sb.append(" ORDER BY DM_CATEGORY.DM_CATEGORY ASC \n");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnitList);
        query.setParameter("rStatus", rStatus);

        if (StringUtils.isNotBlank(dmCategory)) {
            query.setParameter("dmCategory", dmCategory);
        }

        if (StringUtils.isNotBlank(dmCategoryDesc)) {
            query.setParameter("dmCategoryDesc", dmCategoryDesc);
        }
        
        if (hasType) {
            query.setParameter("type", dmType);
        }

        List<Object[]> qlist = query.list();
        ArrayList<DmCategory> response = new ArrayList<>();
        for (Object item[] : qlist) {
            DmCategory obj = prepareDmCategoryFrmObject(item);
            response.add(obj);
        }
        return response;
    }

    private void buildDmCatagoryDataSelectSql(StringBuilder sb) {
        sb.append(" SELECT DM_CATEGORY.DM_CATEGORY dmCategory, \n");
        sb.append(" DM_CATEGORY.DM_CATEGORY_DESC dmCategoryDesc, \n");
        sb.append(" DM_CATEGORY.R_STATUS RStatus, \n");
        sb.append(" DM_CATEGORY.BUSINESS_UNIT businessUnit, \n");
        sb.append(" DM_CATEGORY.APPLIES_TO_DM_VIEWER appliesToDmViewer, \n");
        sb.append(" DM_CATEGORY.DM_CATEGORY_PK dmCategoryPk, \n");
        sb.append(" DM_CATEGORY_EXT.DATE_REVISED dateRevised, \n");
        sb.append(" DM_CATEGORY_EXT.REVISED_BY revisedBy\n");
    }

    private DmCategory prepareDmCategoryFrmObject(Object item[]) {
        DmCategory obj = new DmCategory();
        obj.setDmCategory((String) item[0]);
        obj.setDmCategoryDesc((String) item[1]);
        obj.setRStatus((String) item[2]);
        obj.setBusinessUnit((String) item[3]);
        obj.setAppliesToDmViewer((String) item[4]);
        obj.setDmCategoryPk(((BigDecimal)item[5]).longValue());
        obj.setDateRevised((item[6] != null) ? (Date) item[6] : null);
        obj.setRevisedBy((String) item[7]);
        return obj;
    }
    
    public DmCategory getDMCategory(List<String> businessUnitList, String dmCategory) {
        Session session = sessionFactory.getCurrentSession();
        return getDMCategory(session, businessUnitList, dmCategory);
    }

    public DmCategory getDMCategory(Session session, List<String> businessUnitList, String dmCategory) {
        Criteria cr = session.createCriteria(DmCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("dmCategory", dmCategory));
        DmCategory dmCategoryRecord = (DmCategory) cr.uniqueResult();
        
        return dmCategoryRecord;
    }

    public BaseDTO deleteOrReactivateDmCategory(long dmCategoryPk, Date dateRevised, String revisedBy, String rStatus, String businessUnit){
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmCategory> criteria = builder.createQuery(DmCategory.class);
        Root<DmCategory> root = criteria.from(DmCategory.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("dmCategoryPk"), dmCategoryPk));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), rStatus));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<DmCategory> recordList = session.createQuery(criteria).getResultList();

        if (!isNull(recordList) && !recordList.isEmpty()) {
            DmCategory record = recordList.get(0);
            if ("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            session.update(record);
                   
            DmCategoryExt ext = new DmCategoryExt(
                    record.getDmCategoryPk(),
                    revisedBy,
                    dateRevised,
                    record.getBusinessUnit());

            session.saveOrUpdate(ext);

        } else {
            response.setMessage("DM_CATEGORY_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    //#END DM CATEGORY CRUDE
    
    //#DM DmCatToAprovals CRUD
    public List<DmCatToAprovals> getDMCatToApprovalList(
            List<String> businessUnitList,
            String dmCategory) {

        List<DmCatToAprovals> dmCatToAprovalsList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<DmCatToAprovals> criteria = builder.createQuery(DmCatToAprovals.class);
            Root<DmCatToAprovals> root = criteria.from(DmCatToAprovals.class);

            /**
             * Build Predicate List Begins
             */
            final List<Predicate> predicates = new ArrayList<>(2);
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
            predicates.add(builder.in(root.get("dmCategory")).value(dmCategory));
            /**
             * Build Predicate List Ends
             */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            dmCatToAprovalsList = session.createQuery(criteria).getResultList();

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCatToAprovalsList;
    }

    public boolean saveDMCatToApproval(DmCatToAprovals dmCatToAprovals, boolean isNew) throws Throwable {
        saveOrUpdate(dmCatToAprovals);
        return true;
    }

    public boolean deleteDmCatToApproval(long dmCatToAprovalsPk) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            DmCatToAprovals dmCatToAprovals = session.load(DmCatToAprovals.class, dmCatToAprovalsPk);
            session.delete(dmCatToAprovals);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return true;
    }

    public boolean deleteDmCatToApprovals(String dmCategory, List<String> buList) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", dmCategory));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
            List<DmCatToAprovals> relations = queryList(DmCatToAprovals.class, conditions, session);
            if(relations != null && !relations.isEmpty()) {
                for(DmCatToAprovals record: relations) {
                    session.delete(record);
                }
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
        return true;
    }

    //#END DmCatToAprovals CRUD

    public DmCategory getDMCategory(List<String> businessUnitList, long dmCategoryPk, String rstatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmCategory.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if (StringUtils.isNotEmpty(rstatus)) {
            cr.add(Restrictions.eq("RStatus", rstatus));
        }
        cr.add(Restrictions.eq("dmCategoryPk", dmCategoryPk));
        DmCategory dmCategoryRecord = (DmCategory) cr.uniqueResult();
        if (isNull(dmCategoryRecord)) {
            return null;
        }
        return dmCategoryRecord;
    }

    public List<DmCategory> getDMCategoryList() {

        List<DmCategory> dmCategoryList = null;
        List<DmCatToAprovals> dmCatToAprovalsList = null;
        List<DmCategory> dmCategoryReturnList = new ArrayList<DmCategory>();
        try {
            Session session = sessionFactory.getCurrentSession();
            dmCategoryList = session.createQuery("from DmCategory").list();
            for (DmCategory dmCategory : dmCategoryList) {
                Criteria cr = session.createCriteria(DmCatToAprovals.class);
                dmCatToAprovalsList = cr.add(Restrictions.eq("dmCategory", dmCategory.getDmCategory())).list();
                dmCategory.setDmCatToAprovalsList(dmCatToAprovalsList);
                dmCategoryReturnList.add(dmCategory);
            }

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCategoryReturnList;
    }

    public List<DmCategory> getDMCategoryList(List<String> dmCategories, List<String> businessUnitList) {

        List<DmCategory> dmCategoryList = new ArrayList<>();

        StringBuilder sb = new StringBuilder();
        buildDmCatagoryDataSelectSql(sb);
        sb.append(" FROM DM_CATEGORY \n");
        sb.append(" LEFT JOIN DM_CATEGORY_EXT \n");
        sb.append(" ON DM_CATEGORY.DM_CATEGORY_PK = DM_CATEGORY_EXT.DM_CATEGORY_PK \n");
        sb.append(" WHERE DM_CATEGORY.DM_CATEGORY IN :dmCategories \n");
        sb.append(" AND DM_CATEGORY.BUSINESS_UNIT IN :businessUnits \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("dmCategories", dmCategories);
        query.setParameter("businessUnits", businessUnitList);

        List<Object[]> qlist = query.list();

        for (Object item[] : qlist) {
            DmCategory obj = prepareDmCategoryFrmObject(item);
            dmCategoryList.add(obj);
        }

        return dmCategoryList;
    }

    public List<DmCatToAprovals> getDmCatToApprovals(List<String> dmCategories, List<String> businessUnitList) {
        List<DmCatToAprovals> dmCatToAprovalsList = new ArrayList<>();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "dmCategory", dmCategories));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        dmCatToAprovalsList = queryList(DmCatToAprovals.class, conditions);

        return dmCatToAprovalsList;
    }

    public DmCatToAprovals getDMCatToApprovalRecord(String dmCategory, String approvalGroup, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", dmCategory));
        conditions.add(new QueryCondition(ConditionType.EQ, "approvalGroup", approvalGroup));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        DmCatToAprovals response = querySingle(DmCatToAprovals.class, conditions);
        return response;
    }

    public List<DmTypeToCatRel> getDmTypeToCateRelList(List<String> businessUnitList, List<String> dmTypeList) {
        List<DmTypeToCatRel> dmTypeToCatRelList = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "dmTypeCode", dmTypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        dmTypeToCatRelList = queryList(DmTypeToCatRel.class, conditions);

        return dmTypeToCatRelList;
    }

    public List<DmCategory> getDmCategoryList(List<String> businessUnitList, String dmCategory) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmCategory", dmCategory));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<DmCategory> dmCategoryList = queryList(DmCategory.class, conditions);
        return dmCategoryList;
    }
}
