// LINT_TAG 9367C3635761120D7402D6FA9F3297916C40D618FC070E5C60495189F531F5A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Root;
import com.tiptech.tipqadatamodel.domain.CaGenericPop1;
import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.PopupMigrationStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.Predicate;
import org.hibernate.query.NativeQuery;

@Repository(value = "PopupMigrationDAO")
@Transactional
public class PopupMigrationDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(PopupMigrationDAO.class);

    @Autowired
    private CaTypeDAO caTypeDAO;
    
    public List<GDllForms> getPopUpById(List<Long> pid, Session session, String module) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllForms> criteria = builder.createQuery(GDllForms.class);
        Root<GDllForms> root = criteria.from(GDllForms.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("dllFormSn")).value(pid));
        predicates.add(builder.equal(root.get("module"), module));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GDllForms> popuosByBusinessUnit = session.createQuery(criteria).getResultList();
        return popuosByBusinessUnit;
    }
    
    public List<NcTypeHist> getNcTypeByPopupId(long pid, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTypeHist> criteria = builder.createQuery(NcTypeHist.class);
        Root<NcTypeHist> root = criteria.from(NcTypeHist.class);
        List<Predicate> predicates = new ArrayList<>();
        Predicate pred1 = builder.equal(root.get("typeIdnPopup"), pid);
        Predicate pred2 = builder.equal(root.get("typePrePopup"), pid);
        Predicate pred3 = builder.equal(root.get("typeCaPopup"), pid);
        Predicate pred4 = builder.equal(root.get("typeDisPopup"), pid);
        Predicate pred5 = builder.equal(root.get("typeClsPopup"), pid);
        Predicate or = builder.or(pred1, pred2, pred3, pred4, pred5);
        predicates.add(or);
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("ncTypePk")), builder.asc(root.get("typeRev")));
        List<NcTypeHist> popuosByBusinessUnit = session.createQuery(criteria).getResultList();
        return popuosByBusinessUnit;
    }

    public List<CaTypeHist> getCaTypeByPopupId(List<Long> pid, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaTypeHist> criteria = builder.createQuery(CaTypeHist.class);
        Root<CaTypeHist> root = criteria.from(CaTypeHist.class);
        List<Predicate> predicates = new ArrayList<>();
        Predicate pred1 = builder.in(root.get("typeIdnPopup")).value(pid);
        Predicate pred2 = builder.in(root.get("typeDisPopup")).value(pid);
        Predicate pred3 = builder.in(root.get("typeCaPopup")).value(pid);
        Predicate pred4 = builder.in(root.get("typeFlwPopup")).value(pid);
        Predicate or = builder.or(pred1, pred2, pred3, pred4);
        predicates.add(or);
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("caTypePk")), builder.asc(root.get("typeRev")));
        List<CaTypeHist> popuosByBusinessUnit = session.createQuery(criteria).getResultList();
        List<CaTypeHist> caTypeHistListToReturn = null;
        if (popuosByBusinessUnit != null) {
            caTypeHistListToReturn = new ArrayList<>();
            for (CaTypeHist typeHist : popuosByBusinessUnit) {
                CaTypeHist caTypeHist = caTypeDAO.setDfltCaTypeExtHistIfExtIsNull(typeHist);
                caTypeHistListToReturn.add(caTypeHist);
            }
        }
        return caTypeHistListToReturn;
    }
    
    public List<GUiCustomRecords> getGUiCustomRecordsByModulePk(long modulePk, Session session, String moduleName) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiCustomRecords> criteria = builder.createQuery(GUiCustomRecords.class);
        Root<GUiCustomRecords> root = criteria.from(GUiCustomRecords.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleFk"), modulePk));
        predicates.add(builder.equal(root.get("moduleName"), moduleName));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GUiCustomRecords> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
    }

    public GUiCustomRecords getGUiCustomRecord(long revision, long modulePk, long moduleRev,  Session session, String moduleName) {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        // cr.add(Restrictions.eq("revision", revision));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleFk", modulePk));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleRev", moduleRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleName", moduleName));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        // GUiCustomRecords popupsByBusinessUnit = (GUiCustomRecords) cr.uniqueResult();
        List<GUiCustomRecords> records = queryList(GUiCustomRecords.class, conditions, orders, session);
        if(!records.isEmpty()) {
            return records.get(0);
        } else {
            return null;
        }
//        return popupsByBusinessUnit;
    }
    
    public List<NcDisPopup> getNcDisPopup(String businessUnit, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcDisPopup> criteria = builder.createQuery(NcDisPopup.class);
        Root<NcDisPopup> root = criteria.from(NcDisPopup.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcDisPopup> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
    }

    public List<NcGenericPop6> getNcGeneriacPopup6(String businessUnit, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcGenericPop6> criteria = builder.createQuery(NcGenericPop6.class);
        Root<NcGenericPop6> root = criteria.from(NcGenericPop6.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<NcGenericPop6> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
    }

    public List<CaGenericPop1> getCaGeneriacPopup1(String businessUnit, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaGenericPop1> criteria = builder.createQuery(CaGenericPop1.class);
        Root<CaGenericPop1> root = criteria.from(CaGenericPop1.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<CaGenericPop1> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
    }

    public List<CaGenericPop2> getCaGeneriacPopup2(String businessUnit, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<CaGenericPop2> criteria = builder.createQuery(CaGenericPop2.class);
        Root<CaGenericPop2> root = criteria.from(CaGenericPop2.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<CaGenericPop2> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
    }
    
    public List<PopupMigrationStatus> getStatusByPopupId(List<Long> formId, String module, Set<String> businessUnits, Session session) {
//        CriteriaBuilder builder = session.getCriteriaBuilder();
//        CriteriaQuery<PopupMigrationStatus> criteria = builder.createQuery(PopupMigrationStatus.class);
//        Root<PopupMigrationStatus> root = criteria.from(PopupMigrationStatus.class);
//        List<Predicate> predicates = new ArrayList<>();
//        predicates.add(builder.equal(root.get("formId"), formId));
//        predicates.add(builder.equal(root.get("module"), module));
//        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
//        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
//        criteria.orderBy(builder.desc(root.get("typeRev")));
//        List<PopupMigrationStatus> migrationStatus = session.createQuery(criteria).getResultList();

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "formId", formId, "popupMigrationStatusId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "module", module, "popupMigrationStatusId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits, "popupMigrationStatusId"));
        List<PopupMigrationStatus> migrationStatus = queryList(PopupMigrationStatus.class, conditions, session);
        return migrationStatus;
    }

    public List<NcPopup> getNcPopup13(String businessUnit, Session session) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT NCPOP.* \n");
        sql.append("FROM NC_POPUP NCPOP \n");
        sql.append("INNER JOIN NONCONFORM NC ON NCPOP.NCSN = NC.NCSN AND NCPOP.BUSINESS_UNIT = NC.BUSINESS_UNIT \n");
        sql.append("INNER JOIN NC_TYPE_HIST NCT ON NC.NC_TYPE = NCT.TYPE_CODE AND NC.NC_TYPE_REV = NCT.TYPE_REV AND NC.BUSINESS_UNIT = NCT.BUSINESS_UNIT \n");
        sql.append("WHERE NCPOP.BUSINESS_UNIT = :businessUnit \n");
        sql.append(" AND  NCT.TYPE_PRE_POPUP = 13 \n");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.addEntity(NcPopup.class);

        query.setParameter("businessUnit", businessUnit);

        List<NcPopup> popupsByBusinessUnit = query.getResultList();
        return popupsByBusinessUnit;
    }
}
