/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDllForms;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.PopupMigrationStatus;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import javax.persistence.criteria.Predicate;
import org.hibernate.Criteria;
import org.hibernate.criterion.Restrictions;

@Repository(value = "PopupMigrationDAO")
@Transactional
public class PopupMigrationDAO {
    
    final static Logger logger = LogManager.getLogger(PopupMigrationDAO.class);
    
    public List<GDllForms> getPopUpById(long pid, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GDllForms> criteria = builder.createQuery(GDllForms.class);
        Root<GDllForms> root = criteria.from(GDllForms.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("dllFormSn"), pid));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GDllForms> popuosByBusinessUnit = session.createQuery(criteria).getResultList();
        return popuosByBusinessUnit;
    }
    
    public List<NcTypeHist> getNcTypeByPopupId(long pid, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTypeHist> criteria = builder.createQuery(NcTypeHist.class);
        Root<NcTypeHist> root = criteria.from(NcTypeHist.class);
        List<Predicate> predicates = new ArrayList<>();
        Predicate pred1 = builder.equal(root.get("typeDisPopup"), pid);
        Predicate pred2 = builder.equal(root.get("typeClsPopup"), pid);
        Predicate or = builder.or(pred1, pred2);
        predicates.add(or);
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("ncTypePk")), builder.asc(root.get("typeRev")));
        List<NcTypeHist> popuosByBusinessUnit = session.createQuery(criteria).getResultList();
        return popuosByBusinessUnit;
    }
    
    public List<GUiCustomRecords> getGUiCustomRecordsByModulePk(long modulePk, String businessUnit, Session session) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GUiCustomRecords> criteria = builder.createQuery(GUiCustomRecords.class);
        Root<GUiCustomRecords> root = criteria.from(GUiCustomRecords.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("moduleFk"), modulePk));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GUiCustomRecords> popupsByBusinessUnit = session.createQuery(criteria).getResultList();
        return popupsByBusinessUnit;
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
    
    public List<PopupMigrationStatus> getStatusByPopupId(long formId, String module, Set<String> businessUnits, Session session) {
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
        
        Criteria cr = session.createCriteria(PopupMigrationStatus.class);
        cr.add(Restrictions.eq("formId", formId));
        cr.add(Restrictions.eq("module", module));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<PopupMigrationStatus> migrationStatus = cr.list();
        return migrationStatus;
    }
}
