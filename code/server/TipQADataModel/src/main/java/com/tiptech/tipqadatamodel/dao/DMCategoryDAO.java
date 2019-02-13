// LINT_TAG 5DB5B833136355578F383E4E9B42B2E6494F92595C2D2665D2723C1BBF172AC9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO.logger;
import com.tiptech.tipqadatamodel.domain.DmCatToAprovals;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.commons.lang.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
            String rStatus) {

        List<DmCategory> dmCategoryList = null;
        List<DmCatToAprovals> dmCatToAprovalsList = null;
        List<DmCategory> dmCategoryReturnList = new ArrayList<DmCategory>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<DmCategory> criteria = builder.createQuery(DmCategory.class);
            Root<DmCategory> root = criteria.from(DmCategory.class);

            /**
             * Build Predicate List Begins
             */
            final List<Predicate> predicates = new ArrayList<>(6);
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
            predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

            if (!StringHelper.isNullorEmpty(dmCategory)) {
                if (dmCategory.contains("%") || dmCategory.contains("_")) {
                    predicates.add(builder.like(root.<String>get("dmCategory"), dmCategory));
                } else {
                    predicates.add(builder.equal(root.get("dmCategory"), dmCategory));
                }
            }

            if (!StringHelper.isNullorEmpty(dmCategoryDesc)) {
                if (dmCategoryDesc.contains("%") || dmCategoryDesc.contains("_")) {
                    predicates.add(builder.like(root.<String>get("dmCategoryDesc"), dmCategoryDesc));
                } else {
                    predicates.add(builder.equal(root.get("dmCategoryDesc"), dmCategoryDesc));
                }
            }

            /**
             * Build Predicate List Ends
             */
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            dmCategoryList = session.createQuery(criteria).getResultList();

            for (DmCategory dmCategoryObject : dmCategoryList) {
                Criteria cr = session.createCriteria(DmCatToAprovals.class);
                dmCatToAprovalsList = cr.add(Restrictions.eq("dmCategory", dmCategoryObject.getDmCategory())).list();
                dmCategoryObject.setDmCatToAprovalsList(dmCatToAprovalsList);
                dmCategoryReturnList.add(dmCategoryObject);
            }

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return dmCategoryList;
    }

    public BaseDTO deleteOrReactivateDmCategory(long dmCategoryPk) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmCategory> criteria = builder.createQuery(DmCategory.class);
        Root<DmCategory> root = criteria.from(DmCategory.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("dmCategoryPk"), dmCategoryPk));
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
        } else {
            response.setMessage("DM_CATEGORY_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    public boolean saveDMCategory(DmCategory dmCategory, boolean isNew) throws Throwable {
        saveOrUpdate(dmCategory);
        return true;
    }
    //#END DM CATEGORY CRUDE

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

    public DmCategory dmCategoryCheck(String dmCategory) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(DmCategory.class);
        cr.add(Restrictions.eq("dmCategory", dmCategory));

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

}
