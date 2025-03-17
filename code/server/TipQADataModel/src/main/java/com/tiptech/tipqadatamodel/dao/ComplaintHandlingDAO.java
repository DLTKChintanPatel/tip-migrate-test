// LINT_TAG 10F754B36A6AA87EECE84DD195CE0018AF2BC34558C57DFA3950CCB16F0CA160
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChCcaAudit;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChClosureAudit;
import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChComplaintAudit;
import com.tiptech.tipqadatamodel.domain.ChComplaintStd;
import com.tiptech.tipqadatamodel.domain.ChComplaintStdAudit;
import com.tiptech.tipqadatamodel.domain.ChEvaluation;
import com.tiptech.tipqadatamodel.domain.ChEvaluationAudit;
import com.tiptech.tipqadatamodel.domain.ChEvaluationStd;
import com.tiptech.tipqadatamodel.domain.ChEvaluationStdAudit;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChIdentificationAudit;
import com.tiptech.tipqadatamodel.domain.ChProcessReport;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChProductAudit;
import com.tiptech.tipqadatamodel.domain.ChProductGroup;
import com.tiptech.tipqadatamodel.domain.ChProductStd;
import com.tiptech.tipqadatamodel.domain.ChProductStdAudit;
import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChSerialEvaluation;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import com.tiptech.tipqadatamodel.domain.ChSerialProduct;
import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GComplaintCode;
import com.tiptech.tipqadatamodel.domain.GProgramCode;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ChApprovalGroupListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChComplaintFindFormDTO;
import com.tiptech.tipqadatamodel.dto.ChLetterListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChListDTO;
import com.tiptech.tipqadatamodel.dto.ChListingResultDTO;
import com.tiptech.tipqadatamodel.dto.ChListingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChParetoReportResultDTO;
import com.tiptech.tipqadatamodel.dto.ChPersonListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessListResultDTO;
import com.tiptech.tipqadatamodel.dto.ChProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.ChProductDTO;
import com.tiptech.tipqadatamodel.dto.ChToCAResultDTO;
import com.tiptech.tipqadatamodel.dto.ChToNcResultDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToApprovalGroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToCauseDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToComplaintDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductGroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProductSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToProgramCodeDTO;
import com.tiptech.tipqadatamodel.dto.ChTypeToSourceDTO;
import com.tiptech.tipqadatamodel.dto.ChVoidComplaintResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.GetChVoidComplaintRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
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
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository(value = "ComplaintHandlingDAO")
@Transactional
public class ComplaintHandlingDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(ComplaintHandlingDAO.class);

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public ChIdentification getChRecord(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        ChIdentification chRecord = this.getChRecord(session, chsn, businessUnit);
        return chRecord;
    }

    public ChIdentification getChRecord(Session session, long chsn, String businessUnit) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChIdentification> criteria = builder.createQuery(ChIdentification.class);
        Root<ChIdentification> root = criteria.from(ChIdentification.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        ChIdentification chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }

    public ChIdentification getChRecord(String chnumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChIdentification> criteria = builder.createQuery(ChIdentification.class);
        Root<ChIdentification> root = criteria.from(ChIdentification.class);
        criteria.select(root).where(builder.equal(root.get("chnumber"), chnumber),
                builder.equal(root.get("businessUnit"), businessUnit));
        ChIdentification chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }

    //        List<ChComplaint> chComplaints;
//        List<ChEvaluation> chEvaluations;
//        List<ChCca> chCca;
//        List<ChAppr> chApprovals;
//        List<ChClosure> chClosures;
//        List<ChSerialMaster> serialMaster;
    public List<ChProduct> getChProducts(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProduct> criteria = builder.createQuery(ChProduct.class);
        Root<ChProduct> root = criteria.from(ChProduct.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChProduct> chProducts = session.createQuery(criteria).getResultList();
        return chProducts;
    }

    public List<ChProductStd> getChProductsStandard(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProductStd> criteria = builder.createQuery(ChProductStd.class);
        Root<ChProductStd> root = criteria.from(ChProductStd.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChProductStd> chProductsStd = session.createQuery(criteria).getResultList();
        return chProductsStd;
    }

    public List<ChComplaint> getChComplaints(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChComplaint> criteria = builder.createQuery(ChComplaint.class);
        Root<ChComplaint> root = criteria.from(ChComplaint.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChComplaint> chComplaints = session.createQuery(criteria).getResultList();
        return chComplaints;
    }

    public List<ChComplaintStd> getChComplaintsStd(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChComplaintStd> criteria = builder.createQuery(ChComplaintStd.class);
        Root<ChComplaintStd> root = criteria.from(ChComplaintStd.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChComplaintStd> chComplaints = session.createQuery(criteria).getResultList();
        return chComplaints;
    }


    public List<ChEvaluation> getChEvaluations(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluation> criteria = builder.createQuery(ChEvaluation.class);
        Root<ChEvaluation> root = criteria.from(ChEvaluation.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChEvaluation> chEvaluations = session.createQuery(criteria).getResultList();
        return chEvaluations;
    }

    public List<ChEvaluationStd> getChEvaluationsStd(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluationStd> criteria = builder.createQuery(ChEvaluationStd.class);
        Root<ChEvaluationStd> root = criteria.from(ChEvaluationStd.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChEvaluationStd> chEvaluationsStd = session.createQuery(criteria).getResultList();
        return chEvaluationsStd;
    }

    public ChEvaluationStd getChEvaluationStd(Session session, long chsn, String chLetter, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluationStd> criteria = builder.createQuery(ChEvaluationStd.class);
        Root<ChEvaluationStd> root = criteria.from(ChEvaluationStd.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("chLetter"), chLetter),
                builder.equal(root.get("businessUnit"), businessUnit));
        ChEvaluationStd chEvaluationsStd = session.createQuery(criteria).uniqueResult();
        return chEvaluationsStd;
    }

    public List<ChEvaluationStd> getChEvaluationsStandard(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluationStd> criteria = builder.createQuery(ChEvaluationStd.class);
        Root<ChEvaluationStd> root = criteria.from(ChEvaluationStd.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChEvaluationStd> chChEvaluationsStd = session.createQuery(criteria).getResultList();
        return chChEvaluationsStd;
    }

    public List<ChEvaluation> getChEvaluationsPerNcsn(Session session, long ncsn, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEvaluation> criteria = builder.createQuery(ChEvaluation.class);
        Root<ChEvaluation> root = criteria.from(ChEvaluation.class);
        criteria.select(root).where(builder.equal(root.get("ncsn"), ncsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChEvaluation> chEvaluations = session.createQuery(criteria).getResultList();
        return chEvaluations;
    }

    public List<ChCca> getChCauseCorrectiveActions(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChCca> criteria = builder.createQuery(ChCca.class);
        Root<ChCca> root = criteria.from(ChCca.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChCca> chCauseCorrectiveActions = session.createQuery(criteria).getResultList();
        return chCauseCorrectiveActions;
    }

    public List<ChAppr> getChApprovals(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChAppr> criteria = builder.createQuery(ChAppr.class);
        Root<ChAppr> root = criteria.from(ChAppr.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
//        criteria.addOrder(Order.asc("asmntOrder"));
        List<ChAppr> chApprovals = session.createQuery(criteria).getResultList();
        return chApprovals;
    }

    public List<ChClosure> getChClosures(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChClosure> criteria = builder.createQuery(ChClosure.class);
        Root<ChClosure> root = criteria.from(ChClosure.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        criteria.orderBy(builder.asc(root.get("chLetter")));
        List<ChClosure> chClosures = session.createQuery(criteria).getResultList();
        return chClosures;
    }

    public List<ChSerialMaster> getChSerialMaster(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialMaster> criteria = builder.createQuery(ChSerialMaster.class);
        Root<ChSerialMaster> root = criteria.from(ChSerialMaster.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        List<ChSerialMaster> serialMaster = session.createQuery(criteria).getResultList();
        return serialMaster;
    }

    public void saveChRecord(ChIdentification chRecord) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(chRecord, true);
    }

    public void updateChRecord(ChIdentification chRecord) throws IllegalAccessException, InvocationTargetException {
        writeNonconformance(chRecord, false);
    }

    private void writeNonconformance(ChIdentification chRecord, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        ZNextId zNextIdChRecord = null;

        if (isNewRecord) {
            zNextIdChRecord = getNext("CH_IDENTIFICATION", chRecord.getBusinessUnit(), "CHSN");
            chRecord.setChsn(zNextIdChRecord.getNextId());

            String ncNumber = chRecord.getChType() + getPaddedChsn(chRecord.getChsn());
            chRecord.setChnumber(ncNumber);
        }

        ChIdentificationAudit chRecordHist = new ChIdentificationAudit();

        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if (isNewRecord) {
                session.save(chRecord);
            } else {
                session.update(chRecord);
            }

            BeanUtils.copyProperties(chRecord, chRecordHist);
            session.save(chRecordHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    private String getPaddedChsn(long aChsn) {
        String chsn = String.valueOf(aChsn);

        String paddedChsn = "00000000".substring(chsn.length()) + chsn;

        return paddedChsn;
    }

    public ChSerialMaster getChSerialMaster(long chsn, String serialNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialMaster> criteria = builder.createQuery(ChSerialMaster.class);
        Root<ChSerialMaster> root = criteria.from(ChSerialMaster.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn), builder.equal(root.get("sn"), serialNumber),
                builder.equal(root.get("businessUnit"), aBusinessUnit));
        ChSerialMaster chRecord = session.createQuery(criteria).uniqueResult();
        return chRecord;
    }

    public void saveChSerialMaster(ChSerialMaster chSerialMaster) throws IllegalAccessException, InvocationTargetException {
        writeChSerialMaster(chSerialMaster, true);
    }

    public void updateChSerialMaster(ChSerialMaster chSerialMaster) throws IllegalAccessException, InvocationTargetException {
        writeChSerialMaster(chSerialMaster, false);
    }

    private void writeChSerialMaster(ChSerialMaster chSerialMaster, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(10000);
            if (isNewRecord) {
                session.save(chSerialMaster);
            } else {
                session.update(chSerialMaster);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<ChAging> reportActionHistory(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChAging> criteria = builder.createQuery(ChAging.class);
        Root<ChAging> root = criteria.from(ChAging.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        criteria.orderBy(builder.asc(root.get("actionDate")));
        List<ChAging> actionHistory = session.createQuery(criteria).getResultList();

        for (ChAging rec : actionHistory) {
            if (rec.getDelayMin() != null) {
                long hours = rec.getDelayMin() / 60;
                long min = rec.getDelayMin() % 60;
                StringBuilder delay = new StringBuilder();
                delay.append(Long.toString(hours));
                delay.append(" Hrs, ");
                delay.append(Long.toString(min));
                delay.append(" Mins");
                rec.setDelayText(delay.toString());
            } else {
                rec.setDelayText("0 Hrs, 0 Mins");
            }
        }

        return actionHistory;
    }

    public List<ChAging> getActionHistory(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChAging> criteria = builder.createQuery(ChAging.class);
        Root<ChAging> root = criteria.from(ChAging.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit));
        criteria.orderBy(builder.desc(root.get("actionDate")));
        List<ChAging> actionHistory = session.createQuery(criteria).getResultList();
        return actionHistory;
    }

    public void saveChProduct(ChProduct chProduct, ChProductStd chProductStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, chProductStd, memoText, true);
    }

    public void updateChProduct(ChProduct chProduct, ChProductStd chProductStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, chProductStd, memoText, false);
    }

    private void writeChProduct(ChProduct chProduct, ChProductStd chProductStd, String memoText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChProductAudit chProductHist = new ChProductAudit();
        ChProductStdAudit chProductStdHist = new ChProductStdAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chProduct.getProductMtsn() == null) ? 0 : chProduct.getProductMtsn();
            if ("T".equals(chProduct.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chProduct.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chProduct.setProductMtsn(mtsn);

            if (isNewRecord) {
                session.save(chProduct);
                session.save(chProductStd);
            } else {
                session.update(chProduct);
                session.update(chProductStd);
            }

            BeanUtils.copyProperties(chProduct, chProductHist);
            BeanUtils.copyProperties(chProductStd, chProductStdHist);
            session.save(chProductHist);
            session.save(chProductStdHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChProduct(ChProduct chProduct) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, true);
    }

    public void updateChProduct(ChProduct chProduct) throws IllegalAccessException, InvocationTargetException {
        writeChProduct(chProduct, false);
    }

    private void writeChProduct(ChProduct chProduct, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChProductAudit chProductHist = new ChProductAudit();

        try {
            if (isNewRecord) {
                session.save(chProduct);
            } else {
                session.update(chProduct);
            }

            BeanUtils.copyProperties(chProduct, chProductHist);
            session.save(chProductHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChComplaint(ChComplaint chComplaint, ChComplaintStd chComplaintStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChComplaint(chComplaint, chComplaintStd, memoText, true);
    }

    public void updateChComplaint(ChComplaint chComplaint, ChComplaintStd chComplaintStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChComplaint(chComplaint, chComplaintStd, memoText, false);
    }

    private void writeChComplaint(ChComplaint chComplaint, ChComplaintStd chComplaintStd, String memoText,
                                  boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChComplaintAudit chComplaintHist = new ChComplaintAudit();
        ChComplaintStdAudit chComplaintStdHist = new ChComplaintStdAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chComplaint.getEventProbMtsn() == null) ? 0 : chComplaint.getEventProbMtsn();
            if ("T".equals(chComplaint.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chComplaint.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chComplaint.setEventProbMtsn(mtsn);

            if (isNewRecord) {
                session.save(chComplaint);
                session.save(chComplaintStd);
            } else {
                session.update(chComplaint);
                session.update(chComplaintStd);
            }

            BeanUtils.copyProperties(chComplaint, chComplaintHist);
            BeanUtils.copyProperties(chComplaintStd, chComplaintStdHist);
            session.save(chComplaintHist);
            session.save(chComplaintStdHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChEvaluation(ChEvaluation chEvaluation, ChEvaluationStd chEvaluationStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChEvaluation(chEvaluation, chEvaluationStd, memoText, true);
    }

    public void updateChEvaluation(ChEvaluation chEvaluation, ChEvaluationStd chEvaluationStd, String memoText) throws IllegalAccessException, InvocationTargetException {
        writeChEvaluation(chEvaluation, chEvaluationStd, memoText, false);
    }

    private void writeChEvaluation(ChEvaluation chEvaluation, ChEvaluationStd chEvaluationStd, String memoText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChEvaluationAudit chEvaluationHist = new ChEvaluationAudit();
        ChEvaluationStdAudit chEvaluationStdHist = new ChEvaluationStdAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chEvaluation.getEvaluationMtsn() == null) ? 0 : chEvaluation.getEvaluationMtsn();
            if ("T".equals(chEvaluation.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", memoText, chEvaluation.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chEvaluation.setEvaluationMtsn(mtsn);

            if (isNewRecord) {
                session.save(chEvaluation);
                session.save(chEvaluationStd);
            } else {
                session.update(chEvaluation);
                session.update(chEvaluationStd);
            }

            BeanUtils.copyProperties(chEvaluation, chEvaluationHist);
            session.save(chEvaluationHist);
            BeanUtils.copyProperties(chEvaluationStd, chEvaluationStdHist);
            session.save(chEvaluationStdHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription) throws IllegalAccessException, InvocationTargetException {
        writeChCca(chCca, causeDescription, caDescription, preventDescription, true);
    }

    public void updateChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription) throws IllegalAccessException, InvocationTargetException {
        writeChCca(chCca, causeDescription, caDescription, preventDescription, false);
    }

    private void writeChCca(ChCca chCca, String causeDescription, String caDescription, String preventDescription,
                            boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChCcaAudit chCcaHist = new ChCcaAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chCca.getCauseMtsn() == null) ? 0 : chCca.getCauseMtsn();
            if ("T".equals(chCca.getIsCauseTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", causeDescription, chCca.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setCauseMtsn(mtsn);

            tempMtsn = (chCca.getCorrectMtsn() == null) ? 0 : chCca.getCorrectMtsn();
            if ("T".equals(chCca.getIsCaTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", caDescription, chCca.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setCorrectMtsn(mtsn);
            tempMtsn = (chCca.getPreventMtsn() == null) ? 0 : chCca.getPreventMtsn();
            if ("T".equals(chCca.getIsPaTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", preventDescription, chCca.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chCca.setPreventMtsn(mtsn);

            if (isNewRecord) {
                session.save(chCca);
            } else {
                session.update(chCca);
            }

            BeanUtils.copyProperties(chCca, chCcaHist);
            session.save(chCcaHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void saveChClosure(ChClosure chClosure, String commentText) throws IllegalAccessException, InvocationTargetException {
        writeChClosure(chClosure, commentText, true);
    }

    public void updateChClosure(ChClosure chClosure, String commentText) throws IllegalAccessException, InvocationTargetException {
        writeChClosure(chClosure, commentText, false);
    }

    private void writeChClosure(ChClosure chClosure, String commentText, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        ChClosureAudit chClosureHist = new ChClosureAudit();

        try {
            long tempMtsn;
            long mtsn;

            tempMtsn = (chClosure.getCloseMtsn() == null) ? 0 : chClosure.getCloseMtsn();
            if ("T".equals(chClosure.getIsTextRevised())) {
                mtsn = memosDAO.updateMemo("CH", commentText, chClosure.getBusinessUnit(), 0);
            } else {
                mtsn = tempMtsn;
            }
            chClosure.setCloseMtsn(mtsn);

            if (isNewRecord) {
                session.save(chClosure);
            } else {
                session.update(chClosure);
            }

            BeanUtils.copyProperties(chClosure, chClosureHist);
            session.save(chClosureHist);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

//    public List<ChListDTO> getListCh(String businessUnit, List<String> businessUnitList, List<String> chTypes, QueryOptionsDTO qOptions) {
//
//        logger.debug("getListNc dao start: " + Long.toString(System.currentTimeMillis()));
//
//        List<ChListDTO> response = new ArrayList<>();
//        List<SelectDTO> selects = qOptions.getSelects();
//
//        if (businessUnit != null && chTypes != null) {
//            StringBuilder sql = new StringBuilder(512);
//            sql.append("SELECT DISTINCT CH_IDENTIFICATION.CHNUMBER, \n");
//            sql.append("  CH_IDENTIFICATION.CHSN, \n");
//            sql.append("  CH_IDENTIFICATION.CH_STATUS, \n");
//            sql.append("  CH_IDENTIFICATION.CH_REV, \n");
//            sql.append("  CH_IDENTIFICATION.CH_SUMMARY, \n");
//            sql.append("  CH_IDENTIFICATION.CH_AUTHOR, \n");
//            sql.append("  AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME, AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
//            sql.append("  CH_IDENTIFICATION.CH_DATE_CREAT, \n");
//            sql.append("  CH_IDENTIFICATION.CH_DATE_AWARE, \n");
//            sql.append("  CH_IDENTIFICATION.PROCESS_DATE_WCL, \n");
//            sql.append("  CH_IDENTIFICATION.PRODUCT, \n");
//            sql.append("  CH_IDENTIFICATION.SYSTEMIC, \n");
//            sql.append("  CH_IDENTIFICATION.CH_WHO_RESP, \n");
//            sql.append("  AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
//            sql.append("  CH_IDENTIFICATION.CH_DEPT_RESP, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_NAME, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_ADDR1, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_ADDR2, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_ADDR3, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_CITY, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_STATE, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_ZIP, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_OCCUP, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_PHONE, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_FAX, \n");
//            sql.append("  CH_IDENTIFICATION.REPORTED_BY_EMAIL, \n");
//            sql.append("  CH_IDENTIFICATION.SOURCE_CODE, \n");
//            sql.append("  CH_IDENTIFICATION.FRACAS_IDENTIFIER, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_NUMBER, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_NAME, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_ADDR1, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_ADDR2, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_ADDR3, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_ADDR4, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_CITY, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_STATE, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_ZIP, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_TYPE, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_PHONE, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_FAX, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_COUNTRY, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_EMAIL, \n");
//            sql.append("  CH_IDENTIFICATION.INSTITUTION, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_CONTACT, \n");
//            sql.append("  CH_IDENTIFICATION.CUSTOMER_HOST_ADDRESS_ID, \n");
//            sql.append("  CH_IDENTIFICATION.CH_TYPE, \n");
//            sql.append("  CH_IDENTIFICATION.NEXT_ESC_DATE, \n");
//            sql.append("  CH_IDENTIFICATION.LAST_ESC_LOGINID, \n");
//            sql.append("  CH_IDENTIFICATION.CH_LOT_QTY, \n");
//            sql.append("  CH_IDENTIFICATION.CH_QTY_CH, \n");
//            sql.append("  CH_IDENTIFICATION.BUSINESS_UNIT \n");
//
////            sql.append("(SELECT DISTINCT 'T' \n");
////            if ( ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ) {
////                sql.append("FROM DUAL \n");
////            }
////            sql.append("WHERE (EXISTS (SELECT CAUSE_CODE \n");
////            sql.append("FROM CHLINE_D \n");
////            sql.append("WHERE CHSN = CH_IDENTIFICATION.CHSN \n");
////            sql.append("AND BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
////            sql.append("AND CAUSE_CODE IS NOT NULL) \n");
////            sql.append("OR EXISTS (SELECT CA_CODE \n");
////            sql.append("FROM CHLINE_C \n");
////            sql.append("WHERE CHSN = CH_IDENTIFICATION.CHSN \n");
////            sql.append("AND BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
////            sql.append("AND CA_CODE IS NOT NULL) \n");
////            sql.append("OR EXISTS (SELECT CAUSE_CODE \n");
////            sql.append("FROM CHLINE \n");
////            sql.append("WHERE CHSN = CH_IDENTIFICATION.CHSN \n");
////            sql.append("AND BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
////            sql.append("AND CAUSE_CODE IS NOT NULL))) AS HAS_CAUSE, \n");
//            // handle selection additions here
//            for ( SelectDTO s : selects ) {
//                sql.append(", \n");
//                sql.append(s.getDbField());
//                sql.append(" AS ");
//                sql.append(s.getSelectAs());
//            }
//            sql.append(" \n");
//            
//            sql.append("FROM CH_IDENTIFICATION \n");
//            for (String join : qOptions.getJoins()) {
//                sql.append(join);
//                sql.append("\n");
//            }
//            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (CH_IDENTIFICATION.CH_WHO_RESP = AC_IDS1.LOGINID) \n");
//            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (CH_IDENTIFICATION.CH_AUTHOR = AC_IDS2.LOGINID) \n");
//            sql.append("WHERE CH_IDENTIFICATION.CH_STATUS IN ( 'NEW', 'WC', 'WE', 'WCA', 'WA', 'WCL', 'CLS' ) AND (CH_IDENTIFICATION.BUSINESS_UNIT =  :businessUnit ) \n");
//            sql.append("AND  (CH_IDENTIFICATION.CH_TYPE IN (:chTypes)) \n");
//
//            for (String crit : qOptions.getCriteria()) {
//                sql.append(crit);
//                sql.append("\n");
//            }
//            sql.append("ORDER BY CH_IDENTIFICATION.CHSN");
//            
//            logger.debug( "getListNc: " + sql.toString() );
//
//            Session session = sessionFactory.getCurrentSession();
//            NativeQuery query = session.createNativeQuery(sql.toString());
//            if(chTypes.isEmpty()) {
//                chTypes.add("");
//            }
//            query.setParameterList("chTypes", chTypes);
//            query.setParameter("businessUnit", businessUnit);
////            query.setParameterList("buList", businessUnitList);
//            Map<String, List> vars = qOptions.getLists();
//            for (String key : vars.keySet()) {
//                query.setParameterList(key, vars.get(key));
//            }
//            Map<String, Date> dates = qOptions.getDates();
//            for (String key : dates.keySet()) {
//                query.setParameter(key, dates.get(key));
//            }
//            
//            logger.debug("getListCh run query: " + Long.toString(System.currentTimeMillis()));
//
//            List<Object[]> queryResponse = query.list();
//            
//            logger.debug("getListCh build dto: " + Long.toString(System.currentTimeMillis()));
//
//            for (Object item[] : queryResponse) {
//                ChListDTO chRecord = new ChListDTO();
//                chRecord.setChnumber((String) item[0]);
//                long chsn = ((BigDecimal) item[1]).longValue();
//                chRecord.setChsn(chsn);
//                chRecord.setChStatus((String) item[2]);
//                chRecord.setChRev((String) item[3]);
//                chRecord.setChSummary((String) item[4]);
//                chRecord.setChAuthor((String) item[5]);
//                chRecord.setAuthorName(StringHelper.getConcatenatedString((String) item[6], (String) item[7]));
//                chRecord.setChDateCreat((Date) item[8]);
//                chRecord.setChDateAware((Date) item[9]);
//                chRecord.setProcessDateWcl((Date) item[10]);
//                chRecord.setProduct((String) item[11]);
//                chRecord.setSystemic((String) item[12]);   
//                chRecord.setChWhoResp((String) item[13]);
//                chRecord.setAssignedToName(StringHelper.getConcatenatedString((String) item[14], (String) item[15]));
//                chRecord.setChDeptResp((String) item[16]);
//                chRecord.setReportedByName((String) item[17]);
//                chRecord.setReportedByAddr1((String) item[18]);
//                chRecord.setReportedByAddr2((String) item[19]);
//                chRecord.setReportedByAddr3((String) item[20]);
//                chRecord.setReportedByCity((String) item[21]);
//                chRecord.setReportedByState((String) item[22]);
//                chRecord.setReportedByZip((String) item[23]);
//                chRecord.setReportedByOccup((String) item[24]);
//                chRecord.setReportedByPhone((String) item[25]);
//                chRecord.setReportedByFax((String) item[26]);
//                chRecord.setReportedByEmail((String) item[27]);
//                chRecord.setSourceCode((String) item[28]);
//                chRecord.setFracasIdentifier((String) item[29]);
//                chRecord.setCustomerNumber((String) item[30]);
//                chRecord.setCustomerName((String) item[31]);
//                chRecord.setCustomerAddr1((String) item[32]);
//                chRecord.setCustomerAddr2((String) item[33]);
//                chRecord.setCustomerAddr3((String) item[34]);
//                chRecord.setCustomerAddr4((String) item[35]);
//                chRecord.setCustomerCity((String) item[36]);
//                chRecord.setCustomerState((String) item[37]);
//                chRecord.setCustomerZip((String) item[38]);
//                chRecord.setCustomerType((String) item[39]);
//                chRecord.setCustomerPhone((String) item[40]);
//                chRecord.setCustomerFax((String) item[41]);
//                chRecord.setCustomerCountry((String) item[42]);
//                chRecord.setCustomerEmail((String) item[43]);
//                chRecord.setInstitution((String) item[44]);
//                chRecord.setCustomerContact((String) item[45]);
//                chRecord.setCustomerHostAddressId((String) item[46]);
//                chRecord.setChType((String) item[47]);
//                chRecord.setNextEscDate((Date) item[48]);
//                chRecord.setLastEscLoginid((String) item[49]);
//                chRecord.setChLotQty((BigDecimal) item[50]);
//                chRecord.setChQtyCh((BigDecimal) item[51]);
//                chRecord.setBusinessUnit((String) item[52]);
//                
//                // additional fields?
//                List<CustomDataDTO> addFields = new ArrayList<>();
//                if ( selects.size() > 0 ) {
//                    int i = 60;
//                    for ( SelectDTO s : selects ) {
//                        i++;
//                        CustomDataDTO data = new CustomDataDTO();
//                        data.setName(s.getSelectAs());
//                        data.setDisplayName(s.getDisplayKey());
//                        data.setCustomValue(item[i]);
//                        addFields.add(data);
//                    }
//                }
//                chRecord.setAdditionalFields(addFields);
//                response.add(chRecord);
//            }
//        }
//        logger.debug("getListNc dao done: " + Long.toString(System.currentTimeMillis()));
//
//        return response;
//
//    }

    public List<ChSerialProduct> getChSerialProductList(long chsn, String aLetter, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialProduct> criteria = builder.createQuery(ChSerialProduct.class);
        Root<ChSerialProduct> root = criteria.from(ChSerialProduct.class);

        final List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("chsn"), chsn));
        predicates.add(builder.equal(root.get("chLetter"), aLetter));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("sn")));

        List<ChSerialProduct> rlist = session.createQuery(criteria).getResultList();

        return rlist;
    }

    public ChSerialProduct getChSerialProduct(long chsn, String aLetter, String sn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "sn", sn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        ChSerialProduct record = querySingle(session, ChSerialProduct.class, conditions);
        return record;
    }

    public ChSerialEvaluation getChSerialEvaluation(long chsn, String aLetter, String sn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", aLetter));
        conditions.add(new QueryCondition(ConditionType.EQ, "sn", sn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aBusinessUnit));
        ChSerialEvaluation record = querySingle(session, ChSerialEvaluation.class, conditions);
        return record;
    }

    public List<ChSerialProduct> getChSerialProduct(long chsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialProduct> criteria = builder.createQuery(ChSerialProduct.class);
        Root<ChSerialProduct> root = criteria.from(ChSerialProduct.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("chsn"), chsn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("chLetter")),
                builder.asc(root.get("sn"))
        );

        List<ChSerialProduct> rlist = session.createQuery(criteria).getResultList();

        return rlist;
    }

    public List<ChSerialMaster> getChSerialMasterFromChSerialProduct(long chsn, String aLetter, String businessUnit,
                                                                     boolean forAssigned) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT CH_SERIAL_MASTER.* \n");
        sql.append("FROM CH_SERIAL_MASTER \n");
        sql.append("WHERE \n");
        if(forAssigned) {
            sql.append("SN IN \n");
        } else {
            sql.append("SN NOT IN \n");
        }
        sql.append("( \n");
        sql.append("SELECT SN \n");
        sql.append("FROM CH_SERIAL_PRODUCT \n");
        sql.append("WHERE \n");
        sql.append("BUSINESS_UNIT = :bu \n");
        sql.append("AND CHSN = :chsn \n");
        if (aLetter != null) {
            sql.append("AND CH_LETTER = :chLetter \n");
        }
        sql.append(" GROUP BY SN ) \n");
        sql.append("AND chsn = :chsn \n");
        sql.append("AND BUSINESS_UNIT = :bu \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("bu", businessUnit);
        query.setParameter("chsn", chsn);
        query.setParameter("chLetter", aLetter);
        query.addEntity(ChSerialMaster.class);
        List<ChSerialMaster> chSerialMasterList = query.list();
        return chSerialMasterList;
    }

    public List<ChSerialEvaluation> getChSerialEvaluation(long chsn, String aLetter, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        if (aLetter != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", aLetter));
        }
        List<ChSerialEvaluation> chSerialEvaluationList = queryList(ChSerialEvaluation.class, conditions, session);
        return chSerialEvaluationList;
    }

    public List<ChSerialEvaluation> getChSerialEvaluation(long chsn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChSerialEvaluation> criteria = builder.createQuery(ChSerialEvaluation.class);
        Root<ChSerialEvaluation> root = criteria.from(ChSerialEvaluation.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("chsn"), chsn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("chLetter")),
                builder.asc(root.get("sn"))
        );

        List<ChSerialEvaluation> rlist = session.createQuery(criteria).getResultList();

        return rlist;
    }

    public void saveChSerialProduct(ChSerialProduct traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeChSerialProduct(traceableElement, true);
    }

    public void updateChSerialProduct(ChSerialProduct traceableElement) throws IllegalAccessException, InvocationTargetException {
        writeChSerialProduct(traceableElement, false);
    }

    private void writeChSerialProduct(ChSerialProduct traceableElement, boolean isNewRecord) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            if (isNewRecord) {
                session.save(traceableElement);
            } else {
                session.update(traceableElement);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void deleteChSerialProduct(ChSerialProduct traceableElement) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            session.delete(traceableElement);

            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public void deleteChSerialEvalution(ChSerialEvaluation traceableElement) {
        Session session = sessionFactory.openSession();
	    Transaction tx = null;
        try {
	        tx = session.beginTransaction();
            tx.setTimeout(10000);
            session.delete(traceableElement);
            tx.commit();
            session.close();
        } catch (Exception ex) {
	        if(tx != null) {
                tx.rollback();
	        }
            session.close();
            throw ex;
        }
    }

    public void updateChSerialEvaluation(ChSerialEvaluation chSerialEvaluation) throws IllegalAccessException, InvocationTargetException {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.saveOrUpdate(chSerialEvaluation);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<ChListDTO> queryChList(List<String> buList, String customer, List<String> chTypesViewable,
                                       QueryOptionsDTO qOptions, int limit, String businessUnit, String filterOption) {
        List<ChListDTO> response = new ArrayList<>();

        Session session = sessionFactory.getCurrentSession();

        List<SelectDTO> selects = qOptions.getSelects();

        StringBuilder sql = new StringBuilder(4096);

        sql.append("SELECT DISTINCT ");
        sql.append("CH_IDENTIFICATION.APPROVAL_MTSN, \n");                      // 0
        sql.append("CH_IDENTIFICATION.ATTACH_GRP_APPR, \n");
        sql.append("CH_IDENTIFICATION.BUSINESS_UNIT, \n");
        sql.append("CH_IDENTIFICATION.CHNUMBER, \n");
        sql.append("CH_IDENTIFICATION.CHSN, \n");
        sql.append("CH_IDENTIFICATION.CH_AUTHOR, \n");                          // 5
        sql.append("CH_IDENTIFICATION.CH_DATE_AWARE, \n");
        sql.append("CH_IDENTIFICATION.CH_DATE_CREAT, \n");
        sql.append("CH_IDENTIFICATION.CH_DEPT_RESP, \n");
        sql.append("CH_IDENTIFICATION.CH_IDENTIFICATION_PK, \n");
        sql.append("CH_IDENTIFICATION.CH_LOT_QTY, \n");                         // 10
        sql.append("CH_IDENTIFICATION.CH_QTY_CH, \n");
        sql.append("CH_IDENTIFICATION.CH_REV, \n");
        sql.append("CH_IDENTIFICATION.CH_SERIALS, \n");
        sql.append("CH_IDENTIFICATION.CH_STATUS, \n");
        sql.append("CH_IDENTIFICATION.CH_SUMMARY, \n");                         // 15
        sql.append("CH_IDENTIFICATION.CH_TYPE, \n");
        sql.append("CH_IDENTIFICATION.CH_TYPE_REV, \n");
        sql.append("CH_IDENTIFICATION.CH_WHO_RESP, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_ADDR1, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_ADDR2, \n");   // 20
        sql.append("CH_IDENTIFICATION.CUSTOMER_ADDR3, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_ADDR4, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_CITY, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_CONTACT, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_COUNTRY, \n");                   //25
        sql.append("CH_IDENTIFICATION.CUSTOMER_EMAIL, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_FAX, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_HOST_ADDRESS_ID, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_NAME, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_NUMBER, \n");                    // 30
        sql.append("CH_IDENTIFICATION.CUSTOMER_PHONE, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_STATE, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_TYPE, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_ZIP, \n");
        sql.append("CH_IDENTIFICATION.DATE_MODIFIED, \n");                      // 35
        sql.append("CH_IDENTIFICATION.EDIT_SERIALS, \n");
        sql.append("CH_IDENTIFICATION.ESCSN, \n");
        sql.append("CH_IDENTIFICATION.FRACAS_IDENTIFIER, \n");
        sql.append("CH_IDENTIFICATION.INSTITUTION, \n");
        sql.append("CH_IDENTIFICATION.IS_APPROVAL_ATTACHMENT_REVISED, \n");     // 40
        sql.append("CH_IDENTIFICATION.IS_APPROVAL_TEXT_REVISED, \n");
        sql.append("CH_IDENTIFICATION.IS_IDENT_POPUP_REVISED, \n");
        sql.append("CH_IDENTIFICATION.LAST_ESC_LOGINID, \n");
        sql.append("CH_IDENTIFICATION.NEXT_ESC_DATE, \n");
        sql.append("CH_IDENTIFICATION.PATTERN_FORMAT, \n");                     // 45
        sql.append("CH_IDENTIFICATION.POPUP_COMPLETE, \n");
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_NEW, \n");
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_WA, \n");
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_WC, \n");
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_WCA, \n");                   // 50
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_WCL, \n");
        sql.append("CH_IDENTIFICATION.PROCESS_DATE_WE, \n");
        sql.append("CH_IDENTIFICATION.PRODUCT, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_ADDR1, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_ADDR2, \n");// 55
        sql.append("CH_IDENTIFICATION.REPORTED_BY_ADDR3, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_CITY, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_EMAIL, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_FAX, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_NAME, \n");                   // 60
        sql.append("CH_IDENTIFICATION.REPORTED_BY_OCCUP, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_PHONE, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_STATE, \n");
        sql.append("CH_IDENTIFICATION.REPORTED_BY_ZIP, \n");
        sql.append("CH_IDENTIFICATION.REVISION, \n");                           // 65
        sql.append("CH_IDENTIFICATION.SOURCE_CODE, \n");
        sql.append("CH_IDENTIFICATION.SYSTEMIC, \n");
        sql.append("CH_IDENTIFICATION.WHO_MODIFIED, \n");
        sql.append("ID1.FIRSTNAME ASSIGN_FIRST, \n");
        sql.append("ID1.LASTNAME ASSIGN_LAST, \n");                             // 70
        sql.append("ID2.FIRSTNAME AUTHOR_FIRST, \n");
        sql.append("ID2.LASTNAME AUTHOR_LAST ");
        if (!("SUM".equals(filterOption))) {
            sql.append(", \n CH_PRODUCT.PART_NUMBER, \n");
            sql.append("IM.PROPRIETARY, \n");
            sql.append("IM.COUNTRY_CODE ");
        }

        // handle selection additions here
        for (SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM CH_IDENTIFICATION \n");
        sql.append("LEFT JOIN AC_IDS ID1 ON ID1.LOGINID = CH_IDENTIFICATION.CH_WHO_RESP \n");
        sql.append("LEFT JOIN AC_IDS ID2 on ID2.LOGINID = CH_IDENTIFICATION.CH_AUTHOR \n");
        sql.append(
                "LEFT JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
        sql.append(
                "LEFT JOIN G_ITEM_MASTER IM ON CH_PRODUCT.PART_NUMBER = IM.PART_NUMBER AND IM.BUSINESS_UNIT IN ( :buList ) \n");

        for (String join : qOptions.getJoins()) {
            // This check for substring is added to prevent the addition of double adding Project Joins which is accomplished
            // prior to calling this method.
            if (sql.indexOf("JOIN CH_PRODUCT_STD ") != -1 && join.indexOf("JOIN CH_PRODUCT_STD ") != -1) {
                continue;
            } else if (sql.indexOf("JOIN G_PROJECT ") != -1 && join.indexOf("JOIN G_PROJECT ") != -1) {
                continue;
            } else {
                sql.append(join);
                sql.append("\n");
            }
        }

        sql.append("WHERE CH_IDENTIFICATION.BUSINESS_UNIT =  :businessUnit \n");
        sql.append("AND CH_IDENTIFICATION.CH_TYPE IN ( :typeList ) \n");
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND CH_IDENTIFICATION.CUSTOMER_NUMBER = :customer \n");
        }

        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        logger.debug(sql.toString());

        sql.append(" ORDER BY CH_IDENTIFICATION.CH_IDENTIFICATION_PK \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        if(limit > 0L) {
            query.setMaxResults(limit);
        }

        query.setParameterList("buList", buList);
        query.setParameterList("typeList", chTypesViewable);
        query.setParameter("businessUnit", businessUnit);
        if (!isNull(customer) && !customer.isEmpty()) {
            query.setParameter("customer", customer);
        }

        Map<String, List> vars = qOptions.getLists();
        for (String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for (String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();
        for (Object[] item : queryResponse) {
            ChListDTO dto = new ChListDTO();

            int idx = 0;
            dto.setApprovalMtsn(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : null);
            idx++;
            dto.setAttachGrpAppr(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : Long.valueOf(0L));
            idx++;
            dto.setBusinessUnit((String) item[idx]);
            idx++;
            dto.setChnumber((String) item[idx]);
            idx++;
            dto.setChsn(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setChAuthor((String) item[idx]);
            idx++;
            dto.setChDateAware(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setChDateCreat(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setChDeptResp((String) item[idx]);
            idx++;
            dto.setChIdentificationPk(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setChLotQty(item[idx] != null ? (BigDecimal) item[idx] : null);
            idx++;
            dto.setChQtyCh(item[idx] != null ? (BigDecimal) item[idx] : null);
            idx++;
            dto.setChRev((String) item[idx]);
            idx++;
            dto.setChSerials((String) item[idx]);
            idx++;
            dto.setChStatus((String) item[idx]);
            idx++;
            dto.setChSummary((String) item[idx]);
            idx++;
            dto.setChType((String) item[idx]);
            idx++;
            dto.setChTypeRev(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : null);
            idx++;
            dto.setChWhoResp((String) item[idx]);
            idx++;
            dto.setCustomerAddr1((String) item[idx]);
            idx++;
            dto.setCustomerAddr2((String) item[idx]);
            idx++;
            dto.setCustomerAddr3((String) item[idx]);
            idx++;
            dto.setCustomerAddr4((String) item[idx]);
            idx++;
            dto.setCustomerCity((String) item[idx]);
            idx++;
            dto.setCustomerContact((String) item[idx]);
            idx++;
            dto.setCustomerCountry((String) item[idx]);
            idx++;
            dto.setCustomerEmail((String) item[idx]);
            idx++;
            dto.setCustomerFax((String) item[idx]);
            idx++;
            dto.setCustomerHostAddressId((String) item[idx]);
            idx++;
            dto.setCustomerName((String) item[idx]);
            idx++;
            dto.setCustomerNumber((String) item[idx]);
            idx++;
            dto.setCustomerPhone((String) item[idx]);
            idx++;
            dto.setCustomerState((String) item[idx]);
            idx++;
            dto.setCustomerType((String) item[idx]);
            idx++;
            dto.setCustomerZip((String) item[idx]);
            idx++;
            dto.setDateModified(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setEditSerials((String) item[idx]);
            idx++;
            dto.setEscsn(item[idx] != null ? ((BigDecimal) item[idx]).longValue() : null);
            idx++;
            dto.setFracasIdentifier((String) item[idx]);
            idx++;
            dto.setInstitution((String) item[idx]);
            idx++;
            dto.setIsApprovalAttachmentRevised((String) item[idx]);
            idx++;
            dto.setIsApprovalTextRevised((String) item[idx]);
            idx++;
            dto.setIsIdentPopupRevised((String) item[idx]);
            idx++;
            dto.setLastEscLoginid((String) item[idx]);
            idx++;
            dto.setNextEscDate(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setPatternFormat((String) item[idx]);
            idx++;
            dto.setPopupComplete((String) item[idx]);
            idx++;
            dto.setProcessDateNew(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProcessDateWa(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProcessDateWc(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProcessDateWca(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProcessDateWcl(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProcessDateWe(item[idx] != null ? (Date) item[idx] : null);
            idx++;
            dto.setProduct((String) item[idx]);
            idx++;
            dto.setReportedByAddr1((String) item[idx]);
            idx++;
            dto.setReportedByAddr2((String) item[idx]);
            idx++;
            dto.setReportedByAddr3((String) item[idx]);
            idx++;
            dto.setReportedByCity((String) item[idx]);
            idx++;
            dto.setReportedByEmail((String) item[idx]);
            idx++;
            dto.setReportedByFax((String) item[idx]);
            idx++;
            dto.setReportedByName((String) item[idx]);
            idx++;
            dto.setReportedByOccup((String) item[idx]);
            idx++;
            dto.setReportedByPhone((String) item[idx]);
            idx++;
            dto.setReportedByState((String) item[idx]);
            idx++;
            dto.setReportedByZip((String) item[idx]);
            idx++;
            dto.setRevision(((BigDecimal) item[idx]).longValue());
            idx++;
            dto.setSourceCode((String) item[idx]);
            idx++;
            dto.setSystemic((String) item[idx]);
            idx++;
            dto.setWhoModified((String) item[idx]);
            List<String> slist = new ArrayList<>();
            idx++;
            slist.add((String) item[idx]);
            idx++;
            slist.add((String) item[idx]);
            dto.setAssignedToName(StringHelper.getConcatenatedString(slist, " "));
            slist = new ArrayList<>();
            idx++;
            slist.add((String) item[idx]);
            idx++;
            slist.add((String) item[idx]);
            dto.setAuthorName(StringHelper.getConcatenatedString(slist, " "));

            if (!("SUM".equals(filterOption))) {
                idx++;
                dto.setPartNumber((String) item[idx]);
                idx++;
                dto.setProprietary((String) item[idx]);
                idx++;
                dto.setCountryCode((String) item[idx]);
            }

            // additional fields?
            List<CustomDataDTO> addFields = new ArrayList<>();
            if (!selects.isEmpty()) {
                int i = idx;
                for (SelectDTO s : selects) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], dto.getBusinessUnit()));
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);

            response.add(dto);
        }
        return response;
    }

    public List<ChLetterListResponseDTO> getChLetterList(long chsn, String status, String businessUnit, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT CH.CH_LETTER, CH.LINE_QTY, CH.COMPLAINT_CODE, CC.COMPLAINT_DESC \n");
        sql.append(" FROM \n");
        switch (status) {
            case "NEW":
                sql.append(" CH_COMPLAINT CH \n");
                break;
            case "WE":
            case "WCL":
                sql.append(" CH_EVALUATION CH \n");
                break;
            default:
                sql.append(" CH_COMPLAINT CH \n");
        }
        sql.append("    LEFT JOIN G_COMPLAINT_CODE CC \n");
        sql.append("    ON CC.COMPLAINT_CODE  = CH.COMPLAINT_CODE \n");
        sql.append("    AND CC.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append("    WHERE CH.CHSN         = :chsn \n");
        sql.append("    AND CH.BUSINESS_UNIT  = :businessUnit \n");
        sql.append("    ORDER BY CH.CH_LETTER ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("chsn", chsn);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryList = query.list();

        List<ChLetterListResponseDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            ChLetterListResponseDTO record = new ChLetterListResponseDTO(element);
            response.add(record);
        }

        return response;
    }

    public List<ChApprovals> getChApprovalGroups(List<String> businessUnitList, String chType) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", chType));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "asmntOrder"));
        List<ChApprovals> chApprovals = queryList(ChApprovals.class, conditions, orderConditions, session);
        return chApprovals;
    }

    public ChEvaluation getChEvaluationLetter(long chsn, String businessUnit, String chLetter) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", chLetter));
        ChEvaluation chEval = querySingle(session, ChEvaluation.class, conditions);
        return chEval;
    }

    public ChCca getChCcaLetter(long chsn, String businessUnit, String chLetter) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", chLetter));
        ChCca chCca = querySingle(session, ChCca.class, conditions);
        return chCca;
    }

    public ChClosure getChClosureLetter(long chsn, String businessUnit, String chLetter) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chLetter", chLetter));
        ChClosure chClosure = querySingle(session, ChClosure.class, conditions);
        return chClosure;
    }

    public List<ChStandardLetter> getChLetterTypeList(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChStandardLetter> criteria = builder.createQuery(ChStandardLetter.class);
        Root<ChStandardLetter> root = criteria.from(ChStandardLetter.class);
        criteria.select(root).where(builder.in(root.get("businessUnit")).value(businessUnits));
        criteria.orderBy(builder.asc(root.get("chLetterTypeOrder")), builder.asc(root.get("chLetterType")));
        List<ChStandardLetter> chLetterTypeList = session.createQuery(criteria).getResultList();
        return chLetterTypeList;
    }

    public ChStandardLetter getChLetterType(String chLetterType, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChStandardLetter> criteria = builder.createQuery(ChStandardLetter.class);
        Root<ChStandardLetter> root = criteria.from(ChStandardLetter.class);
        criteria.select(root).where(builder.equal(root.get("chLetterType"), chLetterType), builder.in(root.get("businessUnit")).value(businessUnits));
        return session.createQuery(criteria).uniqueResult();
    }

    public List<ChProcessReportFullDTO> getChProcessReportList(String chRptType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProcessReport> criteria = builder.createQuery(ChProcessReport.class);
        Root<ChProcessReport> root = criteria.from(ChProcessReport.class);

        /** Build Predicate List Begins */
        List<Predicate> predicates = new ArrayList<>(2);
        if (!isNullorEmpty(chRptType)) {
            predicates.add(builder.like(root.get("chRptType"), chRptType));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        /** Build Predicate List Ends */

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("chRptTypeOrder")));
        List<ChProcessReport> recordList = session.createQuery(criteria).getResultList();

        if (isNull(recordList)) {
            recordList = new ArrayList<>();
        }
        ArrayList<ChProcessReportFullDTO> dtoList = new ArrayList<>();
        for (ChProcessReport record : recordList) {
            ChProcessReportFullDTO dto = new ChProcessReportFullDTO();
            copyProperties(record, dto);
            dtoList.add(dto);
        }
        return dtoList;
    }

    public ChProcessReport getChProcessReport(String chRptType, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getChProcessReport(session, chRptType, buList);
    }

    public ChProcessReport getChProcessReport(Session session, String chRptType, List<String> buList) {

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProcessReport> criteria = builder.createQuery(ChProcessReport.class);
        Root<ChProcessReport> root = criteria.from(ChProcessReport.class);

        /** Build Predicate List Begins */
        final List<Predicate> predicates = new ArrayList<>(2);
        if (!isNullorEmpty(chRptType)) {
            predicates.add(builder.like(root.get("chRptType"), chRptType));
        }
        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        /** Build Predicate List Ends */

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.asc(root.get("chRptTypeOrder")));
        ChProcessReport chProcessReport = session.createQuery(criteria).uniqueResult();

        return chProcessReport;
    }

    public List<ChVoidComplaintResponseDTO> getChVoidComplaintList(GetChVoidComplaintRequestDTO request, List<String> businessUnitList, List<String> chTypesToView) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT CH_IDENTIFICATION.CHSN,");
        sql.append("	CH_IDENTIFICATION.BUSINESS_UNIT,");
        sql.append("	CH_IDENTIFICATION.CH_TYPE,");
        sql.append("	CH_IDENTIFICATION.CH_TYPE_REV,");
        sql.append("	CH_IDENTIFICATION.CH_STATUS,");
        sql.append("	CH_IDENTIFICATION.CHNUMBER,");
        sql.append("	CH_IDENTIFICATION.CH_DATE_AWARE,");
        sql.append("	CH_IDENTIFICATION.SOURCE_CODE,");
        sql.append("	CH_IDENTIFICATION.CUSTOMER_NUMBER,");
        sql.append("	CH_IDENTIFICATION.CUSTOMER_TYPE,");
        sql.append("    CH_PRODUCT.CH_LETTER, ");
        sql.append("    CH_PRODUCT.PART_NUMBER, ");
        sql.append("    CH_PRODUCT.LOT_NUMBER, ");
        sql.append("    CH_PRODUCT.PRODUCT_MODEL_NUM, ");
        sql.append("    CH_PRODUCT.SERIAL_NUM, ");
        sql.append("    CH_PRODUCT.CASN, ");
        sql.append("    CH_COMPLAINT.DATE_OF_INCIDENT, ");
        sql.append("    CH_EVALUATION.NCSN ");
        sql.append("FROM   CH_IDENTIFICATION");
        sql.append(
                "       LEFT OUTER JOIN CH_PRODUCT ON ( CH_IDENTIFICATION.CHSN = CH_PRODUCT.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT )");
        sql.append(
                "       LEFT OUTER JOIN CH_COMPLAINT ON ( CH_PRODUCT.CHSN = CH_COMPLAINT.CHSN AND CH_PRODUCT.CH_LETTER = CH_COMPLAINT.CH_LETTER AND CH_PRODUCT.BUSINESS_UNIT = CH_COMPLAINT.BUSINESS_UNIT ) ");
        sql.append(
                "       LEFT OUTER JOIN CH_EVALUATION ON (CH_COMPLAINT.CHSN = CH_EVALUATION.CHSN AND CH_COMPLAINT.CH_LETTER = CH_EVALUATION.CH_LETTER AND CH_COMPLAINT.BUSINESS_UNIT = CH_EVALUATION.BUSINESS_UNIT) ");

        sql.append("       WHERE CH_IDENTIFICATION.BUSINESS_UNIT IN (:businessUnitList) ");
        sql.append("       AND ( CH_IDENTIFICATION.CH_STATUS IN ( :statusList) ) ");

        if (!isNullorEmpty(request.getChnumber())) {
            if (request.getChnumber().contains("%") || request.getChnumber().contains("_")) {
                sql.append("AND ( CH_IDENTIFICATION.CHNUMBER like :chnumber)");
            } else {
                sql.append("AND ( CH_IDENTIFICATION.CHNUMBER = :chnumber)");
            }
        }
        if (!isNullorEmpty(request.getSourceCode())) {
            if (request.getSourceCode().contains("%") || request.getSourceCode().contains("_")) {
                sql.append("AND ( CH_IDENTIFICATION.SOURCE_CODE like :sourceCode)");
            } else {
                sql.append("AND ( CH_IDENTIFICATION.SOURCE_CODE = :sourceCode)");
            }
        }
        if (!isNullorEmpty(request.getCustomerNumber())) {
            if (request.getCustomerNumber().contains("%") || request.getCustomerNumber().contains("_")) {
                sql.append("AND ( CH_IDENTIFICATION.CUSTOMER_NUMBER like :customerNumber)");
            } else {
                sql.append("AND ( CH_IDENTIFICATION.CUSTOMER_NUMBER = :customerNumber)");
            }
        }
        if (!isNullorEmpty(request.getCustomerType())) {
            if (request.getCustomerType().contains("%") || request.getCustomerType().contains("_")) {
                sql.append("AND ( CH_IDENTIFICATION.CUSTOMER_TYPE like :customerType)");
            } else {
                sql.append("AND ( CH_IDENTIFICATION.CUSTOMER_TYPE = :customerType)");
            }
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            if (request.getPartNumber().contains("%") || request.getPartNumber().contains("_")) {
                sql.append("AND ( CH_PRODUCT.PART_NUMBER like :partNumber)");
            } else {
                sql.append("AND ( CH_PRODUCT.PART_NUMBER = :partNumber)");
            }
        }
        if (!isNullorEmpty(request.getProductModelNum())) {
            if (request.getProductModelNum().contains("%") || request.getProductModelNum().contains("_")) {
                sql.append("AND ( CH_PRODUCT.PRODUCT_MODEL_NUM like :productModelNum)");
            } else {
                sql.append("AND ( CH_PRODUCT.PRODUCT_MODEL_NUM = :productModelNum)");
            }
        }
        if (!isNullorEmpty(request.getLotNumber())) {
            if (request.getLotNumber().contains("%") || request.getLotNumber().contains("_")) {
                sql.append("AND ( CH_PRODUCT.LOT_NUMBER like :lotNumber)");
            } else {
                sql.append("AND ( CH_PRODUCT.LOT_NUMBER = :lotNumber)");
            }
        }
        if (!isNullorEmpty(request.getSerialNum())) {
            if (request.getSerialNum().contains("%") || request.getSerialNum().contains("_")) {
                sql.append("AND ( CH_PRODUCT.SERIAL_NUM like :serialNum)");
            } else {
                sql.append("AND ( CH_PRODUCT.SERIAL_NUM = :serialNum)");
            }
        }

        if (request.getChDateAwareFrom() != null) {
            sql.append(" AND (CH_IDENTIFICATION.CH_DATE_AWARE >= :chDateAwareFrom)");
        }
        if (request.getChDateAwareTo() != null) {
            sql.append(" AND (CH_IDENTIFICATION.CH_DATE_AWARE < :chDateAwareTo)");
        }
        if (request.getDateOfIncidentFrom() != null) {
            sql.append(" AND (CH_COMPLAINT.DATE_OF_INCIDENT >= :dateOfIncidentFrom)");
        }
        if (request.getDateOfIncidentTo() != null) {
            sql.append(" AND (CH_COMPLAINT.DATE_OF_INCIDENT < :dateOfIncidentTo)");
        }
        if (!isNull(chTypesToView) && !chTypesToView.isEmpty()) {
            sql.append(" AND CH_IDENTIFICATION.CH_TYPE IN (:chTypesToView)");
        }

        sql.append("ORDER  BY CH_IDENTIFICATION.chsn");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameterList("statusList", request.getSelectedStatus());

        if (!isNullorEmpty(request.getChnumber())) {
            query.setParameter("chnumber", request.getChnumber());
        }
        if (!isNullorEmpty(request.getSourceCode())) {
            query.setParameter("sourceCode", request.getSourceCode());
        }
        if (!isNullorEmpty(request.getCustomerNumber())) {
            query.setParameter("customerNumber", request.getCustomerNumber());
        }
        if (!isNullorEmpty(request.getCustomerType())) {
            query.setParameter("customerType", request.getCustomerType());
        }
        if (!isNullorEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if (!isNullorEmpty(request.getProductModelNum())) {
            query.setParameter("productModelNum", request.getProductModelNum());
        }
        if (!isNullorEmpty(request.getLotNumber())) {
            query.setParameter("lotNumber", request.getLotNumber());
        }
        if (!isNullorEmpty(request.getSerialNum())) {
            query.setParameter("serialNum", request.getSerialNum());
        }
        if (request.getChDateAwareFrom() != null) {
            query.setParameter("chDateAwareFrom", request.getChDateAwareFrom());
        }
        if (request.getChDateAwareTo() != null) {
            query.setParameter("chDateAwareTo", request.getChDateAwareTo());
        }
        if (request.getDateOfIncidentFrom() != null) {
            query.setParameter("dateOfIncidentFrom", request.getDateOfIncidentFrom());
        }
        if (request.getDateOfIncidentTo() != null) {
            query.setParameter("dateOfIncidentTo", request.getDateOfIncidentTo());
        }
        if (!isNull(chTypesToView) && !chTypesToView.isEmpty()) {
            query.setParameterList("chTypesToView", chTypesToView);
        }

        List<Object[]> queryList = query.list();

        List<ChVoidComplaintResponseDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            ChVoidComplaintResponseDTO record = new ChVoidComplaintResponseDTO(element);
            response.add(record);
        }
        return response;
    }

    public List<ChIdentification> getChEscalationList(List<String> chType, String chnumber, Date nextEscDateFrom, Date nextEscDateTo, List<String> selectedChStatus,
                                                      List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChIdentification> criteria = builder.createQuery(ChIdentification.class);
        Root<ChIdentification> root = criteria.from(ChIdentification.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));

        if ( chType != null && !chType.isEmpty() ) {
            predicates.add(builder.in(root.get("chType")).value(chType));
        }

        if (!isNullorEmpty(chnumber)) {
            if (chnumber.contains("%") || chnumber.contains("_")) {
                predicates.add(builder.like(root.get("chnumber"), chnumber));
            } else {
                predicates.add(builder.equal(root.get("chnumber"), chnumber));
            }
        }

        if (nextEscDateFrom != null) {
            predicates.add(builder.greaterThanOrEqualTo(root.<Date>get("nextEscDate"), nextEscDateFrom));
        }

        if (nextEscDateTo != null) {
            predicates.add(builder.lessThanOrEqualTo(root.<Date>get("nextEscDate"), nextEscDateTo));
        }

        if (selectedChStatus != null && selectedChStatus.size() > 0) {
            predicates.add(builder.in(root.get("chStatus")).value(selectedChStatus));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChIdentification> chIdentificationList = session.createQuery(criteria).getResultList();
        return chIdentificationList;
    }

    public List<ChPersonListResponseDTO> getChPersonList(String loginid, String firstname, String lastname, String deptNum, String orderBy, String businessUnit,
                                                         List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);
        String orderByForQuery = getOrderByForChPersonList(orderBy);
        sql.append(" SELECT DISTINCT AB.DEPT_NUM, GD.DEPT_CODE, GD.DEPT_NAME, \n");
        sql.append(" AC.LOGINID, AC.FIRSTNAME, AC.LASTNAME, AC.PHONE, AB.BUSINESS_UNIT \n");
        sql.append(" FROM AC_IDS AC \n");
        sql.append(" JOIN AC_IDS_BUM AB ON AB.LOGINID = AC.LOGINID \n");
        sql.append(
                " LEFT JOIN G_DEPARTMENTS GD ON (AB.DEPT_NUM = GD.DEPT_NUMBER AND GD.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" WHERE AB.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(" AND AB.ALLOW_BU_ACCESS = 'T' \n");
        sql.append(" AND AC.R_STATUS = 'A' \n");

        if (!isNullorEmpty(loginid)) {
            sql.append(" AND AC.LOGINID LIKE :loginid \n");
        }

        if (!isNullorEmpty(firstname)) {
            sql.append(" AND AC.FIRSTNAME LIKE :firstname \n");
        }

        if (!isNullorEmpty(lastname)) {
            sql.append(" AND AC.LASTNAME LIKE :lastname \n");
        }

        if (!isNullorEmpty(deptNum)) {
            sql.append(" AND AB.DEPT_NUM LIKE :deptNum \n");
        }

        sql.append(" ORDER BY " + orderByForQuery + " \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);


        if (!isNullorEmpty(loginid)) {
            query.setParameter("loginid", loginid);
        }

        if (!isNullorEmpty(firstname)) {
            query.setParameter("firstname", firstname);
        }


        if (!isNullorEmpty(lastname)) {
            query.setParameter("lastname", lastname);
        }

        if (!isNullorEmpty(deptNum)) {
            query.setParameter("deptNum", deptNum);
        }

        List<Object[]> queryList = query.list();

        List<ChPersonListResponseDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            ChPersonListResponseDTO record = new ChPersonListResponseDTO(element);
            response.add(record);
        }

        return response;
    }

    private String getOrderByForChPersonList(String orderBy) {
        if (orderBy == null) {
            return "AB.DEPT_NUM";
        }

        switch (orderBy) {
            case "department":
                return "AB.DEPT_NUM";
            case "loginId":
                return "AC.LOGINID";
            case "firstName":
                return "AC.FIRSTNAME";
            case "lastName":
                return "AC.LASTNAME";
            default:
                return "AB.DEPT_NUM";
        }
    }

    public List<ChApprovalGroupListResponseDTO> getChApprovalGroupList(String approvalGroup, String description, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" SELECT GA.APPROVAL_GROUP, GA.GROUP_NAME, GA.FORCE_LOGINID_USE, GA.BUSINESS_UNIT, GL.LOGINID \n");
        sql.append(" FROM G_APPR_GROUPS GA \n");
        sql.append(" LEFT JOIN G_APPR_GROUPS_TO_LOGIN_REL GL ON GA.APPROVAL_GROUP = GL.APPROVAL_GROUP \n");
        sql.append(" AND GA.BUSINESS_UNIT = GL.BUSINESS_UNIT \n");
        sql.append(" AND GL.USE_AS_ESCALATION = 'T' \n");
        sql.append(" AND GL.APPLIES_TO_MODULE = 'CH' \n");
        sql.append(" WHERE GA.R_STATUS = 'A' \n");
        sql.append(" AND GA.BUSINESS_UNIT IN (:businessUnitList) \n");

        if (!isNullorEmpty(approvalGroup)) {
            sql.append(" AND GA.APPROVAL_GROUP LIKE :approvalGroup \n");
        }

        if (!isNullorEmpty(description)) {
            sql.append(" AND GA.GROUP_NAME LIKE :description \n");
        }

        sql.append(" ORDER BY GA.APPROVAL_GROUP \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businessUnitList);

        if (!isNullorEmpty(approvalGroup)) {
            query.setParameter("approvalGroup", approvalGroup);
        }

        if (!isNullorEmpty(description)) {
            query.setParameter("description", description);
        }

        List<Object[]> queryList = query.list();

        List<ChApprovalGroupListResponseDTO> response = new ArrayList<>();
        for (Object[] element : queryList) {
            ChApprovalGroupListResponseDTO record = new ChApprovalGroupListResponseDTO(element);
            response.add(record);
        }

        return response;
    }

    public List<ChComplaintFindFormDTO> getComplaintsForFindForm(List<String> chTypeList, String chnumber, String chSummary,
                                                                 String customerNumber, Date chDateCreatFrom, Date chDateCreatTo,
                                                                 Date dateModifiedFrom, Date dateModifiedTo, String partNumber, String productGroup, String project,
                                                                 String programCode, String businessUnit, String chType) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(
                "SELECT CH_IDENTIFICATION.CHNUMBER, CH_IDENTIFICATION.CH_SUMMARY, CH_IDENTIFICATION.CUSTOMER_NUMBER, CH_IDENTIFICATION.CH_DATE_CREAT, CH_IDENTIFICATION.DATE_MODIFIED, CH_IDENTIFICATION.CH_TYPE, CH_PRODUCT.PART_NUMBER, CH_IDENTIFICATION.BUSINESS_UNIT, CH_IDENTIFICATION.CH_STATUS, CH_IDENTIFICATION.CHSN FROM CH_IDENTIFICATION ");
        sql.append(" LEFT JOIN CH_PRODUCT ON (CH_IDENTIFICATION.CHSN = CH_PRODUCT.CHSN)").append(
                " AND (CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT)");

        if (!isNullorEmpty(productGroup) || !isNullorEmpty(programCode)) {
            sql.append(" LEFT JOIN CH_COMPLAINT_STD ON (CH_IDENTIFICATION.CHSN = CH_COMPLAINT_STD.CHSN)").append(
                    " AND (CH_IDENTIFICATION.BUSINESS_UNIT = CH_COMPLAINT_STD.BUSINESS_UNIT)");
        }

        if (!isNullorEmpty(project)) {
            sql.append(" LEFT JOIN CH_PRODUCT_STD ON (CH_IDENTIFICATION.CHSN = CH_PRODUCT_STD.CHSN)").append(
                    " AND (CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT_STD.BUSINESS_UNIT)");
        }

        if (!isNullorEmpty(businessUnit)) {
            sql.append(" WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :businessUnit ");
        }

        if (!isNullorEmpty(chnumber)) {
            sql.append(" AND (CH_IDENTIFICATION.CHNUMBER = :chnumber)");
        }

        if (!isNullorEmpty(chSummary)) {
            sql.append(" AND (CH_IDENTIFICATION.CH_SUMMARY =  :chSummary )");
        }

        if (!isNullorEmpty(customerNumber)) {
            sql.append(" AND (CH_IDENTIFICATION.CUSTOMER_NUMBER = :customerNumber )");
        }
        
        if (!isNullorEmpty(chType)) {
            sql.append(" AND (CH_IDENTIFICATION.CH_TYPE = :chType)");
        }

        if (chDateCreatFrom != null) {
            sql.append(" AND ((CH_IDENTIFICATION.CH_DATE_CREAT >= :chDateCreatFrom )");
        }

        if (chDateCreatTo != null) {
            sql.append(" AND (CH_IDENTIFICATION.CH_DATE_CREAT < :chDateCreatTo ))");
        }

        if (dateModifiedFrom != null) {
            sql.append(" AND ((CH_IDENTIFICATION.DATE_MODIFIED >= :dateModifiedFrom )");
        }

        if (dateModifiedTo != null) {
            sql.append(" AND (CH_IDENTIFICATION.DATE_MODIFIED < :dateModifiedTo ))");
        }

        if (!isNullorEmpty(partNumber)) {
            sql.append(" AND (CH_PRODUCT.PART_NUMBER = :partNumber )");
        }

        if (!isNullorEmpty(productGroup)) {
            sql.append(" AND (CH_COMPLAINT_STD.PRODUCT_GROUP = :productGroup )");
        }

        if (!isNullorEmpty(project)) {
            sql.append(" AND (CH_PRODUCT_STD.PROJECT = :project )");
        }

        if (!isNullorEmpty(programCode)) {
            sql.append(" (AND (CH_COMPLAINT_STD.PROGRAM_CODE = :programCode )");
        }

        if (chTypeList != null) {
            sql.append(" AND CH_TYPE IN ( :chTypeList )");
        }

        sql.append(" ORDER BY CH_IDENTIFICATION.CHSN");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        if (!isNullorEmpty(chnumber)) {
            query.setParameter("chnumber", chnumber);
        }

        if (!isNullorEmpty(chSummary)) {
            query.setParameter("chSummary", chSummary);
        }

        if (!isNullorEmpty(customerNumber)) {
            query.setParameter("customerNumber", customerNumber);
        }
        
        if (!isNullorEmpty(chType)) {
            query.setParameter("chType", chType);
        }

        if (chDateCreatFrom != null) {
            query.setParameter("chDateCreatFrom", chDateCreatFrom);
        }

        if (chDateCreatTo != null) {
            query.setParameter("chDateCreatTo", chDateCreatTo);
        }

        if (dateModifiedFrom != null) {
            query.setParameter("dateModifiedFrom", dateModifiedFrom);
        }

        if (dateModifiedTo != null) {
            query.setParameter("dateModifiedTo", dateModifiedTo);
        }

        if (!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }

        if (!isNullorEmpty(productGroup)) {
            query.setParameter("productGroup", productGroup);
        }

        if (!isNullorEmpty(project)) {
            query.setParameter("project", project);
        }

        if (!isNullorEmpty(programCode)) {
            query.setParameter("programCode", programCode);
        }

        if (!isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }

        if (chTypeList != null) {
            query.setParameter("chTypeList", chTypeList);
        }

        List<Object[]> queryResult = query.list();
        List<ChComplaintFindFormDTO> response = new ArrayList();
        for (Object[] element : queryResult) {
            ChComplaintFindFormDTO record = new ChComplaintFindFormDTO(element);
            response.add(record);
        }

        return response;
    }

    public ChType getChType(Session session, String chType, Long chTypeRev, String businessUnit) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(3);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("chType"), chType));
        predicates.add(builder.equal(root.get("typeRev"), chTypeRev));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeObjects = session.createQuery(criteria).list();

        if (chTypeObjects.isEmpty()) {
            return null;
        }
        return chTypeObjects.get(0);
    }

    public ChType getChType(Session session, String chType, List<String> businessUnitList, String rStatus) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("chType"), chType));

        if (!isNullorEmpty(rStatus)) {
            predicates.add(builder.equal(root.get("RStatus"), rStatus));

        } else {
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }

        criteria.orderBy(builder.desc(root.get("typeRev")));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeObjects = session.createQuery(criteria).list();
        ChType chTypeObject = null;
        if (chTypeObjects != null && chTypeObjects.size() > 0) {
            chTypeObject = chTypeObjects.get(0);
        }
        return chTypeObject;
    }

    public List<ChTypeCaTypeRel> getChTypeToCaTypeList(String chType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>(2);
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", chType));

        return queryList(ChTypeCaTypeRel.class, conditions);
    }

    public void saveUpdateChTypeToCaType(ChTypeCaTypeRel chTypeCaTypeRel) throws Exception {
        saveOrUpdate(chTypeCaTypeRel);
    }

    public ChTypeCaTypeRel getChTypeCaTypeRel(String chType, String caType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", chType));
        conditions.add(new QueryCondition(ConditionType.EQ, "caType", caType));

        return querySingle(ChTypeCaTypeRel.class, conditions);
    }

    public void deleteChTypeToCaType(ChTypeCaTypeRel chTypeCaTypeRel) throws Exception {
        deleteObject(chTypeCaTypeRel);
    }

    public List<ChTypeToCauseDTO> getChTypeToCauseCodeList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToCauseDTO> criteria = builder.createQuery(ChTypeToCauseDTO.class);
        Root<ChTypeToCause> chTypeToCauseRoot = criteria.from(ChTypeToCause.class);
        Root<GCauseCodes> causeCodesRoot = criteria.from(GCauseCodes.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToCauseRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToCauseRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToCauseRoot.get("causeCode"), causeCodesRoot.get("causeCode")));
        predicates.add(builder.equal(chTypeToCauseRoot.get("origBusinessUnit"), causeCodesRoot.get("businessUnit")));

        criteria.multiselect(chTypeToCauseRoot, causeCodesRoot.get("causeLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToCauseDTO> getChTypeToCauseCodeList(String chType, List<String> causeCodeList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToCauseDTO> criteria = builder.createQuery(ChTypeToCauseDTO.class);
        Root<ChTypeToCause> chTypeToCauseRoot = criteria.from(ChTypeToCause.class);
        Root<GCauseCodes> causeCodesRoot = criteria.from(GCauseCodes.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToCauseRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToCauseRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToCauseRoot.get("causeCode")).value(causeCodeList));
        predicates.add(builder.equal(chTypeToCauseRoot.get("causeCode"), causeCodesRoot.get("causeCode")));
        predicates.add(builder.equal(chTypeToCauseRoot.get("origBusinessUnit"), causeCodesRoot.get("businessUnit")));

        criteria.multiselect(chTypeToCauseRoot, causeCodesRoot.get("causeLongDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToCauseCode(List<ChTypeToCause> chTypeToCauseList) {
        saveOrUpdateObjects(chTypeToCauseList);
    }

    public void deleteChTypeToCauseCode(ChTypeToCause chTypeToCause) {
        deleteObject(chTypeToCause);
    }

    public List<ChTypeToApprovalGroupDTO> getChTypeToApprovalGroupList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToApprovalGroupDTO> criteria = builder.createQuery(ChTypeToApprovalGroupDTO.class);
        Root<ChApprovals> chTypeToApprovalGroupRoot = criteria.from(ChApprovals.class);
        Root<GApprGroups> apprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToApprovalGroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("groupId"), apprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("origBusinessUnit"), apprGroupsRoot.get("businessUnit")));

        criteria.multiselect(chTypeToApprovalGroupRoot, apprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();

    }

    public List<ChTypeToApprovalGroupDTO> getChTypeToApprovalGroupList(String chType, List<String> approvalGroupList,
                                                                       List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToApprovalGroupDTO> criteria = builder.createQuery(ChTypeToApprovalGroupDTO.class);
        Root<ChApprovals> chTypeToApprovalGroupRoot = criteria.from(ChApprovals.class);
        Root<GApprGroups> apprGroupsRoot = criteria.from(GApprGroups.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToApprovalGroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToApprovalGroupRoot.get("groupId")).value(approvalGroupList));
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("groupId"), apprGroupsRoot.get("approvalGroup")));
        predicates.add(builder.equal(chTypeToApprovalGroupRoot.get("origBusinessUnit"), apprGroupsRoot.get("businessUnit")));

        criteria.multiselect(chTypeToApprovalGroupRoot, apprGroupsRoot.get("groupName")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToApprovalGroup(List<ChApprovals> chTypeToApprovalList) {
        saveOrUpdateObjects(chTypeToApprovalList);
    }

    public void deleteChTypeToApprovalGroup(ChApprovals chTypeToApproval) {
        deleteObject(chTypeToApproval);
    }

    public List<ChTypeToComplaintDTO> getChTypeToComplaintList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToComplaintDTO> criteria = builder.createQuery(ChTypeToComplaintDTO.class);
        Root<ChTypeToComplaint> chTypeToComplaintRoot = criteria.from(ChTypeToComplaint.class);
        Root<GComplaintCode> complaintCodeRoot = criteria.from(GComplaintCode.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToComplaintRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToComplaintRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToComplaintRoot.get("complaintCode"), complaintCodeRoot.get("complaintCode")));
        predicates.add(builder.equal(chTypeToComplaintRoot.get("origBusinessUnit"), complaintCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToComplaintRoot, complaintCodeRoot.get("complaintDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToComplaintDTO> getChTypeToComplaintList(String chType, List<String> complaintCodeList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToComplaintDTO> criteria = builder.createQuery(ChTypeToComplaintDTO.class);
        Root<ChTypeToComplaint> chTypeToComplaintRoot = criteria.from(ChTypeToComplaint.class);
        Root<GComplaintCode> complaintCodeRoot = criteria.from(GComplaintCode.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToComplaintRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToComplaintRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToComplaintRoot.get("complaintCode")).value(complaintCodeList));
        predicates.add(builder.equal(chTypeToComplaintRoot.get("complaintCode"), complaintCodeRoot.get("complaintCode")));
        predicates.add(builder.equal(chTypeToComplaintRoot.get("origBusinessUnit"), complaintCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToComplaintRoot, complaintCodeRoot.get("complaintDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToComplaint(List<ChTypeToComplaint> chTypeToComplaintList) {
        saveOrUpdateObjects(chTypeToComplaintList);
    }

    public void deleteChTypeToComplaint(ChTypeToComplaint chTypeToComplaint) {
        deleteObject(chTypeToComplaint);
    }

    public List<ChTypeToSourceDTO> getChTypeToSourceList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToSourceDTO> criteria = builder.createQuery(ChTypeToSourceDTO.class);
        Root<ChTypeToSource> chTypeToSourceRoot = criteria.from(ChTypeToSource.class);
        Root<ChSource> sourceCodeRoot = criteria.from(ChSource.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToSourceRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToSourceRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToSourceRoot.get("sourceCode"), sourceCodeRoot.get("sourceCode")));
        predicates.add(builder.equal(chTypeToSourceRoot.get("origBusinessUnit"), sourceCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToSourceRoot, sourceCodeRoot.get("sourceDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToSourceDTO> getChTypeToSourceList(String chType, List<String> sourceCodeList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToSourceDTO> criteria = builder.createQuery(ChTypeToSourceDTO.class);
        Root<ChTypeToSource> chTypeToSourceRoot = criteria.from(ChTypeToSource.class);
        Root<ChSource> sourceCodeRoot = criteria.from(ChSource.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToSourceRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToSourceRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToSourceRoot.get("sourceCode")).value(sourceCodeList));
        predicates.add(builder.equal(chTypeToSourceRoot.get("sourceCode"), sourceCodeRoot.get("sourceCode")));
        predicates.add(builder.equal(chTypeToSourceRoot.get("origBusinessUnit"), sourceCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToSourceRoot, sourceCodeRoot.get("sourceDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToSource(List<ChTypeToSource> chTypeToSourceList) {
        saveOrUpdateObjects(chTypeToSourceList);
    }

    public void deleteChTypeToSource(ChTypeToSource chTypeToSource) {
        deleteObject(chTypeToSource);
    }

    public List<ChTypeToProgramCodeDTO> getChTypeToProgramList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProgramCodeDTO> criteria = builder.createQuery(ChTypeToProgramCodeDTO.class);
        Root<ChTypeToProgramCode> chTypeToProgramRoot = criteria.from(ChTypeToProgramCode.class);
        Root<GProgramCode> programCodeRoot = criteria.from(GProgramCode.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProgramRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProgramRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToProgramRoot.get("programCode"), programCodeRoot.get("programCode")));
        predicates.add(builder.equal(chTypeToProgramRoot.get("origBusinessUnit"), programCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToProgramRoot, programCodeRoot.get("programDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToProgramCodeDTO> getChTypeToProgramList(String chType, List<String> programCodeList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProgramCodeDTO> criteria = builder.createQuery(ChTypeToProgramCodeDTO.class);
        Root<ChTypeToProgramCode> chTypeToProgramRoot = criteria.from(ChTypeToProgramCode.class);
        Root<GProgramCode> programCodeRoot = criteria.from(GProgramCode.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProgramRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProgramRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToProgramRoot.get("programCode")).value(programCodeList));
        predicates.add(builder.equal(chTypeToProgramRoot.get("programCode"), programCodeRoot.get("programCode")));
        predicates.add(builder.equal(chTypeToProgramRoot.get("origBusinessUnit"), programCodeRoot.get("businessUnit")));

        criteria.multiselect(chTypeToProgramRoot, programCodeRoot.get("programDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToProgram(List<ChTypeToProgramCode> chTypeToProgramList) {
        saveOrUpdateObjects(chTypeToProgramList);
    }

    public void deleteChTypeToProgram(ChTypeToProgramCode chTypeToProgram) {
        deleteObject(chTypeToProgram);
    }

    public List<ChTypeToProductGroupDTO> getChTypeToProductGroupList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProductGroupDTO> criteria = builder.createQuery(ChTypeToProductGroupDTO.class);
        Root<ChTypeToProductGroup> chTypeToProductGroupRoot = criteria.from(ChTypeToProductGroup.class);
        Root<ChProductGroup> productGroupRoot = criteria.from(ChProductGroup.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProductGroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("productGroup"), productGroupRoot.get("productGroup")));
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("origBusinessUnit"), productGroupRoot.get("businessUnit")));

        criteria.multiselect(chTypeToProductGroupRoot, productGroupRoot.get("productGroupDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToProductGroupDTO> getChTypeToProductGroupList(String chType, List<String> productGroupList, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProductGroupDTO> criteria = builder.createQuery(ChTypeToProductGroupDTO.class);
        Root<ChTypeToProductGroup> chTypeToProductGroupRoot = criteria.from(ChTypeToProductGroup.class);
        Root<ChProductGroup> productGroupRoot = criteria.from(ChProductGroup.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProductGroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToProductGroupRoot.get("productGroup")).value(productGroupList));
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("productGroup"), productGroupRoot.get("productGroup")));
        predicates.add(builder.equal(chTypeToProductGroupRoot.get("origBusinessUnit"), productGroupRoot.get("businessUnit")));

        criteria.multiselect(chTypeToProductGroupRoot, productGroupRoot.get("productGroupDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToProductGroup(List<ChTypeToProductGroup> chTypeToProductGroupList) {
        saveOrUpdateObjects(chTypeToProductGroupList);
    }

    public void deleteChTypeToProductGroup(ChTypeToProductGroup chTypeToProductGroup) {
        deleteObject(chTypeToProductGroup);
    }

    public List<ChTypeToProductSubgroupDTO> getChTypeToProductSubgroupList(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProductSubgroupDTO> criteria = builder.createQuery(ChTypeToProductSubgroupDTO.class);
        Root<ChTypeToProductSubgroup> chTypeToProductSubgroupRoot = criteria.from(ChTypeToProductSubgroup.class);
        Root<ChProductSubgroup> productSubgroupRoot = criteria.from(ChProductSubgroup.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProductSubgroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("productSubgroup"), productSubgroupRoot.get("productSubgroup")));
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("origBusinessUnit"), productSubgroupRoot.get(
                "businessUnit")));

        criteria.multiselect(chTypeToProductSubgroupRoot, productSubgroupRoot.get("productSubgroupDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public List<ChTypeToProductSubgroupDTO> getChTypeToProductSubgroupList(String chType, List<String> productSubgroupList,
                                                                           List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChTypeToProductSubgroupDTO> criteria = builder.createQuery(ChTypeToProductSubgroupDTO.class);
        Root<ChTypeToProductSubgroup> chTypeToProductSubgroupRoot = criteria.from(ChTypeToProductSubgroup.class);
        Root<ChProductSubgroup> productSubgroupRoot = criteria.from(ChProductSubgroup.class);

        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("chType"), chType));
        predicates.add(builder.in(chTypeToProductSubgroupRoot.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.in(chTypeToProductSubgroupRoot.get("productSubgroup")).value(productSubgroupList));
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("productSubgroup"), productSubgroupRoot.get("productSubgroup")));
        predicates.add(builder.equal(chTypeToProductSubgroupRoot.get("origBusinessUnit"), productSubgroupRoot.get("businessUnit")));

        criteria.multiselect(chTypeToProductSubgroupRoot, productSubgroupRoot.get("productSubgroupDesc")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteria).getResultList();
    }

    public void saveUpdateChTypeToProductSubgroup(List<ChTypeToProductSubgroup> chTypeToProductSubgroupList) {
        saveOrUpdateObjects(chTypeToProductSubgroupList);
    }

    public void deleteChTypeToProductSubgroup(ChTypeToProductSubgroup chTypeToProductSubgroup) {
        deleteObject(chTypeToProductSubgroup);
    }

    public Set<String> getPersonOrApprGroupSet(List<String> assigneePersonOrApprGroups, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "approvalGroup", assigneePersonOrApprGroups));

        List<GApprGroups> approvals = queryList(GApprGroups.class, conditions);

        Set<String> apprSet = approvals.stream().map(approval -> approval.getApprovalGroup()).collect(Collectors.toSet());

        Set<String> personSet = getLoginidSet(assigneePersonOrApprGroups, businessUnit);

        apprSet.addAll(personSet);
        return apprSet;
    }

    public <T> List<T> getChToRelations(Class<T> domain, String keyField, List<String> keyList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.IN, keyField, keyList));
        List<T> relationList = queryList(domain, conditions);
        return relationList;
    }

    public Set<String> getLoginidSet(List<String> loginids, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "loginid", loginids));

        List<AcIdsBum> persons = queryList(AcIdsBum.class, conditions);
        return persons.stream().map(p -> p.getLoginid()).collect(Collectors.toSet());
    }

    public List<ChTypeRptTypeRel> getChTypeToProcessReportTypeList(String chType, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", chType));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        return queryList(ChTypeRptTypeRel.class, conditions);
    }

    public void saveUpdateChTypeToProcessReportType(ChTypeRptTypeRel chTypeRptTypeRel) {
        saveOrUpdate(chTypeRptTypeRel);
    }

    public ChTypeRptTypeRel getChTypeRptTypeRel(String chType, String chRptType, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>(3);
        conditions.add(new QueryCondition(ConditionType.EQ, "chRptType", chRptType));
        conditions.add(new QueryCondition(ConditionType.EQ, "chType", chType));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return querySingle(ChTypeRptTypeRel.class, conditions);
    }

    public void deleteChTypeToProcessReportType(ChTypeRptTypeRel chTypeRptTypeRel) {
        deleteObject(chTypeRptTypeRel);
    }

    public Boolean saveChAppr(ChAppr chAppr) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chAppr.getChsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", chAppr.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "presp", chAppr.getPresp()));
            //had to add pk because you can reject and have multiple if the same ncsn and presp now
            conditions.add(new QueryCondition(ConditionType.EQ, "chApprPk", chAppr.getChApprPk()));
            ChAppr result = querySingle(session, ChAppr.class, conditions);
            if (result != null) {
                session.flush();
                session.clear();
                chAppr.setChApprPk(result.getChApprPk());
            }
            session.saveOrUpdate(chAppr);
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

    public List<ProcessAgentEscalationChDTO> getChIdentificationRecordsOfMaximumActionDate(String chStatus, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT CI.CH_IDENTIFICATION_PK, \n");
        sql.append(" CI.CHSN, \n");
        sql.append(" CI.CH_STATUS, \n");
        sql.append(" CI.CH_TYPE, \n");
        sql.append(" CI.CHNUMBER, \n");
        sql.append(" CI.CH_WHO_RESP, \n");
        sql.append(" CI.WHO_MODIFIED, \n");
        sql.append(" CI.DATE_MODIFIED, \n");
        sql.append(" CI.NEXT_ESC_DATE,  \n");
        sql.append(" CI.LAST_ESC_LOGINID,  \n");
        sql.append(" CI.BUSINESS_UNIT, \n");
        sql.append(" CI.REVISION, \n");
        sql.append(" CIA.ACTION_DATE \n");
        sql.append(" FROM CH_IDENTIFICATION CI \n");
        sql.append("    LEFT JOIN CH_AGING CIA ON CI.CHSN = CIA.CHSN \n");
        sql.append("        AND CI.BUSINESS_UNIT = CIA.BUSINESS_UNIT \n");
        sql.append("        AND CIA.ACTION_DATE = ( SELECT MAX(B.ACTION_DATE) FROM CH_AGING B \n");
        sql.append("                    WHERE CIA.CHSN = B.CHSN AND CIA.BUSINESS_UNIT = B.BUSINESS_UNIT ) \n");
        sql.append(" WHERE CI.CH_STATUS = :chStatus AND CI.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("chStatus", chStatus);
        query.setParameter("businessUnit", businessUnit);

        List<Object[]> queryList = query.list();
        List<ProcessAgentEscalationChDTO> response = new ArrayList<>();
        queryList.forEach((element) -> {
            ProcessAgentEscalationChDTO record = new ProcessAgentEscalationChDTO(element);
            response.add(record);
        });
        return response;
    }

    public ChIdentification getChEscalationRecord(String chNumber, String chStatus, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "chnumber", chNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "chStatus", chStatus));
        ChIdentification response = querySingle(ChIdentification.class, conditions);
        return response;
    }

    public List<ChListingResultDTO> getChListingResults(String bu, List<String> buList, String assignedTo, String department, String chnumber, List<String> chTypeList,
                                                        String customer, Date dateFrom, Date dateTo, String groupBy,
                                                        String partNumber, List<String> statusList, StringBuilder sb) {
        StringBuilder sql = sb;
        if (sb == null) {
            sql = new StringBuilder(512);
        }

        sql.append("SELECT CH_IDENTIFICATION.CHNUMBER, \n");
        sql.append("CH_PRODUCT.CH_LETTER, \n");
        sql.append("CH_IDENTIFICATION.CH_STATUS, \n");
        sql.append("CH_PRODUCT.LOT_NUMBER, \n");
        sql.append("CH_PRODUCT.LINE_QTY, \n");
        sql.append("CH_PRODUCT.PART_NUMBER, \n");
        sql.append("CH_IDENTIFICATION.CH_SUMMARY,  \n");
        sql.append("G_ITEM_MASTER.PART_DESC, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_NUMBER, \n");
        sql.append("G_CUSTOMER.CUSTOMER_NAME, \n");
        sql.append("CH_IDENTIFICATION.CH_TYPE, \n");
        sql.append("CH_TYPE.TYPE_DESC \n");
        sql.append("FROM CH_IDENTIFICATION \n");
        sql.append(
                "LEFT JOIN CH_PRODUCT ON  (CH_IDENTIFICATION.CHSN=CH_PRODUCT.CHSN) AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_PRODUCT.BUSINESS_UNIT) \n");
        sql.append(
                "LEFT JOIN G_ITEM_MASTER ON  (CH_PRODUCT.PART_NUMBER=G_ITEM_MASTER.PART_NUMBER) AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:busUnitList)) \n");
        sql.append(
                "LEFT JOIN CH_TYPE ON  (CH_IDENTIFICATION.CH_TYPE=CH_TYPE.CH_TYPE) AND (CH_TYPE.TYPE_REV=CH_IDENTIFICATION.CH_TYPE_REV) AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_TYPE.BUSINESS_UNIT) \n");
        sql.append(
                "LEFT JOIN G_CUSTOMER ON  (CH_IDENTIFICATION.CUSTOMER_NUMBER=G_CUSTOMER.CUSTOMER_NUMBER) AND (G_CUSTOMER.BUSINESS_UNIT IN (:busUnitList)) \n");
        sql.append("WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :busUnit \n");
        if (dateFrom != null) {
            sql.append("AND  (CH_IDENTIFICATION.CH_DATE_CREAT >= :dateFrom) \n");
        }
        if (dateTo != null) {
            sql.append("AND (CH_IDENTIFICATION.CH_DATE_CREAT < :dateTo) \n");
        }
        sql.append("AND  (CH_IDENTIFICATION.CH_TYPE in (:chTypeList)) \n");
        if (statusList != null && !statusList.isEmpty()) {
            sql.append("AND  (CH_IDENTIFICATION.CH_STATUS in (:chStatusList)) \n");
        }
        if (StringUtils.isNotEmpty(partNumber)) {
            sql.append("AND (CH_PRODUCT.PART_NUMBER = :partNumber) \n");
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            sql.append("AND (CH_IDENTIFICATION.CHNUMBER = :chnumber) \n");
        }
        if (StringUtils.isNotEmpty(assignedTo)) {
            sql.append("AND (CH_IDENTIFICATION.CH_WHO_RESP = :assignedTo) \n");
        }
        if (StringUtils.isNotEmpty(department)) {
            sql.append(
                    "AND (CH_IDENTIFICATION.CH_WHO_RESP IN (SELECT LOGINID FROM AC_IDS_BUM WHERE AC_IDS_BUM.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT AND AC_IDS_BUM.DEPT_NUM = :assigneeDept) ) \n");
        }
        if (StringUtils.isNotEmpty(customer)) {
            sql.append("AND (CH_IDENTIFICATION.CUSTOMER_NUMBER = :customer) \n");
        }
        switch (groupBy) {
            case "chType":
                sql.append("ORDER BY CH_IDENTIFICATION.CH_TYPE, ");
                break;
            case "customer":
                sql.append("ORDER BY CH_IDENTIFICATION.CUSTOMER_NUMBER, ");
                break;
            default:
                sql.append("ORDER BY CH_PRODUCT.PART_NUMBER, ");
                break;
        }
        sql.append("CH_IDENTIFICATION.CHNUMBER, CH_PRODUCT.CH_LETTER_ORD \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", bu);
        query.setParameterList("busUnitList", buList);
        query.setParameterList("chTypeList", chTypeList);

        if (dateFrom != null) {
            query.setParameter("dateFrom", dateFrom);
        }
        if (dateTo != null) {
            query.setParameter("dateTo", dateTo);
        }
        if (statusList != null && !statusList.isEmpty()) {
            query.setParameterList("chStatusList", statusList);
        }
        if (StringUtils.isNotEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            query.setParameter("chnumber", chnumber);
        }
        if (StringUtils.isNotEmpty(assignedTo)) {
            query.setParameter("assignedTo", assignedTo);
        }
        if (StringUtils.isNotEmpty(department)) {
            query.setParameter("assigneeDept", department);
        }
        if (StringUtils.isNotEmpty(customer)) {
            query.setParameter("customer", customer);
        }

        List<Object[]> queryResponse = query.list();
        List<ChListingResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            ChListingResultDTO dto = new ChListingResultDTO();

            dto.setChnumber((String) item[0]);
            dto.setChLetter((String) item[1]);
            dto.setChStatus((String) item[2]);
            dto.setLotNumber((String) item[3]);
            dto.setLineQty((BigDecimal) item[4]);
            dto.setPartNumber((String) item[5]);
            dto.setChSummary((String) item[6]);
            dto.setPartDesc((String) item[7]);
            dto.setCustomerNumber((String) item[8]);
            dto.setCustomerName((String) item[9]);
            dto.setChType((String) item[10]);
            dto.setTypeDesc((String) item[11]);

            response.add(dto);
        }

        return response;
    }

    public List<ChToCAResultDTO> getChToCaListingResults(String busUnit, String chnumber, String location, List<String> chTypeList, StringBuilder sb) {
        StringBuilder sql = sb;
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(busUnit);
        if (sb == null) {
            sql = new StringBuilder(512);
        }

        sql.append("SELECT CH_IDENTIFICATION.CHNUMBER, \n");
        sql.append("CORRECT.CANUMBER, \n");
        sql.append("CORRECT.CA_STATUS, \n");
        sql.append("CORRECT.CA_SUMMARY, \n");
        sql.append("CH_IDENTIFICATION.CH_DATE_CREAT, \n");
        sql.append("CH_IDENTIFICATION.CH_WHO_RESP \n");
        sql.append("FROM  CH_IDENTIFICATION \n");
        sql.append("INNER JOIN CH_PRODUCT ON CH_IDENTIFICATION.CHSN = CH_PRODUCT.CHSN AND CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT \n");
        sql.append("INNER JOIN CORRECT ON CH_PRODUCT.CASN = CORRECT.CASN AND CH_PRODUCT.BUSINESS_UNIT = CORRECT.BUSINESS_UNIT \n");
        sql.append("WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :busUnit \n");
        if (chTypeList != null && !chTypeList.isEmpty()) {
            sql.append("AND CH_IDENTIFICATION.CH_TYPE IN (:chTypeList) \n");
        }
        if (StringUtils.isNotEmpty(location)) {
            sql.append("AND CH_PRODUCT.LOCATE_CODE = :location \n");
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            sql.append("AND CH_IDENTIFICATION.CHNUMBER = :chnumber \n");
        }
        sql.append("ORDER BY CH_IDENTIFICATION.CHSN ASC \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", busUnit);
        if (chTypeList != null && !chTypeList.isEmpty()) {
            query.setParameterList("chTypeList", chTypeList);
        }
        if (StringUtils.isNotEmpty(location)) {
            query.setParameter("location", location);
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            query.setParameter("chnumber", chnumber);
        }

        List<Object[]> queryResponse = query.list();
        List<ChToCAResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            ChToCAResultDTO dto = new ChToCAResultDTO();

            dto.setChnumber((String) item[0]);
            dto.setCanumber((String) item[1]);
            dto.setCaStatus((String) item[2]);
            dto.setCaSummary((String) item[3]);
            dto.setDateCreate(dateUtils.convertToBuTimeZone((Date) item[4], buTimeZoneId));
            dto.setWhoResp((String) item[5]);

            response.add(dto);
        }

        return response;
    }

    public List<ChToNcResultDTO> getChToNcListingResults(String busUnit, String chnumber, String location, List<String> chTypeList, StringBuilder sb, String buTimeZone) {
        StringBuilder sql = sb;
        if (sb == null) {
            sql = new StringBuilder(512);
        }

        sql.append("SELECT DISTINCT \n");
        sql.append("CH_IDENTIFICATION.CHSN, \n");
        sql.append("CH_IDENTIFICATION.CHNUMBER, \n");
        sql.append("NONCONFORM.NCNUMBER, \n");
        sql.append("NONCONFORM.NC_QTY_NC, \n");
        sql.append("NONCONFORM.NC_STATUS, \n");
        sql.append("NONCONFORM.NC_WHO_RESP, \n");
        sql.append("NONCONFORM.NC_SUMMARY, \n");
        sql.append("NONCONFORM.NC_DATE_CREAT \n");
        sql.append("FROM CH_IDENTIFICATION \n");
        sql.append("LEFT JOIN  CH_EVALUATION ON (CH_EVALUATION.CHSN = CH_IDENTIFICATION.CHSN) AND (CH_EVALUATION.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN CH_SERIAL_EVALUATION ON (CH_EVALUATION.CHSN = CH_SERIAL_EVALUATION.CHSN) ");
        sql.append("AND (CH_EVALUATION.BUSINESS_UNIT = CH_SERIAL_EVALUATION.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN NONCONFORM ON (CH_EVALUATION.NCSN = NONCONFORM.NCSN OR CH_SERIAL_EVALUATION.NCSN = NONCONFORM.NCSN) AND NONCONFORM.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
        if (StringUtils.isNotEmpty(location)) {
            sql.append("INNER JOIN CH_PRODUCT ON (CH_IDENTIFICATION.CHSN = CH_PRODUCT.CHSN) ");
            sql.append("AND (CH_IDENTIFICATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT) \n");
        }
        sql.append("WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND (CH_EVALUATION.NCSN IS NOT NULL OR CH_SERIAL_EVALUATION.NCSN IS NOT NULL) \n");
        if (chTypeList != null && !chTypeList.isEmpty()) {
            sql.append("AND CH_IDENTIFICATION.CH_TYPE IN (:chTypeList) \n");
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            sql.append("AND CH_IDENTIFICATION.CHNUMBER = :chnumber \n");
        }
        if (StringUtils.isNotEmpty(location)) {
            sql.append("AND CH_PRODUCT.LOCATE_CODE = :location \n");
        }
        sql.append("ORDER BY CH_IDENTIFICATION.CHSN ASC ");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", busUnit);
        if (chTypeList != null && !chTypeList.isEmpty()) {
            query.setParameterList("chTypeList", chTypeList);
        }
        if (StringUtils.isNotEmpty(location)) {
            query.setParameter("location", location);
        }
        if (StringUtils.isNotEmpty(chnumber)) {
            query.setParameter("chnumber", chnumber);
        }

        List<Object[]> queryResponse = query.list();
        List<ChToNcResultDTO> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            ChToNcResultDTO dto = new ChToNcResultDTO();

            dto.setChnumber((String) item[1]);
            dto.setNcnumber((String) item[2]);
            dto.setNcQtyNc((BigDecimal) item[3]);
            dto.setNcStatus((String) item[4]);
            dto.setWhoResp((String) item[5]);
            dto.setNcSummary((String) item[6]);
            dto.setDateCreate(dateUtils.convertToBuTimeZone((Date) item[7], buTimeZone));

            response.add(dto);
        }

        return response;
    }

    public List<ChProcessListResultDTO> getChProcessListResults(String busUnit, List<Long> chsnList, StringBuilder sb) {
        Session session = sessionFactory.getCurrentSession();
        return getChProcessListResults(session, busUnit, chsnList, sb);
    }

    public List<ChProcessListResultDTO> getChProcessListResults(Session session, String busUnit, List<Long> chsnList, StringBuilder sb) {

        StringBuilder sql = sb;
        if (sb == null) {
            sql = new StringBuilder(512);
        }

        List<ChProcessListResultDTO> response = new ArrayList<>();
        if(chsnList.size() == 0){
            return  response;
        }

        sql.append("SELECT CH_IDENTIFICATION.CHNUMBER, \n");
        sql.append("CH_IDENTIFICATION.CH_STATUS, \n");
        sql.append("CH_IDENTIFICATION.CH_DATE_CREAT, \n");
        sql.append("CH_IDENTIFICATION.CH_LOT_QTY, \n");
        sql.append("CH_IDENTIFICATION.CUSTOMER_NUMBER, \n");
        sql.append("CH_IDENTIFICATION.BUSINESS_UNIT, \n");
        sql.append("CH_PRODUCT.PART_NUMBER \n");
        sql.append("FROM CH_IDENTIFICATION \n");
        sql.append("LEFT JOIN CH_PRODUCT ON CH_PRODUCT.CHSN = CH_IDENTIFICATION.CHSN AND CH_PRODUCT.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT \n");
        sql.append("WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND CH_IDENTIFICATION.CHSN IN ( :chList ) \n");
        sql.append("ORDER BY CH_IDENTIFICATION.CHSN ");

        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", busUnit);
        query.setParameterList("chList", chsnList);


        List<Object[]> queryResponse = query.list();

        for (Object[] item : queryResponse) {
            ChProcessListResultDTO dto = new ChProcessListResultDTO();

            dto.setChnumber((String) item[0]);
            dto.setChStatus((String) item[1]);
            dto.setDateCreate((Date) item[2]);
            dto.setChLotQty((BigDecimal) item[3]);
            dto.setCustomerNumber((String) item[4]);
            dto.setBusinessUnit((String) item[5]);
            dto.setPartNumber((String) item[6]);

            response.add(dto);
        }
        return response;
    }

    public List<Pair<String,String>> getTypeReportLists(List<String> buList) {
        StringBuilder sql = new StringBuilder(512);

        sql.append("SELECT T.CH_TYPE, RPT.CH_RPT_TYPE \n");
        sql.append("FROM CH_TYPE_RPT_TYPE_REL REL \n");
        sql.append("INNER JOIN CH_TYPE T ON REL.CH_TYPE = T.CH_TYPE AND REL.BUSINESS_UNIT = T.BUSINESS_UNIT ");
        sql.append("  AND T.TYPE_REV = (SELECT MAX(TYPE_REV) FROM CH_TYPE T2 WHERE T2.CH_TYPE = T.CH_TYPE AND T2.BUSINESS_UNIT = T.BUSINESS_UNIT) \n");
        sql.append("INNER JOIN CH_PROCESS_REPORT RPT ON RPT.CH_RPT_TYPE = REL.CH_RPT_TYPE AND RPT.BUSINESS_UNIT = REL.ORIG_BUSINESS_UNIT \n");
        sql.append("WHERE T.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("ORDER BY T.CH_TYPE, RPT.CH_RPT_TYPE_ORDER, RPT.CH_RPT_TYPE \n");

        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("buList", buList);

        List<Object[]> queryResponse = query.list();

        List<Pair<String,String>> response = new ArrayList<>();
        for (Object[] item : queryResponse) {
            String chType = (String)item[0];
            String rptType = (String)item[1];
            Pair<String,String> pair = new Pair<>(chType, rptType);
            response.add(pair);
        }

        return response;
    }

    private List<ChProductDTO> convertToChProductDTO(List<Object[]> queryResponse) {

        List<ChProductDTO> response = new ArrayList<>();

        if (queryResponse != null && !queryResponse.isEmpty()) {
            for (Object[] item : queryResponse) {
                ChProductDTO dto = new ChProductDTO();
                int i = 0;

                dto.setChProductPk(((BigDecimal) item[i++]).longValue());
                dto.setChsn(((BigDecimal) item[i++]).longValue());
                dto.setChLetter((String) item[i++]);
                dto.setLineQty((BigDecimal) item[i++]);
                dto.setWorkOrder((String) item[i++]);
                dto.setPartNumber((String) item[i++]);
                dto.setPartDescription((String) item[i++]);
                dto.setDeviceType((String) item[i++]);
                if (item[i] != null) {
                    dto.setCasn(((BigDecimal) item[i]).longValue());
                }
                i++;
                dto.setCanumber((String) item[i++]);
                dto.setCaStatus((String) item[i++]);
                dto.setManufactureSite((String) item[i++]);
                dto.setLocateCode((String) item[i++]);
                dto.setWorkSupervisor((String) item[i++]);
                dto.setProductModelNum((String) item[i++]);
                dto.setLotNumber((String) item[i++]);
                dto.setSerialNum((String) item[i++]);
                dto.setOther((String) item[i++]);
                dto.setSupplierPartNumber((String) item[i++]);
                dto.setMfgPartNumber((String) item[i++]);
                dto.setContract((String) item[i++]);
                dto.setProject((String) item[i++]);
                dto.setReturnAuthNumber((String) item[i++]);
                dto.setToBeReturned((String) item[i++]);
                dto.setDateExpectReturn((Date) item[i++]);
                dto.setDateActualReturn((Date) item[i++]);
                dto.setOrgSalesOrderNumber((String) item[i++]);
                dto.setOrgSalesLineItemNumber((String) item[i++]);
                dto.setInvoiceDocNumber((String) item[i++]);
                dto.setCustomerQarNumber((String) item[i++]);
                if (item[i] != null) {
                    dto.setValue((BigDecimal) item[i]);
                }
                i++;
                if (item[i] != null) {
                    dto.setQuantityShipped(((BigDecimal) item[i]).longValue());
                }
                i++;
                dto.setRevision(((BigDecimal) item[i++]).longValue());
                dto.setWhoModified((String) item[i++]);
                dto.setDateModified((Date) item[i++]);
                if (item[i] != null) {
                    dto.setProductMtsn(((BigDecimal) item[i]).longValue());
                }
                i++;

                response.add(dto);
            }
        }
        return response;
    }

    public List<ChProductDTO> getChProductReportData(Session session, long chsn, String busUnit, List<String> buList) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT CH_PRODUCT.CH_PRODUCT_PK, \n");
        sql.append("CH_PRODUCT.CHSN, \n");
        sql.append("CH_PRODUCT.CH_LETTER, \n");
        sql.append("CH_PRODUCT.LINE_QTY, \n");
        sql.append("CH_PRODUCT.WORK_ORDER, \n");
        sql.append("CH_PRODUCT.PART_NUMBER, \n");
        sql.append("ITEM_MASTER.PART_DESC, \n");
        sql.append("CH_PRODUCT.DEVICE_TYPE, \n");
        sql.append("CH_PRODUCT.CASN, \n");
        sql.append("CORRECT.CANUMBER, \n");
        sql.append("CORRECT.CA_STATUS, \n");
        sql.append("CH_PRODUCT.MANUFACTURE_SITE, \n");
        sql.append("CH_PRODUCT.LOCATE_CODE, \n");
        sql.append("CH_PRODUCT.WORK_SUPERVISOR, \n");
        sql.append("CH_PRODUCT.PRODUCT_MODEL_NUM, \n");
        sql.append("CH_PRODUCT.LOT_NUMBER, \n");
        sql.append("CH_PRODUCT.SERIAL_NUMBER, \n");
        sql.append("CH_PRODUCT.OTHER, \n");
        sql.append("CH_PRODUCT.SUPPLIER_PART_NUMBER, \n");
        sql.append("CH_PRODUCT.MFG_PART_NUMBER, \n");
        sql.append("CH_PRODUCT_STD.CONTRACT, \n");
        sql.append("CH_PRODUCT_STD.PROJECT, \n");
        sql.append("CH_PRODUCT_STD.RETURN_AUTH_NUMBER, \n");
        sql.append("CH_PRODUCT.TO_BE_RETURNED, \n");
        sql.append("CH_PRODUCT.DATE_EXPECT_RETURN, \n");
        sql.append("CH_PRODUCT.DATE_ACTUAL_RETURN, \n");
        sql.append("CH_PRODUCT_STD.ORG_SALES_ORDER_NUMBER, \n");
        sql.append("CH_PRODUCT_STD.ORG_SALES_LINE_ITEM_NUMBER, \n");
        sql.append("CH_PRODUCT_STD.INVOICE_DOC_NUMBER, \n");
        sql.append("CH_PRODUCT_STD.CUSTOMER_QAR_NUMBER, \n");
        sql.append("CH_PRODUCT_STD.VALUE, \n");
        sql.append("CH_PRODUCT_STD.QUANTITY_SHIPPED, \n");
        sql.append("CH_PRODUCT.REVISION, \n");
        sql.append("CH_PRODUCT.WHO_MODIFIED, \n");
        sql.append("CH_PRODUCT.DATE_MODIFIED, \n");
        sql.append("CH_PRODUCT.PRODUCT_MTSN \n");
        sql.append("FROM CH_PRODUCT \n");
        sql.append("LEFT JOIN CH_PRODUCT_STD ON CH_PRODUCT_STD.CHSN = CH_PRODUCT.CHSN AND CH_PRODUCT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER ");
        sql.append(" AND CH_PRODUCT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = CH_PRODUCT.PART_NUMBER AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append("LEFT JOIN CORRECT ON CORRECT.CASN = CH_PRODUCT.CASN AND CORRECT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT \n");
        sql.append("WHERE CH_PRODUCT.BUSINESS_UNIT = :busUnit \n");
        sql.append("AND CH_PRODUCT.CHSN = :chsn \n");
        sql.append("ORDER BY CH_LETTER_ORD, CH_LETTER \n");

        logger.debug(sql.toString());

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("chsn", chsn);
        query.setParameter("busUnit", busUnit);
        query.setParameterList("buList", buList);

        List<Object[]> queryResponse = query.list();

        List<ChProductDTO> response = convertToChProductDTO(queryResponse);

        return response;
    }

    public List<ChParetoReportResultDTO> getChParetoResult(ChListingReportRequestDTO request, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        String sql = prepareChParetoResultSql(request);
        NativeQuery query = session.createNativeQuery(sql);

        query.setParameter("businessUnit", request.getBusinessUnit());
        if(sql.contains(":businessUnitList")) {
            query.setParameterList("businessUnitList", businessUnitList);
        }
        query.setParameterList("chTypeList", request.getChTypeList());

        if (request.getDateFrom() != null) {
            query.setParameter("dateFrom", request.getDateFrom());
        }
        if (request.getDateTo() != null) {
            query.setParameter("dateTo", request.getDateTo());
        }
        if (request.getStatusList() != null && !request.getStatusList().isEmpty()) {
            query.setParameterList("chStatusList", request.getStatusList());
        }
        if (StringUtils.isNotEmpty(request.getPartNumber())) {
            query.setParameter("partNumber", request.getPartNumber());
        }
        if (StringUtils.isNotEmpty(request.getChnumber())) {
            query.setParameter("chnumber", request.getChnumber());
        }
        if (StringUtils.isNotEmpty(request.getAssignedTo())) {
            query.setParameter("assignedTo", request.getAssignedTo());
        }
        if (StringUtils.isNotEmpty(request.getDepartment())) {
            query.setParameter("assigneeDept", request.getDepartment());
        }
        if (StringUtils.isNotEmpty(request.getCustomer())) {
            query.setParameter("customer", request.getCustomer());
        }

        List<Object[]> queryResponse = query.list();
        List<ChParetoReportResultDTO> resultList = new ArrayList<>();

        for (Object[] item : queryResponse) {
            resultList.add(new ChParetoReportResultDTO(item));
        }

        return resultList;
    }

    public String prepareChParetoResultSql(ChListingReportRequestDTO request) {
        StringBuilder sb = new StringBuilder(2048);
        StringBuilder order = new StringBuilder(1024);
        StringBuilder group = new StringBuilder(1024);
        switch(request.getGroupBy()) {
            case "partNumber":
                sb.append("SELECT CH_PRODUCT.PART_NUMBER, G_ITEM_MASTER.PART_DESC, " +
                        "CH_IDENTIFICATION.BUSINESS_UNIT, count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_PRODUCT ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_PRODUCT.CHSN) " +
                        "AND " +
                        "(CH_IDENTIFICATION.BUSINESS_UNIT=CH_PRODUCT.BUSINESS_UNIT) " +
                        "LEFT JOIN G_ITEM_MASTER ON " +
                        "(CH_PRODUCT.PART_NUMBER=G_ITEM_MASTER.PART_NUMBER) " +
                        "AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))");
                group.append(" GROUP BY CH_PRODUCT.PART_NUMBER, G_ITEM_MASTER.PART_DESC, ");
                group.append(" CH_IDENTIFICATION.BUSINESS_UNIT ");
                order.append(" ORDER BY CHSNCount DESC, CH_PRODUCT.PART_NUMBER ");
                break;
            case "causeCode":
                sb.append(" SELECT CH_CCA.CAUSE_CODE, " +
                        "G_CAUSE_CODES.CAUSE_LONG_DESC,CH_IDENTIFICATION.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_CCA ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_CCA.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT = CH_CCA.BUSINESS_UNIT) " +
                        "LEFT JOIN G_CAUSE_CODES ON " +
                        "(CH_CCA.CAUSE_CODE=G_CAUSE_CODES.CAUSE_CODE) " +
                        "AND (G_CAUSE_CODES.BUSINESS_UNIT IN (:businessUnitList))");
                group.append(" GROUP BY CH_CCA.CAUSE_CODE, G_CAUSE_CODES.CAUSE_LONG_DESC, CH_IDENTIFICATION.BUSINESS_UNIT ");
                order.append(" ORDER BY CHSNCount DESC, CH_CCA.CAUSE_CODE ");
                break;
            case "project":
                sb.append("SELECT CH_PRODUCT_STD.PROJECT, CH_IDENTIFICATION.BUSINESS_UNIT, count(*) " +
                        "as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_PRODUCT_STD ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_PRODUCT_STD.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_PRODUCT_STD.BUSINESS_UNIT) ");
                group.append(" GROUP BY CH_PRODUCT_STD.PROJECT, CH_IDENTIFICATION.BUSINESS_UNIT ");
                order.append(" ORDER BY CHSNCount DESC, CH_PRODUCT_STD.PROJECT ");
                break;
            case "contract":
                sb.append("SELECT CH_PRODUCT_STD.CONTRACT, CH_IDENTIFICATION.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_PRODUCT_STD ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_PRODUCT_STD.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_PRODUCT_STD.BUSINESS_UNIT) ");
                group.append(" GROUP BY CH_PRODUCT_STD.CONTRACT, CH_IDENTIFICATION.BUSINESS_UNIT ");
                order.append(" ORDER BY CHSNCount DESC, CH_PRODUCT_STD.CONTRACT ");
                break;
            case "productGroup":
                sb.append("SELECT CH_COMPLAINT_STD.PRODUCT_GROUP, " +
                        "CH_IDENTIFICATION.BUSINESS_UNIT, count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_COMPLAINT_STD ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_COMPLAINT_STD.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_COMPLAINT_STD.BUSINESS_UNIT) ");
                group.append(" GROUP BY CH_COMPLAINT_STD.PRODUCT_GROUP, CH_IDENTIFICATION.BUSINESS_UNIT ");
                group.append(" ORDER BY CHSNCount DESC, CH_COMPLAINT_STD.PRODUCT_GROUP ");
                break;
            case "productSubgroup":
                sb.append("SELECT CH_COMPLAINT_STD.PRODUCT_SUB_GROUP, " +
                        "CH_IDENTIFICATION.BUSINESS_UNIT, count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_COMPLAINT_STD ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_COMPLAINT_STD.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_COMPLAINT_STD.BUSINESS_UNIT) ");
                group.append(" GROUP BY CH_COMPLAINT_STD.PRODUCT_SUB_GROUP, CH_IDENTIFICATION.BUSINESS_UNIT");
                order.append(" ORDER BY CHSNCount DESC, CH_COMPLAINT_STD.PRODUCT_SUB_GROUP ");
                break;
            case "complaintCode":
                //this one is completely different case
                return getComplaintCodeSqlForParetoReport(request);
            case "conclusionCode":
                sb.append("SELECT CH_CONCLUSION_POPUP.CONCLUSION_CODE,CH_IDENTIFICATION.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_CONCLUSION_POPUP ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_CONCLUSION_POPUP.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_CONCLUSION_POPUP.BUSINESS_UNIT) ");
                group.append(" GROUP BY CH_CONCLUSION_POPUP.CONCLUSION_CODE, CH_IDENTIFICATION.BUSINESS_UNIT ");
                order.append(" ORDER BY CHSNCount DESC, CH_CONCLUSION_POPUP.CONCLUSION_CODE ");
                break;
            case "resultCode":
                sb.append("SELECT CH_CONCLUSION_POPUP.RESULT_CODE,CH_IDENTIFICATION.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_CONCLUSION_POPUP ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_CONCLUSION_POPUP.CHSN) " +
                        " AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_CONCLUSION_POPUP.BUSINESS_UNIT) ");
                group.append("GROUP BY CH_CONCLUSION_POPUP.RESULT_CODE, CH_IDENTIFICATION.BUSINESS_UNIT");
                order.append(" ORDER BY CHSNCount DESC, CH_CONCLUSION_POPUP.RESULT_CODE ");
                break;
            case "customer":
                sb.append(" SELECT CH_IDENTIFICATION.CUSTOMER_NUMBER, " +
                        "G_CUSTOMER.CUSTOMER_NAME,CH_IDENTIFICATION.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount FROM " +
                        "CH_IDENTIFICATION LEFT JOIN G_CUSTOMER ON (CH_IDENTIFICATION.CUSTOMER_NUMBER=G_CUSTOMER.CUSTOMER_NUMBER) " +
                        "AND (G_CUSTOMER.BUSINESS_UNIT IN (:businessUnitList)) ");
                group.append("GROUP BY CH_IDENTIFICATION.CUSTOMER_NUMBER, G_CUSTOMER.CUSTOMER_NAME, " +
                        "CH_IDENTIFICATION.BUSINESS_UNIT");
                order.append(" ORDER BY CHSNCount DESC, CH_IDENTIFICATION.CUSTOMER_NUMBER ");
                break;
            case "complaintCodeUpperPart":
                sb.append("SELECT tem.COMPLAINT_CODE, tem.COMPLAINT_DESC, tem.BUSINESS_UNIT, " +
                        "count(*) as CHSNCount From (SELECT CH_COMPLAINT.COMPLAINT_CODE,G_COMPLAINT_CODE.COMPLAINT_DESC," +
                        "CH_IDENTIFICATION.BUSINESS_UNIT FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_COMPLAINT ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_COMPLAINT.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_COMPLAINT.BUSINESS_UNIT) " +
                        "LEFT JOIN G_COMPLAINT_CODE ON (CH_COMPLAINT.COMPLAINT_CODE=G_COMPLAINT_CODE.COMPLAINT_CODE) " +
                        "AND (G_COMPLAINT_CODE.BUSINESS_UNIT IN (:businessUnitList)) ");
                break;
            case "complaintCodeLowerPart":
                sb.append("SELECT CH_EVALUATION.COMPLAINT_CODE,G_COMPLAINT_CODE.COMPLAINT_DESC," +
                        "CH_IDENTIFICATION.BUSINESS_UNIT FROM " +
                        "CH_IDENTIFICATION LEFT JOIN CH_EVALUATION ON " +
                        "(CH_IDENTIFICATION.CHSN=CH_EVALUATION.CHSN) " +
                        "AND (CH_IDENTIFICATION.BUSINESS_UNIT=CH_EVALUATION.BUSINESS_UNIT) " +
                        "LEFT JOIN G_COMPLAINT_CODE ON (CH_EVALUATION.COMPLAINT_CODE=G_COMPLAINT_CODE.COMPLAINT_CODE)\n" +
                        "AND (G_COMPLAINT_CODE.BUSINESS_UNIT IN (:businessUnitList)) ");
                break;
            default:
                break;
        }
        sb.append(" WHERE CH_IDENTIFICATION.BUSINESS_UNIT = :businessUnit ");
        sb.append(" AND (CH_IDENTIFICATION.CH_TYPE in( :chTypeList) )");
        if("complaintCodeUpperPart".equals(request.getGroupBy()) || "complaintCodeLowerPart".equals(request.getGroupBy()) ) {
            sb.append(" AND CH_IDENTIFICATION.CH_TYPE IN (SELECT CH_TYPE FROM CH_TYPE " +
                    "WHERE CH_TYPE.ACTIVATE_WC = activateWC " +
                    "AND CH_TYPE.TYPE_REV = CH_IDENTIFICATION.CH_TYPE_REV) ");
        }

        if (request.getDateFrom() != null) {
            sb.append("AND (CH_IDENTIFICATION.CH_DATE_CREAT >= :dateFrom ) ");
        }
        if (request.getDateTo() != null) {
            sb.append(" AND (CH_IDENTIFICATION.CH_DATE_CREAT <= :dateTo) ");
        }
        if(StringUtils.isNotEmpty(request.getChnumber())) {
            sb.append("AND (CH_IDENTIFICATION.CHNUMBER = :chnumber) ");
        }
        if (StringUtils.isNotEmpty(request.getPartNumber())) {
            sb.append(" AND (CH_PRODUCT.PART_NUMBER = :partNumber) ");
        }
        if (StringUtils.isNotEmpty(request.getAssignedTo())) {
            sb.append(" AND (CH_IDENTIFICATION.CH_WHO_RESP = :assignedTo) ");
        }
        if(StringUtils.isNotEmpty(request.getDepartment())) {
            sb.append(" AND (CH_IDENTIFICATION.CH_DEPT_RESP = :assigneeDept) ");
        }
        if(StringUtils.isNotEmpty(request.getCustomer())) {
            sb.append("AND (CH_IDENTIFICATION.CUSTOMER_NUMBER = :customer) ");
        }


        if (request.getStatusList() != null && !request.getStatusList().isEmpty()) {
            sb.append(" AND (CH_IDENTIFICATION.CH_STATUS in ( :chStatusList )) ");
        }
        sb.append(group).append(order);
        return sb.toString();
    }

    private String getComplaintCodeSqlForParetoReport(ChListingReportRequestDTO request) {
        request.setGroupBy("complaintCodeUpperPart");
        String upperPart = prepareChParetoResultSql(request);
        upperPart = upperPart.replace("activateWC", "'T'");
        request.setGroupBy("complaintCodeLowerPart");
        String lowerPart = prepareChParetoResultSql(request);
        lowerPart = lowerPart.replace("activateWC", "'F'");
        StringBuilder sql = new StringBuilder(2048);
        sql.append(upperPart).append(" UNION ALL ").append(lowerPart);
        sql.append(") tem ");
        sql.append(" GROUP BY COMPLAINT_CODE, COMPLAINT_DESC, BUSINESS_UNIT ");
        sql.append(" ORDER BY CHSNCount DESC, COMPLAINT_CODE ");
        request.setGroupBy("complaintCode");
        return sql.toString();
    }

    public ChProduct getChProduct(Long chsn, String chLetter, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChProduct> criteria = builder.createQuery(ChProduct.class);
        Root<ChProduct> root = criteria.from(ChProduct.class);
        criteria.select(root).where(builder.equal(root.get("chsn"), chsn),
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("chLetter"), chLetter));
        return (ChProduct) session.createQuery(criteria).uniqueResult();
    }

    public List<ChSerialMaster> getChSerialMasters(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ChSerialMaster> result = queryList(ChSerialMaster.class, conditions, session);
        return result;
    }

    public List<ChSerialProduct> getChSerialProductListForValidation(long chsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ChSerialProduct> chSerialMasterList = queryList(ChSerialProduct.class, conditions, session);
        return chSerialMasterList;

    }

    public List<ChSerialEvaluation> getChSerialEvaluationPerNcsn(Session session, long ncsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", ncsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<ChSerialEvaluation> record = queryList(ChSerialEvaluation.class, conditions, session);
        return record;
    }

    public <T> List<T> getChTypeRelData(List<String> valueList, List<String> businessUnitList, String fieldName, Class<T> className) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, fieldName, valueList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(className, conditions);
    }
}
