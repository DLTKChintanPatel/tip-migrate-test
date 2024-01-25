/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.dto.GtMasterHistRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository("GtMasterHistDAO")
@Transactional
public class GtMasterHistDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;
 public List<GtMasterHist> getGtMasterHist(List<String> businessUnits, GtMasterHistRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "stockRoom", req.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", req.getStockRoom()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "category", req.getCategory()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "category", req.getCategory()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCertificateNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "certificateNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "certificateNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getGaugeIdentity())) {
            if (req.getGaugeIdentity().contains("%") || req.getGaugeIdentity().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gaugeIdentity", req.getGaugeIdentity()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gaugeIdentity", req.getGaugeIdentity()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            if (req.getToolNum().contains("%") || req.getLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "location", req.getLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumDesc())) {
            if (req.getToolNumDesc().contains("%") || req.getToolNumDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumDesc", req.getToolNumDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumDesc", req.getToolNumDesc()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getManufacturer())) {
            if (req.getManufacturer().contains("%") || req.getManufacturer().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturer", req.getManufacturer()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", req.getManufacturer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getManufacturerSn())) {
            if (req.getManufacturerSn().contains("%") || req.getManufacturerSn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturerSn", req.getManufacturerSn()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturerSn", req.getManufacturerSn()));
            }
        }
        if (req.getFrequency() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "frequency", req.getFrequency()));
        }
        if (!StringHelper.isNullorEmpty(req.getFrequencyType())) {
            if (req.getFrequencyType().contains("%") || req.getFrequencyType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "frequencyType", req.getFrequencyType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "frequencyType", req.getFrequencyType()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAssociatedTo())) {
            if (req.getAssociatedTo().contains("%") || req.getAssociatedTo().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "associatedTo", req.getAssociatedTo()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "associatedTo", req.getAssociatedTo()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "commRefNum", req.getCommRefNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", req.getCommRefNum()));
            }
        }
        if (req.getCalUses() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "calUses", req.getCalUses()));
        }
        if (!StringHelper.isNullorEmpty(req.getStatusCodeLogin())) {
            if (req.getStatusCodeLogin().contains("%") || req.getStatusCodeLogin().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "statusCodeLogin", req.getStatusCodeLogin()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "statusCodeLogin", req.getStatusCodeLogin()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCmsNumber())) {
            if (req.getToolNum().contains("%") || req.getCmsNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "cmsNumber", req.getCmsNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "cmsNumber", req.getCmsNumber()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLocationCmnts())) {
            if (req.getLocationCmnts().contains("%") || req.getLocationCmnts().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "locationCmnts", req.getLocationCmnts()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "locationCmnts", req.getLocationCmnts()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEnvironmentNum())) {
            if (req.getEnvironmentNum().contains("%") || req.getEnvironmentNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "environmentNum", req.getEnvironmentNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "environmentNum", req.getEnvironmentNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalStandard())) {
            if (req.getCalStandard().contains("%") || req.getCalStandard().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStandard", req.getCalStandard()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStandard", req.getCalStandard()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getDelinqNoticeSent())) {
            if (req.getDelinqNoticeSent().contains("%") || req.getDelinqNoticeSent().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "delinqNoticeSent", req.getDelinqNoticeSent()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "delinqNoticeSent", req.getDelinqNoticeSent()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalStatus())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStatus", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStatus", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUseAsTstStation())) {
            if (req.getUseAsTstStation().contains("%") || req.getUseAsTstStation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "useAsTstStation", req.getUseAsTstStation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "useAsTstStation", req.getUseAsTstStation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            if (req.getRStatus().contains("%") || req.getRStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "RStatus", req.getRStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRStatus()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUseAsFreqAdj())) {
            if (req.getUseAsFreqAdj().contains("%") || req.getUseAsFreqAdj().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "useAsFreqAdj", req.getUseAsFreqAdj()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "useAsFreqAdj", req.getUseAsFreqAdj()));
            }
        }
        if (req.getAttachmentGrp() != 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "attachmentGrp", req.getAttachmentGrp()));
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if (req.getToolLimitationAttachGrp() != 0) {
            conditions.add(new QueryCondition(ConditionType.EQ, "toolLimitationAttachGrp", req.getToolLimitationAttachGrp()));
        }
        if (!StringHelper.isNullorEmpty(req.getPmStatus())) {
            if (req.getPmStatus().contains("%") || req.getPmStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "pmStatus", req.getPmStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "pmStatus", req.getPmStatus()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getInvLastAccounted())) {
            if (req.getInvLastAccounted().contains("%") || req.getInvLastAccounted().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "invLastAccounted", req.getInvLastAccounted()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "invLastAccounted", req.getInvLastAccounted()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRecalcCalDue())) {
            if (req.getRecalcCalDue().contains("%") || req.getRecalcCalDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "recalcCalDue", req.getRecalcCalDue()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "recalcCalDue", req.getRecalcCalDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", req.getSkillLevel()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUidConfirmed())) {
            if (req.getUidConfirmed().contains("%") || req.getUidConfirmed().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "uidConfirmed", req.getUidConfirmed()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "uidConfirmed", req.getUidConfirmed()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolCriticalityCode())) {
            if (req.getToolCriticalityCode().contains("%") || req.getToolCriticalityCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolCriticalityCode", req.getToolCriticalityCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolCriticalityCode", req.getToolCriticalityCode()));
            }
        }
        if (req.getPriority() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "priority", req.getPriority()));
        }
         if (req.getGtMasterPk() != null) {
             conditions.add(new QueryCondition(ConditionType.EQ, "gtMasterPk", req.getGtMasterPk()));
        }

        List<GtMasterHist> list = queryList(GtMasterHist.class, conditions);
        return list;
    }
    
    public GtMasterHist getGtMasterHist(List<String> businessUnits, String toolNum) {

        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));

    
        GtMasterHist gtMasterHist = querySingle(GtMasterHist.class, conditions);
        return gtMasterHist;
    }
    
    
    
    public void saveOrUpdate(GtMasterHist gtMasterHist, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtMasterHist );
            } else {
                session.update(gtMasterHist);
            }
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }
}
