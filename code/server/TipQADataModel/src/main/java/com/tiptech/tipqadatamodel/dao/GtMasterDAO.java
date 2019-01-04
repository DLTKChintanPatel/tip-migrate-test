/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository("GtMasterDAO")
@Transactional
public class GtMasterDAO extends BaseDAO {
   
    public List<GtMaster> getGtMaster(List<String> businessUnits, GtMasterRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("toolNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("toolNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("stockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("stockRoom", req.getStockRoom()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                cr.add(Restrictions.like("category", req.getCategory()));
            } else {
                cr.add(Restrictions.eq("category", req.getCategory()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCertificateNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                cr.add(Restrictions.like("certificateNum", req.getToolNum()));
            } else {
                cr.add(Restrictions.eq("certificateNum", req.getToolNum()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getGaugeIdentity())) {
            if (req.getGaugeIdentity().contains("%") || req.getGaugeIdentity().contains("_")) {
                cr.add(Restrictions.like("gaugeIdentity", req.getGaugeIdentity()));
            } else {
                cr.add(Restrictions.eq("gaugeIdentity", req.getGaugeIdentity()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLocation())) {
            if (req.getToolNum().contains("%") || req.getLocation().contains("_")) {
                cr.add(Restrictions.like("location", req.getLocation()));
            } else {
                cr.add(Restrictions.eq("location", req.getLocation()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumDesc())) {
            if (req.getToolNumDesc().contains("%") || req.getToolNumDesc().contains("_")) {
                cr.add(Restrictions.like("toolNumDesc", req.getToolNumDesc()));
            } else {
                cr.add(Restrictions.eq("toolNumDesc", req.getToolNumDesc()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getManufacturer())) {
            if (req.getManufacturer().contains("%") || req.getManufacturer().contains("_")) {
                cr.add(Restrictions.like("manufacturer", req.getManufacturer()));
            } else {
                cr.add(Restrictions.eq("manufacturer", req.getManufacturer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getManufacturerSn())) {
            if (req.getManufacturerSn().contains("%") || req.getManufacturerSn().contains("_")) {
                cr.add(Restrictions.like("manufacturerSn", req.getManufacturerSn()));
            } else {
                cr.add(Restrictions.eq("manufacturerSn", req.getManufacturerSn()));
            }

            if (req.getFrequency() != 0) {
                cr.add(Restrictions.eq("frequency", req.getFrequency()));

            }
            if (!StringHelper.isNullorEmpty(req.getFrequencyType())) {
                if (req.getFrequencyType().contains("%") || req.getFrequencyType().contains("_")) {
                    cr.add(Restrictions.like("frequencyType", req.getFrequencyType()));
                } else {
                    cr.add(Restrictions.eq("frequencyType", req.getFrequencyType()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getAssociatedTo())) {
                if (req.getAssociatedTo().contains("%") || req.getAssociatedTo().contains("_")) {
                    cr.add(Restrictions.like("associatedTo", req.getAssociatedTo()));
                } else {
                    cr.add(Restrictions.eq("associatedTo", req.getFrequencyType()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getCommRefNum())) {
                if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                    cr.add(Restrictions.like("commRefNum", req.getCommRefNum()));
                } else {
                    cr.add(Restrictions.eq("commRefNum", req.getCommRefNum()));
                }
            }
            if (req.getCalUses() != 0) {
                cr.add(Restrictions.eq("calUses", req.getCalUses()));

            }
            if (!StringHelper.isNullorEmpty(req.getStatusCodeLogin())) {
                if (req.getStatusCodeLogin().contains("%") || req.getStatusCodeLogin().contains("_")) {
                    cr.add(Restrictions.like("statusCodeLogin", req.getStatusCodeLogin()));
                } else {
                    cr.add(Restrictions.eq("statusCodeLogin", req.getStatusCodeLogin()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getCmsNumber())) {
                if (req.getToolNum().contains("%") || req.getCmsNumber().contains("_")) {
                    cr.add(Restrictions.like("cmsNumber", req.getCmsNumber()));
                } else {
                    cr.add(Restrictions.eq("cmsNumber", req.getCmsNumber()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getLocationCmnts())) {
                if (req.getLocationCmnts().contains("%") || req.getLocationCmnts().contains("_")) {
                    cr.add(Restrictions.like("locationCmnts", req.getLocationCmnts()));
                } else {
                    cr.add(Restrictions.eq("locationCmnts", req.getLocationCmnts()));
                }

            }
            if (!StringHelper.isNullorEmpty(req.getToolNum())) {
                if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                    cr.add(Restrictions.like("environmentNum", req.getToolNum()));
                } else {
                    cr.add(Restrictions.eq("environmentNum", req.getToolNum()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getCalStandard())) {
                if (req.getCalStandard().contains("%") || req.getCalStandard().contains("_")) {
                    cr.add(Restrictions.like("calStandard", req.getCalStandard()));
                } else {
                    cr.add(Restrictions.eq("calStandard", req.getCalStandard()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getDelinqNoticeSent())) {
                if (req.getDelinqNoticeSent().contains("%") || req.getDelinqNoticeSent().contains("_")) {
                    cr.add(Restrictions.like("todelinqNoticeSentolNum", req.getDelinqNoticeSent()));
                } else {
                    cr.add(Restrictions.eq("delinqNoticeSent", req.getDelinqNoticeSent()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getCalStatus())) {
                if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                    cr.add(Restrictions.like("calStatus", req.getToolNum()));
                } else {
                    cr.add(Restrictions.eq("calStatus", req.getToolNum()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getUseAsTstStation())) {
                if (req.getUseAsTstStation().contains("%") || req.getUseAsTstStation().contains("_")) {
                    cr.add(Restrictions.like("useAsTstStation", req.getUseAsTstStation()));
                } else {
                    cr.add(Restrictions.eq("useAsTstStation", req.getUseAsTstStation()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getRStatus())) {
                if (req.getRStatus().contains("%") || req.getRStatus().contains("_")) {
                    cr.add(Restrictions.like("RStatus", req.getRStatus()));
                } else {
                    cr.add(Restrictions.eq("RStatus", req.getRStatus()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getUseAsFreqAdj())) {
                if (req.getUseAsFreqAdj().contains("%") || req.getUseAsFreqAdj().contains("_")) {
                    cr.add(Restrictions.like("useAsFreqAdj", req.getUseAsFreqAdj()));
                } else {
                    cr.add(Restrictions.eq("useAsFreqAdj", req.getUseAsFreqAdj()));
                }
            }
            if (req.getAttachmentGrp() != 0) {
                cr.add(Restrictions.eq("attachmentGrp", req.getAttachmentGrp()));

            }

            cr.add(Restrictions.in("businessUnit", businessUnits));

            if (req.getToolLimitationAttachGrp() != 0) {
                cr.add(Restrictions.eq("toolLimitationAttachGrp", req.getToolLimitationAttachGrp()));

            }

            if (!StringHelper.isNullorEmpty(req.getPmStatus())) {
                if (req.getPmStatus().contains("%") || req.getPmStatus().contains("_")) {
                    cr.add(Restrictions.like("pmStatus", req.getPmStatus()));
                } else {
                    cr.add(Restrictions.eq("pmStatus", req.getPmStatus()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getInvLastAccounted())) {
                if (req.getInvLastAccounted().contains("%") || req.getInvLastAccounted().contains("_")) {
                    cr.add(Restrictions.like("invLastAccounted", req.getInvLastAccounted()));
                } else {
                    cr.add(Restrictions.eq("invLastAccounted", req.getInvLastAccounted()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getRecalcCalDue())) {
                if (req.getRecalcCalDue().contains("%") || req.getRecalcCalDue().contains("_")) {
                    cr.add(Restrictions.like("recalcCalDue", req.getRecalcCalDue()));
                } else {
                    cr.add(Restrictions.eq("recalcCalDue", req.getRecalcCalDue()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
                if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                    cr.add(Restrictions.like("skillLevel", req.getSkillLevel()));
                } else {
                    cr.add(Restrictions.eq("skillLevel", req.getSkillLevel()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getUidConfirmed())) {
                if (req.getUidConfirmed().contains("%") || req.getUidConfirmed().contains("_")) {
                    cr.add(Restrictions.like("uidConfirmed", req.getUidConfirmed()));
                } else {
                    cr.add(Restrictions.eq("uidConfirmed", req.getUidConfirmed()));
                }
            }
            if (!StringHelper.isNullorEmpty(req.getToolCriticalityCode())) {
                if (req.getToolCriticalityCode().contains("%") || req.getToolCriticalityCode().contains("_")) {
                    cr.add(Restrictions.like("toolCriticalityCode", req.getToolCriticalityCode()));
                } else {
                    cr.add(Restrictions.eq("toolCriticalityCode", req.getToolCriticalityCode()));
                }
            }
            if (req.getPriority() != 0) {
                cr.add(Restrictions.eq("priority", req.getPriority()));

            }

        }
        List<GtMaster> list = cr.list();
        return list;
    }

    public GtMaster getGtMaster(List<String> businessUnits, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.like("toolNum", toolNum));

        GtMaster gtMaster = (GtMaster) cr.uniqueResult();
        return gtMaster;
    }
    
     public GtMaster getGtMaster(String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);
        cr.add(Restrictions.like("toolNum", toolNum));
        GtMaster gtMaster = (GtMaster) cr.uniqueResult();
        return gtMaster;
    }

    public void saveOrUpdateGtMaster(GtMaster gtMaster, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtMaster);
            } else {
                session.update(gtMaster);
            }
            String[] excluded = {"gtMasterPk"};
            GtMasterHist gtMasterHist = new GtMasterHist();
            PropertyHelper.copyProperties(gtMaster, gtMasterHist, excluded);
            session.save(gtMasterHist);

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
