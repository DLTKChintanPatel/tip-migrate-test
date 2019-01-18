// LINT_TAG A12D4B8627B3A4F86ED7B9E8ED0331D3FF344CA015F34F5DC14658195013B282
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import static com.tiptech.tipqadatamodel.dao.InspectionDAO.logger;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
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
    
    private void gtMasterSelect(StringBuilder sql) {
        sql.append("SELECT DISTINCT ");
        sql.append("GT_MASTER.ACCURACY, \n");                                   // 0
        sql.append("GT_MASTER.ASSOCIATED_TO, \n");
        sql.append("GT_MASTER.ATTACHMENT_GRP, \n");
        sql.append("GT_MASTER.BUSINESS_UNIT, \n");
        sql.append("GT_MASTER.CALIBRATION_COST, \n");
        sql.append("GT_MASTER.CAL_DUE_DATE, \n");                               // 5
        sql.append("GT_MASTER.CAL_GTSN, \n");
        sql.append("GT_MASTER.CAL_INT_OR_EXT, \n");
        sql.append("GT_MASTER.CAL_STANDARD, \n");
        sql.append("GT_MASTER.CAL_STATUS, \n");
        sql.append("GT_MASTER.CAL_USES, \n");                                   // 10
        sql.append("GT_MASTER.CATALOG_MTSN, \n");
        sql.append("GT_MASTER.CATEGORY, \n");
        sql.append("GT_MASTER.CERTIFICATE_NUM, \n");
        sql.append("GT_MASTER.CMS_NUMBER, \n");
        sql.append("GT_MASTER.COMM_REF_NUM, \n");                               // 15
        sql.append("GT_MASTER.CONCATENATED_UID, \n");
        sql.append("GT_MASTER.CONTRACT_AUTH_DATE, \n");
        sql.append("GT_MASTER.CONTRACT_AUTH_DOC, \n");
        sql.append("GT_MASTER.CONTRACT_POST_DATE, \n");
        sql.append("GT_MASTER.COST, \n");                                       // 20
        sql.append("GT_MASTER.CUSTODIAN, \n");
        sql.append("GT_MASTER.DATE_CONFIRMED, \n");
        sql.append("GT_MASTER.DATE_MODIFIED, \n");
        sql.append("GT_MASTER.DATE_SERVICE, \n");
        sql.append("GT_MASTER.DELINQ_NOTICE_DATE, \n");                         // 25
        sql.append("GT_MASTER.DELINQ_NOTICE_SENT, \n");
        sql.append("GT_MASTER.DEPT_NUMBER, \n");
        sql.append("GT_MASTER.DUE_DATE, \n");
        sql.append("GT_MASTER.ENVIRONMENT_NUM, \n");
        sql.append("GT_MASTER.ESC_CALIB_DATE, \n");                             // 30
        sql.append("GT_MASTER.ESC_CALIB_LOGINID, \n");
        sql.append("GT_MASTER.ESC_TRANS_DATE, \n");
        sql.append("GT_MASTER.ESC_TRANS_LOGINID, \n");
        sql.append("GT_MASTER.EXTENDED_COST, \n");
        sql.append("GT_MASTER.FED_SUPPLY_CLASS, \n");                           // 35
        sql.append("GT_MASTER.FED_SUPPLY_CODE, \n");
        sql.append("GT_MASTER.FIRMWARE_REVISION, \n");
        sql.append("GT_MASTER.FIXED_ASSET_NUMBER, \n");
        sql.append("GT_MASTER.FREQUENCY, \n");
        sql.append("GT_MASTER.FREQUENCY_TYPE, \n");                             // 40
        sql.append("GT_MASTER.FREQ_CHANGE_DATE, \n");
        sql.append("GT_MASTER.GAUGE_IDENTITY, \n");
        sql.append("GT_MASTER.GTYPE, \n");
        sql.append("GT_MASTER.GT_MASTER_MTSN, \n");
        sql.append("GT_MASTER.GT_MASTER_PK, \n");                               // 45
        sql.append("GT_MASTER.GT_STATUS_CODE, \n");
        sql.append("GT_MASTER.INDUSTRIAL_SEC_CLASS, \n");
        sql.append("GT_MASTER.INV_DATE, \n");
        sql.append("GT_MASTER.INV_LAST_ACCOUNTED, \n");
        sql.append("GT_MASTER.INV_POST_DATE, \n");                              // 50
        sql.append("GT_MASTER.INV_REF_DOC, \n");
        sql.append("GT_MASTER.INV_REF_DOC_DATE, \n");
        sql.append("GT_MASTER.IS_TEXT_REVISED, \n");
        sql.append("GT_MASTER.LAST_ACTIVITY_DATE, \n");
        sql.append("GT_MASTER.LAST_CAL_BY, \n");                                // 55
        sql.append("GT_MASTER.LAST_CAL_DATE, \n");
        sql.append("GT_MASTER.LAST_PM_BY, \n");
        sql.append("GT_MASTER.LINE_NUMBER, \n");
        sql.append("GT_MASTER.LOANTYPE, \n");
        sql.append("GT_MASTER.LOCATION, \n");                                   // 60
        sql.append("GT_MASTER.LOCATION_CMNTS, \n");
        sql.append("GT_MASTER.LOCATION_CODE, \n");
        sql.append("GT_MASTER.MANUFACTURER, \n");
        sql.append("GT_MASTER.MANUFACTURER_SN, \n");
        sql.append("GT_MASTER.MODEL_NUM, \n");                                  // 65
        sql.append("GT_MASTER.NATIONAL_STOCKROOM_NUMBER, \n");
        sql.append("GT_MASTER.NATO_STOCKROOM_NUMBER, \n");
        sql.append("GT_MASTER.ORIG_FREQUENCY, \n");
        sql.append("GT_MASTER.OTHER_STOCKROOM_NUMBER, \n");
        sql.append("GT_MASTER.OWNING_CONTRACT, \n");                            // 70
        sql.append("GT_MASTER.OWNING_DEPARTMENT, \n");
        sql.append("GT_MASTER.OWNING_ORGANIZATION, \n");
        sql.append("GT_MASTER.PART_NUMBER, \n");
        sql.append("GT_MASTER.PART_REVISION, \n");
        sql.append("GT_MASTER.PASS_FAIL, \n");                                  // 75
        sql.append("GT_MASTER.PM_GTSN, \n");
        sql.append("GT_MASTER.PM_STATUS, \n");
        sql.append("GT_MASTER.PO_NUMBER, \n");
        sql.append("GT_MASTER.PRIORITY, \n");
        sql.append("GT_MASTER.PURCHASE_DATE, \n");                              // 80
        sql.append("GT_MASTER.RANGE_NUM, \n");
        sql.append("GT_MASTER.RAW_UID, \n");
        sql.append("GT_MASTER.RECALC_CAL_DUE, \n");
        sql.append("GT_MASTER.RECALC_CAL_STATUS_DATE, \n");
        sql.append("GT_MASTER.R_STATUS, \n");                                   // 85
        sql.append("GT_MASTER.SITE_CODE, \n");
        sql.append("GT_MASTER.SKILL_LEVEL, \n");
        sql.append("GT_MASTER.STATUS_CODE_DATE, \n");
        sql.append("GT_MASTER.STATUS_CODE_LOGIN, \n");
        sql.append("GT_MASTER.STOCK_ROOM, \n");                                 // 90
        sql.append("GT_MASTER.STORED_UID, \n");
        sql.append("GT_MASTER.SUBDIVIDED, \n");
        sql.append("GT_MASTER.TECHNICIAN, \n");
        sql.append("GT_MASTER.TEST_STATION_NUM, \n");
        sql.append("GT_MASTER.TOOL_CLASS, \n");                                 // 95
        sql.append("GT_MASTER.TOOL_CRITICALITY_CODE, \n");
        sql.append("GT_MASTER.TOOL_FAMILY, \n");
        sql.append("GT_MASTER.TOOL_LIMITATION_ATTACH_GRP, \n");
        sql.append("GT_MASTER.TOOL_LIMITATION_CODE, \n");
        sql.append("GT_MASTER.TOOL_LIMITATION_MTSN, \n");                       // 100
        sql.append("GT_MASTER.TOOL_NUM, \n");
        sql.append("GT_MASTER.TOOL_NUM_COST, \n");
        sql.append("GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append("GT_MASTER.TOOL_NUM_REV, \n");
        sql.append("GT_MASTER.TOOL_QUANTITY, \n");                              // 105
        sql.append("GT_MASTER.TOTAL_NUM_USES, \n");
        sql.append("GT_MASTER.TRANS_OUT_DISPLAY_MESSAGE, \n");
        sql.append("GT_MASTER.UID_CONFIRMED, \n");
        sql.append("GT_MASTER.UNIT_OF_MEASURE, \n");
        sql.append("GT_MASTER.USE_AS_FREQ_ADJ, \n");                            // 110
        sql.append("GT_MASTER.USE_AS_TST_STATION, \n");
        sql.append("GT_MASTER.V_NUMBER, \n");
        sql.append("GT_MASTER.WEAR_TOLERRANCE, \n");
        sql.append("GT_MASTER.WEIGHT, \n");
        sql.append("GT_MASTER.WHO_CONFIRMED, \n");                              // 115
        sql.append("GT_MASTER.WHO_MODIFIED");
    }
    
    private GtMasterDTO arrayToGtMasterRecord(Object[] item, List<SelectDTO> selects) {
        GtMasterDTO newRec = new GtMasterDTO();
        
        int idx = 0;
        newRec.setAccuracy((String)item[idx]);
        idx++;
        newRec.setAssociatedTo((String)item[idx]);
        idx++;
        newRec.setAttachmentGrp(((BigDecimal)item[idx]).longValue());
        idx++;
        newRec.setBusinessUnit((String)item[idx]);
        idx++;
        newRec.setCalibrationCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++; // 5
        newRec.setCalDueDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setCalGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setCalIntOrExt((String)item[idx]);
        idx++;
        newRec.setCalStandard((String)item[idx]);
        idx++;
        newRec.setCalStatus((String)item[idx]);
        idx++; // 10
        newRec.setCalUses(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setCatalogMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setCategory((String)item[idx]);
        idx++;
        newRec.setCertificateNum((String)item[idx]);
        idx++;
        newRec.setCmsNumber((String)item[idx]);
        idx++; // 15
        newRec.setCommRefNum((String)item[idx]);
        idx++;
        newRec.setConcatenatedUid((String)item[idx]);
        idx++;
        newRec.setContractAuthDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setContractAuthDoc((String)item[idx]);
        idx++;
        newRec.setContractPostDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 20
        newRec.setCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        newRec.setCustodian((String)item[idx]);
        idx++;
        newRec.setDateConfirmed(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setDateModified(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setDateService(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 25
        newRec.setDelinqNoticeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setDelinqNoticeSent((String)item[idx]);
        idx++;
        newRec.setDeptNumber((String)item[idx]);
        idx++;
        newRec.setDueDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setEnvironmentNum((String)item[idx]);
        idx++; // 30
        newRec.setEscCalibDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setEscCalibLoginid((String)item[idx]);
        idx++;
        newRec.setEscTransDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setEscTransLoginid((String)item[idx]);
        idx++;
        newRec.setExtendedCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++; // 35
        newRec.setFedSupplyClass((String)item[idx]);
        idx++;
        newRec.setFedSupplyCode((String)item[idx]);
        idx++;
        newRec.setFirmwareRevision((String)item[idx]);
        idx++;
        newRec.setFixedAssetNumber((String)item[idx]);
        idx++;
        newRec.setFrequency(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;  // 40
        newRec.setFrequencyType((String)item[idx]);
        idx++;
        newRec.setFreqChangeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setGaugeIdentity((String)item[idx]);
        idx++;
        newRec.setGtype((String)item[idx]);
        idx++;
        newRec.setGtMasterMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 45
        newRec.setGtMasterPk(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : 0);
        idx++;
        newRec.setGtStatusCode((String)item[idx]);
        idx++;
        newRec.setIndustrialSecClass((String)item[idx]);
        idx++;
        newRec.setInvDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setInvLastAccounted((String)item[idx]);
        idx++; // 50
        newRec.setInvPostDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setInvRefDoc((String)item[idx]);
        idx++;
        newRec.setInvRefDocDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setIsTextRevised((String)item[idx]);
        idx++;
        newRec.setLastActivityDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 55
        newRec.setLastCalBy((String)item[idx]);
        idx++;
        newRec.setLastCalDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setLastPmBy((String)item[idx]);
        idx++;
        newRec.setLineNumber(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setLoantype((String)item[idx]);
        idx++; // 60
        newRec.setLocation((String)item[idx]);
        idx++;
        newRec.setLocationCmnts((String)item[idx]);
        idx++;
        newRec.setLocationCode((String)item[idx]);
        idx++;
        newRec.setManufacturer((String)item[idx]);
        idx++;
        newRec.setManufacturerSn((String)item[idx]);
        idx++; // 65
        newRec.setModelNum((String)item[idx]);
        idx++;
        newRec.setNationalStockroomNumber((String)item[idx]);
        idx++;
        newRec.setNatoStockroomNumber((String)item[idx]);
        idx++;
        newRec.setOrigFrequency(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setOtherStockroomNumber((String)item[idx]);
        idx++; // 70
        newRec.setOwningContract((String)item[idx]);
        idx++;
        newRec.setOwningDepartment((String)item[idx]);
        idx++;
        newRec.setOwningOrganization((String)item[idx]);
        idx++;
        newRec.setPartNumber((String)item[idx]);
        idx++;
        newRec.setPartRevision((String)item[idx]);
        idx++; // 75
        newRec.setPassFail((String)item[idx]);
        idx++;
        newRec.setPmGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setPmStatus((String)item[idx]);
        idx++;
        newRec.setPoNumber((String)item[idx]);
        idx++;
        newRec.setPriority(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 80
        newRec.setPurchaseDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setRangeNum((String)item[idx]);
        idx++;
        newRec.setRawUid((String)item[idx]);
        idx++;
        newRec.setRecalcCalDue((String)item[idx]);
        idx++;
        newRec.setRecalcCalStatusDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 85
        newRec.setRStatus((String)item[idx]);
        idx++;
        newRec.setSiteCode((String)item[idx]);
        idx++;
        newRec.setSkillLevel((String)item[idx]);
        idx++;
        newRec.setStatusCodeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        newRec.setStatusCodeLogin((String)item[idx]);
        idx++; // 90
        newRec.setStockRoom((String)item[idx]);
        idx++;
        newRec.setStoredUid((String)item[idx]);
        idx++;
        newRec.setSubdivided((String)item[idx]);
        idx++;
        newRec.setTechnician((String)item[idx]);
        idx++;
        newRec.setTestStationNum((String)item[idx]);
        idx++; // 95
        newRec.setToolClass((String)item[idx]);
        idx++;
        newRec.setToolCriticalityCode((String)item[idx]);
        idx++;
        newRec.setToolFamily((String)item[idx]);
        idx++;
        newRec.setToolLimitationAttachGrp(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : 0);
        idx++;
        newRec.setToolLimitationCode((String)item[idx]);
        idx++; // 100
        newRec.setToolLimitationMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setToolNum((String)item[idx]);
        idx++;
        newRec.setToolNumCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        newRec.setToolNumDesc((String)item[idx]);
        idx++;
        newRec.setToolNumRev(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 105
        newRec.setToolQuantity(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setTotalNumUses(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        newRec.setTransOutDisplayMessage((String)item[idx]);
        idx++;
        newRec.setUidConfirmed((String)item[idx]);
        idx++;
        newRec.setUnitOfMeasure((String)item[idx]);
        idx++; // 110
        newRec.setUseAsFreqAdj((String)item[idx]);
        idx++;
        newRec.setUseAsTstStation((String)item[idx]);
        idx++;
        newRec.setVNumber((String)item[idx]);
        idx++;
        newRec.setWearTolerrance((String)item[idx]);
        idx++;
        newRec.setWeight((String)item[idx]);
        idx++; // 115
        newRec.setWhoConfirmed((String)item[idx]);
        idx++;
        newRec.setWhoModified((String)item[idx]);
        
        List<CustomDataDTO> addFields = new ArrayList<>();
        if ( selects != null && selects.size() > 0 ) {
            int i = 116;
            for ( SelectDTO s : selects ) {
                i++;
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(item[i]);
                addFields.add(data);
            }
        }
        newRec.setAdditionalFields(addFields);
        
        return newRec;
    }
    
    public List<GtMasterDTO> queryGtMaster(List<String> buList, QueryOptionsDTO qOptions, String active) {
        Session session = sessionFactory.getCurrentSession();
        
        List<SelectDTO> selects = qOptions.getSelects();
        
        StringBuilder sql = new StringBuilder( 4096 );
        
        List<GtMasterDTO> records = new ArrayList<>();

        gtMasterSelect( sql );
        
        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");
        
        sql.append( "FROM GT_MASTER \n" );
                
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }

        sql.append( "WHERE GT_MASTER.BUSINESS_UNIT = :busUnit \n" );
        sql.append( "AND GT_MASTER.R_STATUS = :active \n" );
        
        for(String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        logger.debug("queryGtMaster: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", buList.get(0));
        query.setParameter("active", active);
        if (sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }

        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();

        for(Object[] item : queryResponse) {
            GtMasterDTO newRec = arrayToGtMasterRecord( item, selects );
            records.add( newRec );
        }
        
        return records;
    }
}
