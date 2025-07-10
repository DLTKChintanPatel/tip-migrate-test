// LINT_TAG 4977F5DAA7D98C0A00A29E79EAE34C483DD151BEA7738C92BE4CE9584A830A16
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqadatamodel.dto.GTMasterMassUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalRecordFamilyDTO;
import com.tiptech.tipqadatamodel.dto.GtListEscalationRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterDTO;
import com.tiptech.tipqadatamodel.dto.GtMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtProcCalibResultsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInByEmployeeRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromCustomerDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromSupplierDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromTransferDTO;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.PaginationQueryParams;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.dto.TcmValidateToolNumberDTO;
import com.tiptech.tipqadatamodel.enums.GtRecordColumns;
import com.tiptech.tipqadatamodel.interfaces.GtMasterIF;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.spi.QueryOptions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.function.BinaryOperator;
import java.util.function.Consumer;
import java.util.function.UnaryOperator;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author SriHarsha
 */
@Repository("GtMasterDAO")
@Transactional
public class GtMasterDAO extends BaseDAO {
    
    @Autowired
    private GtMasterDAO gtMasterDAO;
    
    @Autowired
    private PaginationUtilDAO paginationUtilDAO;
    
    final static Logger logger = LogManager.getLogger(GtMasterDAO.class);
   
    public List<GtMaster> getGtMaster(List<String> businessUnits, GtMasterRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (!isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }
        if (!isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "stockRoom", req.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", req.getStockRoom()));
            }
        }
        if (!isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
        if (!isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "category", req.getCategory()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "category", req.getCategory()));
            }
        }
        if (!isNullorEmpty(req.getCertificateNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "certificateNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "certificateNum", req.getToolNum()));
            }
        }
        if (!isNullorEmpty(req.getGaugeIdentity())) {
            if (req.getGaugeIdentity().contains("%") || req.getGaugeIdentity().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gaugeIdentity", req.getGaugeIdentity()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gaugeIdentity", req.getGaugeIdentity()));
            }
        }
        if (!isNullorEmpty(req.getLocation())) {
            if (req.getToolNum().contains("%") || req.getLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "location", req.getLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
            }
        }
        if (!isNullorEmpty(req.getToolNumDesc())) {
            if (req.getToolNumDesc().contains("%") || req.getToolNumDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumDesc", req.getToolNumDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumDesc", req.getToolNumDesc()));
            }
        }
        if (!isNullorEmpty(req.getManufacturer())) {
            if (req.getManufacturer().contains("%") || req.getManufacturer().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturer", req.getManufacturer()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", req.getManufacturer()));
            }
        }
        if (!isNullorEmpty(req.getManufacturerSn())) {
            if (req.getManufacturerSn().contains("%") || req.getManufacturerSn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturerSn", req.getManufacturerSn()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturerSn", req.getManufacturerSn()));
            }
        }

        if (req.getFrequency() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "frequency", req.getFrequency()));
        }
        if (!isNullorEmpty(req.getFrequencyType())) {
            if (req.getFrequencyType().contains("%") || req.getFrequencyType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "frequencyType", req.getFrequencyType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "frequencyType", req.getFrequencyType()));
            }
        }
        if (!isNullorEmpty(req.getAssociatedTo())) {
            if (req.getAssociatedTo().contains("%") || req.getAssociatedTo().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "associatedTo", req.getAssociatedTo()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "associatedTo", req.getAssociatedTo()));
            }
        }
        if (!isNullorEmpty(req.getCommRefNum())) {
            if (req.getCommRefNum().contains("%") || req.getCommRefNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "commRefNum", req.getCommRefNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", req.getCommRefNum()));
            }
        }
        if (req.getCalUses() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "calUses", req.getCalUses()));
        }
        if (!isNullorEmpty(req.getStatusCodeLogin())) {
            if (req.getStatusCodeLogin().contains("%") || req.getStatusCodeLogin().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "statusCodeLogin", req.getStatusCodeLogin()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "statusCodeLogin", req.getStatusCodeLogin()));
            }
        }
        if (!isNullorEmpty(req.getCmsNumber())) {
            if (req.getToolNum().contains("%") || req.getCmsNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "cmsNumber", req.getCmsNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "cmsNumber", req.getCmsNumber()));
            }
        }
        if (!isNullorEmpty(req.getLocationCmnts())) {
            if (req.getLocationCmnts().contains("%") || req.getLocationCmnts().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "locationCmnts", req.getLocationCmnts()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "locationCmnts", req.getLocationCmnts()));
            }
        }
        if (!isNullorEmpty(req.getEnvironmentNum())) {
            if (req.getEnvironmentNum().contains("%") || req.getEnvironmentNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "environmentNum", req.getEnvironmentNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "environmentNum", req.getEnvironmentNum()));
            }
        }
        if (!isNullorEmpty(req.getCalStandard())) {
            if (req.getCalStandard().contains("%") || req.getCalStandard().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStandard", req.getCalStandard()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStandard", req.getCalStandard()));
            }
        }
        if (!isNullorEmpty(req.getDelinqNoticeSent())) {
            if (req.getDelinqNoticeSent().contains("%") || req.getDelinqNoticeSent().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "delinqNoticeSent", req.getDelinqNoticeSent()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "delinqNoticeSent", req.getDelinqNoticeSent()));
            }
        }
        if (!isNullorEmpty(req.getCalStatus())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStatus", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStatus", req.getToolNum()));
            }
        }
        if (!isNullorEmpty(req.getUseAsTstStation())) {
            if (req.getUseAsTstStation().contains("%") || req.getUseAsTstStation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "useAsTstStation", req.getUseAsTstStation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "useAsTstStation", req.getUseAsTstStation()));
            }
        }
        if (!isNullorEmpty(req.getRStatus())) {
            if (req.getRStatus().contains("%") || req.getRStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "RStatus", req.getRStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", req.getRStatus()));
            }
        }
        if (!isNullorEmpty(req.getUseAsFreqAdj())) {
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

        if (!isNullorEmpty(req.getPmStatus())) {
            if (req.getPmStatus().contains("%") || req.getPmStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "pmStatus", req.getPmStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "pmStatus", req.getPmStatus()));
            }
        }
        if (!isNullorEmpty(req.getInvLastAccounted())) {
            if (req.getInvLastAccounted().contains("%") || req.getInvLastAccounted().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "invLastAccounted", req.getInvLastAccounted()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "invLastAccounted", req.getInvLastAccounted()));
            }
        }
        if (!isNullorEmpty(req.getRecalcCalDue())) {
            if (req.getRecalcCalDue().contains("%") || req.getRecalcCalDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "recalcCalDue", req.getRecalcCalDue()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "recalcCalDue", req.getRecalcCalDue()));
            }
        }
        if (!isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", req.getSkillLevel()));
            }
        }
        if (!isNullorEmpty(req.getUidConfirmed())) {
            if (req.getUidConfirmed().contains("%") || req.getUidConfirmed().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "uidConfirmed", req.getUidConfirmed()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "uidConfirmed", req.getUidConfirmed()));
            }
        }
        if (!isNullorEmpty(req.getToolCriticalityCode())) {
            if (req.getToolCriticalityCode().contains("%") || req.getToolCriticalityCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolCriticalityCode", req.getToolCriticalityCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolCriticalityCode", req.getToolCriticalityCode()));
            }
        }
        if (req.getPriority() != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "priority", req.getPriority()));
        }

        List<GtMaster> list = queryList(GtMaster.class, conditions);
        return list;
    }

    public GtMaster getGtMaster(Session session, String businessUnit, String toolNum) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", "A"));
        logger.log(Level.INFO, "01. About to check GTMaster uniqueness");
        GtMaster gtMaster = querySingle(session, GtMaster.class, conditions);
        logger.log(Level.INFO, "02. Finished checking GTMaster uniqueness :\n"+gtMaster);
        return gtMaster;
    }

    public GtMaster getGtMaster(String businessUnit, String toolNum) {
        Session session = sessionFactory.getCurrentSession();
        return getGtMaster(session, businessUnit, toolNum);
    }
     
    public GtMaster getGtMaster(String businessUnit, String toolNum, String rStatus) {

        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        if (!isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        logger.log(Level.INFO, "03. About to check GTMaster uniqueness");
        GtMaster gtMaster = querySingle(GtMaster.class, conditions);
        logger.log(Level.INFO, "04. Finished checking GTMaster uniqueness :\n"+gtMaster);
        return gtMaster;
    }
    public void saveOrUpdateGtMaster(GtMaster gtMaster, boolean isNewRecord) {
        Session session = sessionFactory.getCurrentSession();
        saveOrUpdateGtMaster(session, gtMaster, isNewRecord);
    }
    
    public boolean massUpdateGtMaster(GTMasterMassUpdateRequestDTO request, String revisedBy) throws Exception {
        boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        Transaction transaction = null;
        try {
            List<GtMaster> selectedGtMasters = request.getSelectedGtMasters();
            for (GtMaster gtMaster : selectedGtMasters) {
                transaction = session.beginTransaction();
                GtMaster gtMasterData = gtMasterDAO.getGtMaster(gtMaster.getBusinessUnit(), gtMaster.getToolNum());
                if(request.isOwningContractClean()){
                    gtMasterData.setOwningContract("");
                }else if(!isNullorEmpty(request.getOwningContract())) {
                    gtMasterData.setOwningContract(request.getOwningContract());
                }
                if(request.isContractAuthDocClean()){
                    gtMasterData.setContractAuthDoc("");
                }else if(!isNullorEmpty(request.getContractAuthDoc())) {
                    gtMasterData.setContractAuthDoc(request.getContractAuthDoc());
                }
                if(request.isDateAuthDocClean()){
                    gtMasterData.setContractAuthDate(null);
                }else if(request.getContractAuthDate() != null) {
                    gtMasterData.setContractAuthDate(request.getContractAuthDate());
                }
                if(request.isCustomerClean()){
                    gtMasterData.setOwningOrganization("");
                }else if(!isNullorEmpty(request.getOwningOrganization())){
                    gtMasterData.setOwningOrganization(request.getOwningOrganization());
                }
                if(request.isStockRoomLocationClean()){
                    gtMasterData.setLocation("");
                }else if(!isNullorEmpty(request.getLocation())) {
                    gtMasterData.setLocation(request.getLocation());
                }
                if(request.isPartNumClean()){
                    gtMasterData.setPartNumber("");
                }else if(!isNullorEmpty(request.getPartNumber())){
                    gtMasterData.setPartNumber(request.getPartNumber());
                }
                if(request.isAssetFamilyClean()) {
                    gtMasterData.setToolFamily("");
                } else if(!isNullorEmpty(request.getAssetFamily())) {
                    gtMasterData.setToolFamily(request.getAssetFamily());
                }

                gtMasterData.setDateModified(dateUtils.getCurrentUTCDate());
                gtMasterData.setWhoModified(revisedBy);
                gtMasterData.setToolNumRev(gtMasterData.getToolNumRev() + 1);
                session.update(gtMasterData);
                GtMasterHist gtMasterHist = new GtMasterHist();
                PropertyHelper.copyProperties(gtMasterData, gtMasterHist);
                gtMasterHist.setGtMasterHistPk(0);
                session.save(gtMasterHist);
                transaction.commit();
            }
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }

        return isSuccess;
    }

    public void saveOrUpdateGtMaster(Session session, GtMaster gtMaster, boolean isNewRecord) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        if (isNewRecord) {
            session.save(gtMaster);
        } else {
            session.update(gtMaster);
        }
        GtMasterHist gtMasterHist = new GtMasterHist();
        PropertyHelper.copyProperties(gtMaster, gtMasterHist);
        session.save(gtMasterHist);
    }
    
    public void saveOrUpdateGtMasterUsage(GtMasterUsage gtMasterUsage) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        ZNextId zNextId = null;
        if(gtMasterUsage.getGtUsageSn() == 0){
            zNextId = getNext("GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
            gtMasterUsage.setGtUsageSn(zNextId.getNextId());
        }
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.save(gtMasterUsage);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    
    }

    public void gtMasterSelect(StringBuilder sql) {
        gtMasterSelect(sql, 0);
    }

    public void gtMasterSelect(StringBuilder sql, int limit) {
        sql.append("SELECT DISTINCT  ");
        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("TOP(:maxRecordCount) \n");
        }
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
        sql.append("GT_MASTER.WHO_MODIFIED, \n");
        sql.append("GT_MASTER.STORAGE_TYPE, \n");
        sql.append("GT_MASTER.SET_ALLOC_MAT_CURE_ON_OP_COMP, \n");
        sql.append("GT_MASTER.INIT_MACH_HANDL_EXP_IN_SFE, \n");
        sql.append("GT_MASTER.USE_ASSET_STOCK_LOC_REL, \n");
        sql.append("GT_MASTER.WAREHOUSE \n");
    }

    public int masterLoad(Object[] item, int startIdx, GtMasterIF obj) {
        int idx = startIdx;
        
        obj.setAccuracy((String)item[idx]);
        idx++;
        obj.setAssociatedTo((String)item[idx]);
        idx++;
        obj.setAttachmentGrp(((BigDecimal)item[idx]).longValue());
        idx++;
        obj.setBusinessUnit((String)item[idx]);
        idx++;
        obj.setCalibrationCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++; // 5
        obj.setCalDueDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setCalGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        /* For oracle when query based on Calibration Internal or External, calIntOrExt filed get value as Character type.
        * Currently Hibernate supports a kind of "automagic" mapping from SQL types to Hibernate/Java types.
        * https://stackoverflow.com/questions/4873201/hibernate-native-query-char3-column */
        obj.setCalIntOrExt(item[idx] != null ? (String)item[idx].toString() : null);
        idx++;
        obj.setCalStandard((String)item[idx]);
        idx++;
        obj.setCalStatus((String)item[idx]);
        idx++; // 10
        obj.setCalUses(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setCatalogMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setCategory((String)item[idx]);
        idx++;
        obj.setCertificateNum((String)item[idx]);
        idx++;
        obj.setCmsNumber((String)item[idx]);
        idx++; // 15
        obj.setCommRefNum((String)item[idx]);
        idx++;
        obj.setConcatenatedUid((String)item[idx]);
        idx++;
        obj.setContractAuthDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setContractAuthDoc((String)item[idx]);
        idx++;
        obj.setContractPostDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 20
        obj.setCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        obj.setCustodian((String)item[idx]);
        idx++;
        obj.setDateConfirmed(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setDateModified(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setDateService(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 25
        obj.setDelinqNoticeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setDelinqNoticeSent((String)item[idx]);
        idx++;
        obj.setDeptNumber((String)item[idx]);
        idx++;
        obj.setDueDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setEnvironmentNum((String)item[idx]);
        idx++; // 30
        obj.setEscCalibDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setEscCalibLoginid((String)item[idx]);
        idx++;
        obj.setEscTransDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setEscTransLoginid((String)item[idx]);
        idx++;
        obj.setExtendedCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++; // 35
        obj.setFedSupplyClass((String)item[idx]);
        idx++;
        obj.setFedSupplyCode((String)item[idx]);
        idx++;
        obj.setFirmwareRevision((String)item[idx]);
        idx++;
        obj.setFixedAssetNumber((String)item[idx]);
        idx++;
        obj.setFrequency(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;  // 40
        obj.setFrequencyType((String)item[idx]);
        idx++;
        obj.setFreqChangeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setGaugeIdentity((String)item[idx]);
        idx++;
        obj.setGtype((String)item[idx]);
        idx++;
        obj.setGtMasterMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 45
        obj.setGtMasterPk(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : 0);
        idx++;
        obj.setGtStatusCode((String)item[idx]);
        idx++;
        obj.setIndustrialSecClass((String)item[idx]);
        idx++;
        obj.setInvDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setInvLastAccounted((String)item[idx]);
        idx++; // 50
        obj.setInvPostDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setInvRefDoc((String)item[idx]);
        idx++;
        obj.setInvRefDocDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setIsTextRevised((String)item[idx]);
        idx++;
        obj.setLastActivityDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 55
        obj.setLastCalBy((String)item[idx]);
        idx++;
        obj.setLastCalDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setLastPmBy((String)item[idx]);
        idx++;
        obj.setLineNumber(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setLoantype((String)item[idx]);
        idx++; // 60
        obj.setLocation((String)item[idx]);
        idx++;
        obj.setLocationCmnts((String)item[idx]);
        idx++;
        obj.setLocationCode((String)item[idx]);
        idx++;
        obj.setManufacturer((String)item[idx]);
        idx++;
        obj.setManufacturerSn((String)item[idx]);
        idx++; // 65
        obj.setModelNum((String)item[idx]);
        idx++;
        obj.setNationalStockroomNumber((String)item[idx]);
        idx++;
        obj.setNatoStockroomNumber((String)item[idx]);
        idx++;
        obj.setOrigFrequency(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setOtherStockroomNumber((String)item[idx]);
        idx++; // 70
        obj.setOwningContract((String)item[idx]);
        idx++;
        obj.setOwningDepartment((String)item[idx]);
        idx++;
        obj.setOwningOrganization((String)item[idx]);
        idx++;
        obj.setPartNumber((String)item[idx]);
        idx++;
        obj.setPartRevision((String)item[idx]);
        idx++; // 75
        obj.setPassFail((String)item[idx]);
        idx++;
        obj.setPmGtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setPmStatus((String)item[idx]);
        idx++;
        obj.setPoNumber((String)item[idx]);
        idx++;
        obj.setPriority(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 80
        obj.setPurchaseDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setRangeNum((String)item[idx]);
        idx++;
        obj.setRawUid((String)item[idx]);
        idx++;
        obj.setRecalcCalDue((String)item[idx]);
        idx++;
        obj.setRecalcCalStatusDate(item[idx] != null ? (Date)item[idx] : null);
        idx++; // 85
        obj.setRStatus((String)item[idx]);
        idx++;
        obj.setSiteCode((String)item[idx]);
        idx++;
        obj.setSkillLevel((String)item[idx]);
        idx++;
        obj.setStatusCodeDate(item[idx] != null ? (Date)item[idx] : null);
        idx++;
        obj.setStatusCodeLogin((String)item[idx]);
        idx++; // 90
        obj.setStockRoom((String)item[idx]);
        idx++;
        obj.setStoredUid((String)item[idx]);
        idx++;
        obj.setSubdivided((String)item[idx]);
        idx++;
        obj.setTechnician((String)item[idx]);
        idx++;
        obj.setTestStationNum((String)item[idx]);
        idx++; // 95
        obj.setToolClass((String)item[idx]);
        idx++;
        obj.setToolCriticalityCode((String)item[idx]);
        idx++;
        obj.setToolFamily((String)item[idx]);
        idx++;
        obj.setToolLimitationAttachGrp(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : 0);
        idx++;
        obj.setToolLimitationCode((String)item[idx]);
        idx++; // 100
        obj.setToolLimitationMtsn(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setToolNum((String)item[idx]);
        idx++;
        obj.setToolNumCost(item[idx] != null ? (BigDecimal)item[idx] : null);
        idx++;
        obj.setToolNumDesc((String)item[idx]);
        idx++;
        obj.setToolNumRev(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++; // 105
        obj.setToolQuantity(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setTotalNumUses(item[idx] != null ? ((BigDecimal)item[idx]).longValue() : null);
        idx++;
        obj.setTransOutDisplayMessage((String)item[idx]);
        idx++;
        obj.setUidConfirmed((String)item[idx]);
        idx++;
        obj.setUnitOfMeasure((String)item[idx]);
        idx++; // 110
        obj.setUseAsFreqAdj((String)item[idx]);
        idx++;
        if(item[idx] instanceof String) {
            obj.setUseAsTstStation((String) item[idx]);
        } else {
            obj.setUseAsTstStation(String.valueOf(item[idx]));
        }
        idx++;
        obj.setVNumber((String)item[idx]);
        idx++;
        obj.setWearTolerrance((String)item[idx]);
        idx++;
        obj.setWeight((String)item[idx]);
        idx++; // 115
        obj.setWhoConfirmed((String)item[idx]);
        idx++;
        obj.setWhoModified((String)item[idx]);
        idx++;
        obj.setStorageType((String)item[idx]);
        idx++;
        obj.setSetAllocMatCureOnOpComp(StringHelper.getStringValueFromQueryResult(item[idx]));
        idx++;
        obj.setInitMachHandlExpInSfe(StringHelper.getStringValueFromQueryResult(item[idx]));
 	    idx++;
 	    obj.setUseAssetStockLocRel(StringHelper.getStringValueFromQueryResult(item[idx]));
        idx++;
        obj.setWarehouse(StringHelper.getStringValueFromQueryResult(item[idx]));
        return idx;
    }
    
    private GtMasterDTO arrayToGtMasterRecord(Object[] item, List<SelectDTO> selects) {
        GtMasterDTO newRec = new GtMasterDTO();
        
        int i = masterLoad(item, 0, newRec);
        i++;
        if (item[i] != null) {
            newRec.setPmDueDate( (Date) item[i]);
        }
        i++;
        newRec.setPrimaryLocationContact((String)item[i]);
        i++;
        newRec.setSecondaryLocationContact((String)item[i]);
        i++;
        newRec.setAlternateLocationContact((String)item[i]);
        i++;
        newRec.setGtPrimaryLocationContact((String)item[i]);
        i++;
        newRec.setGtSecondaryLocationContact((String)item[i]);

        List<CustomDataDTO> addFields = new ArrayList<>();
        if ( selects != null && selects.size() > 0 ) {
            
            for ( SelectDTO s : selects ) {
                i++;
                CustomDataDTO data = new CustomDataDTO();
                data.setName(s.getSelectAs());
                data.setDisplayName(s.getDisplayKey());
                data.setCustomValue(dateUtils.convertDateTimeOfCustomDataSegmentToBuTime(data.getName(), item[i], newRec.getBusinessUnit()));
                addFields.add(data);
            }
        }
        newRec.setAdditionalFields(addFields);
        newRec.setRevisedByName(newRec.getWhoModified());
        newRec.setStatusRevisedByName(newRec.getStatusRevisedByName());
        newRec.setAccountForDuringLastInv(newRec.getInvPostDate());
        newRec.setAssetNumDesc(newRec.getToolNumDesc());
        
        return newRec;
    }
    public UnaryOperator<String> getFilterClauseModifier(String existingTableName, String newTableName) {
        return filterClause -> filterClause.replaceAll(existingTableName, newTableName);
    }

    public Pair<Long, List<GtMasterDTO>> queryGtMasterPagination(List<String> buList,
                                                                 QueryOptionsDTO qOptions,
                                                                 QueryRequestDTO req,
                                                                 String active,
                                                                 String stockRoom,
                                                                 String toolType,
                                                                 List<String> securityGroups,
                                                                 String allowCombAccessToTooltypes,
                                                                 String loginId) {
        boolean stockRoomSpecified = qOptions.getCriteria().stream()
                .anyMatch(crit -> crit.contains("GT_MASTER.STOCK_ROOM"));
        boolean toolTypeSpecified = qOptions.getCriteria().stream()
                .anyMatch(crit -> crit.contains("GT_MASTER.GTYPE"));
        CteQueryResponseDTO gtMasterCte = getGtMasterCte("GtMasterListCTE", qOptions, active, stockRoom, toolType,
                                            securityGroups, allowCombAccessToTooltypes, toolTypeSpecified, stockRoomSpecified);
        PaginationQueryParams params = PaginationQueryParams.builder()
                .qOptions(qOptions)
                .loadOptions(req.getLoadOptions())
                .exportingData(req.getExportingData())
                .baseCte(gtMasterCte)
                .defaultOrderByColumn("DATE_MODIFIED")
                .columnMapping(GtRecordColumns.toMap())
                .skipQoptionsCriteria(true)
                .filterClauseModifier(getFilterClauseModifier("GT_MASTER", "GtMasterQuery"))
                .exportRestrictionConfig("GT_MASTER", "PART_NUMBER", false)
                .queryParametersSetter(getQueryParametersSetter(buList, active, stockRoom, toolType, loginId, securityGroups,
                        allowCombAccessToTooltypes, toolTypeSpecified, stockRoomSpecified, qOptions, new StringBuilder(gtMasterCte.getQueryString())))
                .build();

        List<Object[]> queryResponse = paginationUtilDAO.executePaginationQuery(params);
        return prepareGtMasterList(queryResponse, qOptions.getSelects());
    }

    public List<GtMasterDTO> queryGtMaster(List<String> buList, QueryOptionsDTO qOptions, String active, String stockRoom, String toolType, List<String> securityGroups, String allowCombAccessToTooltypes, int limit) {
        Session session = sessionFactory.getCurrentSession();
        
        List<SelectDTO> selects = qOptions.getSelects();
        
        StringBuilder sql = new StringBuilder( 4096 );
        
        List<GtMasterDTO> records = new ArrayList<>();

        List<String> pMDueDateQoptionGtMasterCriteriaList = new ArrayList<>();

        sql.append("WITH GtMasterQuery AS ( ");
        gtMasterSelect( sql, limit);
        sql.append(", \n");
        sql.append("(SELECT MIN(PM_DUE_DATE) FROM GT_PREVENT_MAINTENANCE WHERE TOOL_NUM = GT_MASTER.TOOL_NUM AND BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND PM_COMPLETE = 'F') FIRST_PM_DUE_DATE \n");
        sql.append(", G_LOCATION_CODES.PRIMARY_LOCATION_CONTACT, G_LOCATION_CODES.SECONDARY_LOCATION_CONTACT, G_LOCATION_CODES.ALTERNATE_LOCATION_CONTACT \n");
        sql.append(", GT_LOCATION.PRIMARY_GT_LOCATION_CONTACT, GT_LOCATION.SECONDARY_GT_LOCATION_CONTACT");

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append(" FROM GT_MASTER \n");
        sql.append(" JOIN AC_GT_ACCESS \n");
        sql.append(" ON  AC_GT_ACCESS.GTYPE = GT_MASTER.GTYPE \n");
        sql.append(" AND AC_GT_ACCESS.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append(" AND AC_GT_ACCESS.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN G_LOCATION_CODES \n");
        sql.append(" ON G_LOCATION_CODES.LOCATE_CODE = GT_MASTER.LOCATION_CODE \n");
        sql.append(" AND G_LOCATION_CODES.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN GT_LOCATION \n");
        sql.append(" ON GT_LOCATION.LOCATION = GT_MASTER.LOCATION \n");
        sql.append(" AND GT_LOCATION.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" AND GT_LOCATION.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append(" AND GT_LOCATION.GTYPE = GT_MASTER.GTYPE \n");
                
        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }

        sql.append( "WHERE GT_MASTER.BUSINESS_UNIT = :businessUnit \n" );
        sql.append( "AND GT_MASTER.R_STATUS = :active \n" );
        sql.append( "AND AC_GT_ACCESS.SECURITY_GROUP in (:securityGroups) \n");
        
        boolean stockRoomSpecified = false;
        boolean toolTypeSpecified = false;
        
        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.STOCK_ROOM")) {
                stockRoomSpecified = true;
                break;
            }
        }
        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.GTYPE")) {
                toolTypeSpecified = true;
                break;
            }
        }

        boolean firstRow = true;
        boolean firstCriteria = true;
        for (String crit : qOptions.getCriteria()) {
            if (firstRow) {
                sql.append(crit).append(" 1 = 1 \n");
                firstRow = false;
                continue;
            }

            if (firstCriteria && !startsWithAndOr(crit)) {
                crit = "AND " + crit;
                firstCriteria = false;
            }

            if (crit.contains("GT_PREVENT_MAINTENANCE.PM_DUE_DATE")) {
                pMDueDateQoptionGtMasterCriteriaList.add(
                        crit.replace("GT_PREVENT_MAINTENANCE.PM_DUE_DATE", "FIRST_PM_DUE_DATE")
                );
            }  else if(crit.contains("GT_MASTER.")) {
                pMDueDateQoptionGtMasterCriteriaList.add(
                    crit.replaceAll("GT_MASTER.", "GtMasterQuery.")
                );
            } else {
                sql.append(crit);
                sql.append("\n");
            }
        }

        if(!isNullorEmpty(stockRoom) && (!stockRoomSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            sql.append( "AND GT_MASTER.STOCK_ROOM = :stockRoom \n" );
        }
        if(!isNullorEmpty(toolType) && (!toolTypeSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            sql.append( "AND GT_MASTER.GTYPE = :toolType \n" );
        }

        sql.append(" )\n");
        sql.append(" SELECT * FROM GtMasterQuery \n");
        sql.append(" WHERE 1 = 1 \n");
        for(String crit : pMDueDateQoptionGtMasterCriteriaList) {
            sql.append(crit);
            sql.append("\n");
        }

        if (limit > 0 && ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append( "AND ROWNUM <= :maxRecordCount \n" );
        }
        logger.debug("queryGtMaster: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", buList.get(0));
        query.setParameter("active", active);
        query.setParameterList("securityGroups", securityGroups);
        if (sql.indexOf("buList") > 0) {
            query.setParameterList("buList", buList);
        }
        if(!isNullorEmpty(stockRoom) && (!stockRoomSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            query.setParameter("stockRoom", stockRoom);
        }
        if(!isNullorEmpty(toolType) && (!toolTypeSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            query.setParameter("toolType", toolType);
        }
        Map<String, List> vars = qOptions.getLists();
        for(String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for(String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }
        if (limit > 0) {
            query.setParameter("maxRecordCount", limit);
        }

        List<Object[]> queryResponse = query.list();

        for(Object[] item : queryResponse) {
            GtMasterDTO newRec = arrayToGtMasterRecord( item, selects );
            records.add( newRec );
        }
        
        return records;
    }

    public CteQueryResponseDTO getGtMasterCte(String cteName, QueryOptionsDTO qOptions, String active, String stockRoom, String toolType, List<String> securityGroups, String allowCombAccessToTooltypes,   boolean toolTypeSpecified,boolean stockRoomSpecified) {
//        StringBuilder sql = new StringBuilder(8192);
//        List<String> pMDueDateQoptionGtMasterCriteriaList = new ArrayList<>();
//        sql.append(" ").append(cteName).append(" AS (\n");
//        sql.append(getSelectStatementForGtMaster(qOptions.getSelects(), compositeKeyExpression));


        List<SelectDTO> selects = qOptions.getSelects();

        StringBuilder sql = new StringBuilder( 4096 );



        List<String> pMDueDateQoptionGtMasterCriteriaList = new ArrayList<>();

        sql.append( " GtMasterQuery AS ( ");
        gtMasterSelect( sql, 0);
        sql.append(", \n");
        sql.append("(SELECT MIN(PM_DUE_DATE) FROM GT_PREVENT_MAINTENANCE WHERE TOOL_NUM = GT_MASTER.TOOL_NUM AND BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND PM_COMPLETE = 'F') FIRST_PM_DUE_DATE \n");
        sql.append(", G_LOCATION_CODES.PRIMARY_LOCATION_CONTACT, G_LOCATION_CODES.SECONDARY_LOCATION_CONTACT, G_LOCATION_CODES.ALTERNATE_LOCATION_CONTACT \n");
        sql.append(", GT_LOCATION.PRIMARY_GT_LOCATION_CONTACT, GT_LOCATION.SECONDARY_GT_LOCATION_CONTACT");

        // handle selection additions here
        for(SelectDTO s : selects) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append(" FROM GT_MASTER \n");
        sql.append(" JOIN AC_GT_ACCESS \n");
        sql.append(" ON  AC_GT_ACCESS.GTYPE = GT_MASTER.GTYPE \n");
        sql.append(" AND AC_GT_ACCESS.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append(" AND AC_GT_ACCESS.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN G_LOCATION_CODES \n");
        sql.append(" ON G_LOCATION_CODES.LOCATE_CODE = GT_MASTER.LOCATION_CODE \n");
        sql.append(" AND G_LOCATION_CODES.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN GT_LOCATION \n");
        sql.append(" ON GT_LOCATION.LOCATION = GT_MASTER.LOCATION \n");
        sql.append(" AND GT_LOCATION.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" AND GT_LOCATION.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append(" AND GT_LOCATION.GTYPE = GT_MASTER.GTYPE \n");

        for(String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append(" \n");
        }

        sql.append( "WHERE GT_MASTER.BUSINESS_UNIT = :businessUnit \n" );
        sql.append( "AND GT_MASTER.R_STATUS = :active \n" );
        sql.append( "AND AC_GT_ACCESS.SECURITY_GROUP in (:securityGroups) \n");

        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.STOCK_ROOM")) {
                stockRoomSpecified = true;
                break;
            }
        }
        for (String crit : qOptions.getCriteria()) {
            if (crit.contains("GT_MASTER.GTYPE")) {
                toolTypeSpecified = true;
                break;
            }
        }

        boolean firstRow = true;
        boolean firstCriteria = true;
        for (String crit : qOptions.getCriteria()) {
            if (firstRow) {
                sql.append(crit).append(" 1 = 1 \n");
                firstRow = false;
                continue;
            }

            if (firstCriteria && !startsWithAndOr(crit)) {
                crit = "AND " + crit;
                firstCriteria = false;
            }

            if (crit.contains("GT_PREVENT_MAINTENANCE.PM_DUE_DATE")) {
                pMDueDateQoptionGtMasterCriteriaList.add(
                        crit.replace("GT_PREVENT_MAINTENANCE.PM_DUE_DATE", "FIRST_PM_DUE_DATE")
                );
            }  else if(crit.contains("GT_MASTER.")) {
                pMDueDateQoptionGtMasterCriteriaList.add(
                        crit.replaceAll("GT_MASTER.", "GtMasterQuery.")
                );
            } else {
                sql.append(crit);
                sql.append("\n");
            }
        }

        if(!isNullorEmpty(stockRoom) && (!stockRoomSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            sql.append( "AND GT_MASTER.STOCK_ROOM = :stockRoom \n" );
        }
        if(!isNullorEmpty(toolType) && (!toolTypeSpecified || !"T".equals(allowCombAccessToTooltypes))) {
            sql.append( "AND GT_MASTER.GTYPE = :toolType \n" );
        }

        sql.append(" )\n");
        sql.append(",").append(" ").append(cteName).append(" AS (\n");
        sql.append(" SELECT * FROM GtMasterQuery \n");
        sql.append(" WHERE 1 = 1 \n");
        for(String crit : pMDueDateQoptionGtMasterCriteriaList) {
            sql.append(crit);
            sql.append("\n");
        }
       // sql.append(" )\n");
        
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

//    private String getSelectStatementForGtMaster(List<SelectDTO> selects, String compositeKeyExpression) {
//        StringBuilder sql = new StringBuilder(4096);
//
//        sql.append("SELECT DISTINCT \n");
//
//        // All GT_MASTER columns (120+ columns)
//        sql.append("GT_MASTER.ACCURACY, \n");
//        sql.append("GT_MASTER.ASSOCIATED_TO, \n");
//        sql.append("GT_MASTER.ATTACHMENT_GRP, \n");
//        sql.append("GT_MASTER.BUSINESS_UNIT, \n");
//        sql.append("GT_MASTER.CALIBRATION_COST, \n");
//        sql.append("GT_MASTER.CAL_DUE_DATE, \n");
//        sql.append("GT_MASTER.CAL_GTSN, \n");
//        sql.append("GT_MASTER.CAL_INT_OR_EXT, \n");
//        sql.append("GT_MASTER.CAL_STANDARD, \n");
//        sql.append("GT_MASTER.CAL_STATUS, \n");
//        sql.append("GT_MASTER.CAL_USES, \n");
//        sql.append("GT_MASTER.CATALOG_MTSN, \n");
//        sql.append("GT_MASTER.CATEGORY, \n");
//        sql.append("GT_MASTER.CERTIFICATE_NUM, \n");
//        sql.append("GT_MASTER.CMS_NUMBER, \n");
//        sql.append("GT_MASTER.COMM_REF_NUM, \n");
//        sql.append("GT_MASTER.CONCATENATED_UID, \n");
//        sql.append("GT_MASTER.CONTRACT_AUTH_DATE, \n");
//        sql.append("GT_MASTER.CONTRACT_AUTH_DOC, \n");
//        sql.append("GT_MASTER.CONTRACT_POST_DATE, \n");
//        sql.append("GT_MASTER.COST, \n");
//        sql.append("GT_MASTER.CUSTODIAN, \n");
//        sql.append("GT_MASTER.DATE_CONFIRMED, \n");
//        sql.append("GT_MASTER.DATE_MODIFIED, \n");
//        sql.append("GT_MASTER.DATE_SERVICE, \n");
//        sql.append("GT_MASTER.DELINQ_NOTICE_DATE, \n");
//        sql.append("GT_MASTER.DELINQ_NOTICE_SENT, \n");
//        sql.append("GT_MASTER.DEPT_NUMBER, \n");
//        sql.append("GT_MASTER.DUE_DATE, \n");
//        sql.append("GT_MASTER.ENVIRONMENT_NUM, \n");
//        sql.append("GT_MASTER.ESC_CALIB_DATE, \n");
//        sql.append("GT_MASTER.ESC_CALIB_LOGINID, \n");
//        sql.append("GT_MASTER.ESC_TRANS_DATE, \n");
//        sql.append("GT_MASTER.ESC_TRANS_LOGINID, \n");
//        sql.append("GT_MASTER.EXTENDED_COST, \n");
//        sql.append("GT_MASTER.FED_SUPPLY_CLASS, \n");
//        sql.append("GT_MASTER.FED_SUPPLY_CODE, \n");
//        sql.append("GT_MASTER.FIRMWARE_REVISION, \n");
//        sql.append("GT_MASTER.FIXED_ASSET_NUMBER, \n");
//        sql.append("GT_MASTER.FREQUENCY, \n");
//        sql.append("GT_MASTER.FREQUENCY_TYPE, \n");
//        sql.append("GT_MASTER.FREQ_CHANGE_DATE, \n");
//        sql.append("GT_MASTER.GAUGE_IDENTITY, \n");
//        sql.append("GT_MASTER.GTYPE, \n");
//        sql.append("GT_MASTER.GT_MASTER_MTSN, \n");
//        sql.append("GT_MASTER.GT_MASTER_PK, \n");
//        sql.append("GT_MASTER.GT_STATUS_CODE, \n");
//        sql.append("GT_MASTER.INDUSTRIAL_SEC_CLASS, \n");
//        sql.append("GT_MASTER.INV_DATE, \n");
//        sql.append("GT_MASTER.INV_LAST_ACCOUNTED, \n");
//        sql.append("GT_MASTER.INV_POST_DATE, \n");
//        sql.append("GT_MASTER.INV_REF_DOC, \n");
//        sql.append("GT_MASTER.INV_REF_DOC_DATE, \n");
//        sql.append("GT_MASTER.IS_TEXT_REVISED, \n");
//        sql.append("GT_MASTER.LAST_ACTIVITY_DATE, \n");
//        sql.append("GT_MASTER.LAST_CAL_BY, \n");
//        sql.append("GT_MASTER.LAST_CAL_DATE, \n");
//        sql.append("GT_MASTER.LAST_PM_BY, \n");
//        sql.append("GT_MASTER.LINE_NUMBER, \n");
//        sql.append("GT_MASTER.LOANTYPE, \n");
//        sql.append("GT_MASTER.LOCATION, \n");
//        sql.append("GT_MASTER.LOCATION_CMNTS, \n");
//        sql.append("GT_MASTER.LOCATION_CODE, \n");
//        sql.append("GT_MASTER.MANUFACTURER, \n");
//        sql.append("GT_MASTER.MANUFACTURER_SN, \n");
//        sql.append("GT_MASTER.MODEL_NUM, \n");
//        sql.append("GT_MASTER.NATIONAL_STOCKROOM_NUMBER, \n");
//        sql.append("GT_MASTER.NATO_STOCKROOM_NUMBER, \n");
//        sql.append("GT_MASTER.ORIG_FREQUENCY, \n");
//        sql.append("GT_MASTER.OTHER_STOCKROOM_NUMBER, \n");
//        sql.append("GT_MASTER.OWNING_CONTRACT, \n");
//        sql.append("GT_MASTER.OWNING_DEPARTMENT, \n");
//        sql.append("GT_MASTER.OWNING_ORGANIZATION, \n");
//        sql.append("GT_MASTER.PART_NUMBER, \n");
//        sql.append("GT_MASTER.PART_REVISION, \n");
//        sql.append("GT_MASTER.PASS_FAIL, \n");
//        sql.append("GT_MASTER.PM_GTSN, \n");
//        sql.append("GT_MASTER.PM_STATUS, \n");
//        sql.append("GT_MASTER.PO_NUMBER, \n");
//        sql.append("GT_MASTER.PRIORITY, \n");
//        sql.append("GT_MASTER.PURCHASE_DATE, \n");
//        sql.append("GT_MASTER.RANGE_NUM, \n");
//        sql.append("GT_MASTER.RAW_UID, \n");
//        sql.append("GT_MASTER.RECALC_CAL_DUE, \n");
//        sql.append("GT_MASTER.RECALC_CAL_STATUS_DATE, \n");
//        sql.append("GT_MASTER.R_STATUS, \n");
//        sql.append("GT_MASTER.SITE_CODE, \n");
//        sql.append("GT_MASTER.SKILL_LEVEL, \n");
//        sql.append("GT_MASTER.STATUS_CODE_DATE, \n");
//        sql.append("GT_MASTER.STATUS_CODE_LOGIN, \n");
//        sql.append("GT_MASTER.STOCK_ROOM, \n");
//        sql.append("GT_MASTER.STORED_UID, \n");
//        sql.append("GT_MASTER.SUBDIVIDED, \n");
//        sql.append("GT_MASTER.TECHNICIAN, \n");
//        sql.append("GT_MASTER.TEST_STATION_NUM, \n");
//        sql.append("GT_MASTER.TOOL_CLASS, \n");
//        sql.append("GT_MASTER.TOOL_CRITICALITY_CODE, \n");
//        sql.append("GT_MASTER.TOOL_FAMILY, \n");
//        sql.append("GT_MASTER.TOOL_LIMITATION_ATTACH_GRP, \n");
//        sql.append("GT_MASTER.TOOL_LIMITATION_CODE, \n");
//        sql.append("GT_MASTER.TOOL_LIMITATION_MTSN, \n");
//        sql.append("GT_MASTER.TOOL_NUM, \n");
//        sql.append("GT_MASTER.TOOL_NUM_COST, \n");
//        sql.append("GT_MASTER.TOOL_NUM_DESC, \n");
//        sql.append("GT_MASTER.TOOL_NUM_REV, \n");
//        sql.append("GT_MASTER.TOOL_QUANTITY, \n");
//        sql.append("GT_MASTER.TOTAL_NUM_USES, \n");
//        sql.append("GT_MASTER.TRANS_OUT_DISPLAY_MESSAGE, \n");
//        sql.append("GT_MASTER.UID_CONFIRMED, \n");
//        sql.append("GT_MASTER.UNIT_OF_MEASURE, \n");
//        sql.append("GT_MASTER.USE_AS_FREQ_ADJ, \n");
//        sql.append("GT_MASTER.USE_AS_TST_STATION, \n");
//        sql.append("GT_MASTER.V_NUMBER, \n");
//        sql.append("GT_MASTER.WEAR_TOLERRANCE, \n");
//        sql.append("GT_MASTER.WEIGHT, \n");
//        sql.append("GT_MASTER.WHO_CONFIRMED, \n");
//        sql.append("GT_MASTER.WHO_MODIFIED, \n");
//        sql.append("GT_MASTER.STORAGE_TYPE, \n");
//        sql.append("GT_MASTER.SET_ALLOC_MAT_CURE_ON_OP_COMP, \n");
//        sql.append("GT_MASTER.INIT_MACH_HANDL_EXP_IN_SFE, \n");
//        sql.append("GT_MASTER.USE_ASSET_STOCK_LOC_REL, \n");
//        sql.append("GT_MASTER.WAREHOUSE, \n");
//
//        // Additional columns from joins
//        sql.append("(SELECT MIN(PM_DUE_DATE) FROM GT_PREVENT_MAINTENANCE WHERE TOOL_NUM = GT_MASTER.TOOL_NUM AND BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND PM_COMPLETE = 'F') FIRST_PM_DUE_DATE, \n");
//        sql.append("G_LOCATION_CODES.PRIMARY_LOCATION_CONTACT, \n");
//        sql.append("G_LOCATION_CODES.SECONDARY_LOCATION_CONTACT, \n");
//        sql.append("G_LOCATION_CODES.ALTERNATE_LOCATION_CONTACT, \n");
//        sql.append("GT_LOCATION.PRIMARY_GT_LOCATION_CONTACT, \n");
//        sql.append("GT_LOCATION.SECONDARY_GT_LOCATION_CONTACT, \n");
//
//        // Composite key
//        sql.append(compositeKeyExpression).append(" AS compositeKey");
//
//        // Dynamic selections
//        if (selects != null && !selects.isEmpty()) {
//            for (SelectDTO s : selects) {
//                sql.append(", \n");
//                sql.append(s.getDbField());
//                sql.append(" AS ");
//                sql.append(s.getSelectAs());
//            }
//        }
//
//        sql.append(" \n");
//        return sql.toString();
//    }

    private String getCompositeKeyExpression(List<String> joins) {
        List<String> pkList = new ArrayList<>(Arrays.asList(
                "GT_MASTER.GT_MASTER_PK"
        ));

        if (StringHelper.stringListHasSubstring(joins, "GT_PREVENT_MAINTENANCE ")) {
            pkList.add("GT_PREVENT_MAINTENANCE.GT_PREVENT_MAINTENANCE_PK");
        }
        if (StringHelper.stringListHasSubstring(joins, "G_LOCATION_CODES ")) {
            pkList.add("G_LOCATION_CODES.G_LOCATION_CODES_PK");
        }
        if (StringHelper.stringListHasSubstring(joins, "GT_LOCATION ")) {
            pkList.add("GT_LOCATION.GT_LOCATION_PK");
        }

        return getNestedConcatString(pkList, "'|'").toString();
    }

    public Consumer<NativeQuery<Object[]>> getQueryParametersSetter(List<String> buList,
                                                                    String active,
                                                                    String stockRoom,
                                                                    String toolType,
                                                                    String loginId,
                                                                    List<String> securityGroups,
                                                                    String allowCombAccessToTooltypes,
                                                                    boolean toolTypeSpecified,
                                                                    boolean stockRoomSpecified,
                                                                    QueryOptionsDTO qOptions,
                                                                    StringBuilder sql) {
        return query -> {
            query.setParameter("businessUnit", buList.get(0));
            query.setParameterList("buList", buList);
            query.setParameter("active", active);
            query.setParameterList("securityGroups", securityGroups);
            query.setParameter("loginId", loginId);
            if (sql.indexOf("buList") > 0) {
                query.setParameterList("buList", buList);
            }
            if(!isNullorEmpty(stockRoom) && (!stockRoomSpecified || !"T".equals(allowCombAccessToTooltypes))) {
                query.setParameter("stockRoom", stockRoom);
            }
            if(!isNullorEmpty(toolType) && (!toolTypeSpecified || !"T".equals(allowCombAccessToTooltypes))) {
                query.setParameter("toolType", toolType);
            }
            Map<String, List> vars = qOptions.getLists();
            for(String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for(String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }
        };
    }

    public BinaryOperator<String> getAdditionalFilterApplier() {
        return (currentCteName, newCteName) -> String.format("""
        ,
        %s AS (
            SELECT RankedQuery.* FROM (
                SELECT alias.*,
                       ROW_NUMBER() OVER (PARTITION BY alias.GT_MASTER_PK ORDER BY alias.GT_MASTER_PK) AS rn
                FROM %s alias
            ) RankedQuery
            WHERE rn = 1
        )
        """, newCteName, currentCteName);
    }

    private Pair<Long, List<GtMasterDTO>> prepareGtMasterList(List<Object[]> queryResponse, List<SelectDTO> selects) {
        long totalCount = 0;
        List<GtMasterDTO> response = new ArrayList<>();

        for (Object[] item : queryResponse) {
            GtMasterDTO newRec = arrayToGtMasterRecord(item, selects);

            if (response.isEmpty() && item[item.length - 1] != null) {
                totalCount = ((Number) item[item.length - 1]).longValue();
            }

            response.add(newRec);
        }

        return new Pair<>(totalCount, response);
    }

    public GtMaster getGtMasterByPk(long gtMasterPk) {
        Session session = sessionFactory.getCurrentSession();
        return session.get(GtMaster.class, gtMasterPk);
    }
    
    public void saveOrUpdateTransactionInAndGtMaster(Object transactionInObject, GtMaster gtMaster) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.update(transactionInObject);
            session.update(gtMaster);
            GtMasterHist gtMasterHist = new GtMasterHist();
            PropertyHelper.copyProperties(gtMaster, gtMasterHist);
            session.save(gtMasterHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    public void saveOrUpdateGtMasterHist(GtMasterHist gtMasterHist) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(2000);
            session.save(gtMasterHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public List<GtTransactionInFromSupplierDTO> getTransactionInFromSupplierList(List<String> toolNumList, String businessUnit, List<String> businessUnitList,
            String gtype, String stockRoom) {
        List<GtTransactionInFromSupplierDTO> response = new ArrayList<>();
        List<String> allToolNumList = new ArrayList<>();
        List<String> parentToolNumList = new ArrayList<>();
        boolean firstLoop = true;
        do {
            StringBuilder sql = new StringBuilder(3000);
            sql.append(" SELECT GT_MASTER.TOOL_NUM, ");
            sql.append("        GT_MASTER.TOOL_NUM_DESC, ");
            sql.append("        GT_MASTER.TEST_STATION_NUM, ");
            sql.append("        GT_VEND_USE.OUT_LOCATION, ");
            sql.append("        GT_MASTER.V_NUMBER, ");
            sql.append("        G_VENDOR.V_NAME, ");
            sql.append("        GT_MASTER.SITE_CODE, ");
            sql.append("        GT_VEND_USE.SHIPPER_NUMBER, ");
            sql.append("        GT_VEND_USE.SHIPPER_DATE, ");
            sql.append("        GT_MASTER.PART_NUMBER, ");
            sql.append("        G_ITEM_MASTER.PART_DESC, ");
            sql.append("        GT_MASTER.PART_REVISION, ");
            sql.append("        GT_MASTER.LAST_CAL_DATE, ");
            sql.append("        GT_MASTER.PO_NUMBER, ");
            sql.append("        GT_MASTER.LINE_NUMBER, ");
            sql.append("        GT_MASTER.DUE_DATE, ");
            sql.append("        GT_VEND_USE.OUT_DATE, ");
            sql.append("        GT_VEND_USE.OUT_STOCK_ROOM, ");
            sql.append("        GT_MASTER.CONTRACT_AUTH_DOC, ");
            sql.append("        GT_MASTER.GT_STATUS_CODE, ");
            sql.append("        GT_MASTER.CERTIFICATE_NUM, ");
            sql.append("        GT_VEND_USE.SUPPLIER_AUTH_DOC, ");
            sql.append("        GT_VEND_USE.SUPPLIER_AUTH_DATE, ");
            sql.append("        GT_MASTER.CAL_DUE_DATE, ");
            sql.append("        GT_VEND_USE.IN_DATE_COMPLETED, ");
            sql.append("        GT_MASTER.LOCATION, ");
            sql.append("        GT_MASTER.GT_MASTER_PK, ");
            sql.append("        GT_MASTER.STOCK_ROOM, ");
            sql.append("        GT_MASTER.GTYPE, ");
            sql.append("        GT_MASTER.FREQUENCY, ");
            sql.append("        GT_MASTER.FREQUENCY_TYPE, ");
            sql.append("        GT_MASTER.CAL_INT_OR_EXT, ");
            sql.append("        GT_VEND_USE.GT_VEND_USE_PK, ");
            sql.append("        GT_MASTER.CONTRACT_AUTH_DATE, ");
            sql.append("        (SELECT Count(*) ");
            sql.append("         FROM   GT_PREVENT_MAINTENANCE ");
            sql.append("         WHERE  TOOL_NUM = GT_MASTER.TOOL_NUM ");
            sql.append("                AND PM_TYPE = 'Interval' ");
            sql.append("                AND BUSINESS_UNIT = :businessUnit ) AS INTERVAL_COUNT, ");
            sql.append("        (SELECT Count(*) ");
            sql.append("         FROM   GT_PREVENT_MAINTENANCE ");
            sql.append("         WHERE  TOOL_NUM = GT_MASTER.TOOL_NUM ");
            sql.append("                AND PM_TYPE = 'Uses' ");
            sql.append("                AND BUSINESS_UNIT = :businessUnit ) AS USES_COUNT, ");
            sql.append("        GT_MASTER.BUSINESS_UNIT, ");
            sql.append("        GT_VEND_USE.VEND_USE_OUT_MTSN, ");
            sql.append("        GT_MASTER.USE_ASSET_STOCK_LOC_REL ");
            sql.append(" FROM   GT_MASTER ");
            sql.append("        LEFT JOIN GT_VEND_USE ");
            sql.append("               ON ( GT_MASTER.TOOL_NUM = GT_VEND_USE.TOOL_NUM ) ");
            sql.append("                  AND ( GT_MASTER.BUSINESS_UNIT = GT_VEND_USE.BUSINESS_UNIT ) ");
            sql.append("        LEFT JOIN G_VENDOR ");
            sql.append("               ON ( GT_MASTER.V_NUMBER = G_VENDOR.V_NUMBER ");
            sql.append("                    AND G_VENDOR.BUSINESS_UNIT IN :businessUnitList ) ");
            sql.append("        LEFT JOIN G_ITEM_MASTER ");
            sql.append("               ON ( GT_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
            sql.append("                    AND G_ITEM_MASTER.BUSINESS_UNIT IN :businessUnitList ) ");
            sql.append(" WHERE  ( GT_VEND_USE.GTYPE = :gtype ) ");
            sql.append("        AND ( GT_VEND_USE.OUT_STOCK_ROOM = :stockRoom ) ");
            sql.append("        AND GT_VEND_USE.BUSINESS_UNIT = :businessUnit ");
            sql.append("        AND ( GT_VEND_USE.TOOL_NUM_STATUS = 'O' ) ");
            sql.append("        AND GT_MASTER.R_STATUS = 'A' ");
            sql.append("        AND GT_MASTER.GT_STATUS_CODE = 'OS' ");
            if (firstLoop) {
                sql.append(" AND GT_MASTER.TOOL_NUM IN :toolNumList ");
            } else {
                sql.append(" AND GT_MASTER.TEST_STATION_NUM IN :parentToolNumList ");
                sql.append(" AND GT_MASTER.TOOL_NUM NOT IN :allToolNumList ");
            }
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("gtype", gtype);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("stockRoom", stockRoom);
            query.setParameterList("businessUnitList", businessUnitList);
            if (firstLoop) {
                query.setParameterList("toolNumList", toolNumList);
            } else {
                query.setParameterList("parentToolNumList", parentToolNumList);
                query.setParameterList("allToolNumList", allToolNumList);
            }
            firstLoop = false;
            List<Object[]> queryList = query.list();
            parentToolNumList.clear();
            queryList.forEach((element) -> {
                GtTransactionInFromSupplierDTO record = new GtTransactionInFromSupplierDTO(element);
                response.add(record);
                allToolNumList.add(record.getToolNum());
                parentToolNumList.add(record.getToolNum());
            });
        } while (!parentToolNumList.isEmpty());
        return response;
    }
    
    public List<GtMaster> findAssetNumberList(FindFormAssetNumberRequestDTO req, String RStatus, List<String> assetFamilyList) {
        List<GtMaster> response= new ArrayList<>();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();

        if (!isNullorEmpty(req.getCurrentToolNum())) {
            conditions.add(new QueryCondition(ConditionType.NE, "toolNum", req.getCurrentToolNum()));
        }
        if (!isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }
        if (!isNullorEmpty(req.getToolNumDesc())) {
            if (req.getToolNumDesc().contains("%") || req.getToolNumDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumDesc", req.getToolNumDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumDesc", req.getToolNumDesc()));
            }
        }
        if (!isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
        if (!isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "stockRoom", req.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", req.getStockRoom()));
            }
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "partNumber", req.getPartNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
            }
        }
        if (!isNullorEmpty(req.getCategory())) {
            if (req.getCategory().contains("%") || req.getCategory().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "category", req.getCategory()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "category", req.getCategory()));
            }
        }
        if (!isNullorEmpty(req.getLocationCode())) {
            if (req.getLocationCode().contains("%") || req.getLocationCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "locationCode", req.getLocationCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "locationCode", req.getLocationCode()));
            }
        }
        if (!isNullorEmpty(req.getLocation())) {
            if (req.getLocation().contains("%") || req.getLocation().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "location", req.getLocation()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "location", req.getLocation()));
            }
        }
        if (!isNullorEmpty(req.getCalStandard())) {
            if (req.getCalStandard().contains("%") || req.getCalStandard().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStandard", req.getCalStandard()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStandard", req.getCalStandard()));
            }
        }
        if (!isNullorEmpty(req.getManufacturerSn())) {
            if (req.getManufacturerSn().contains("%") || req.getManufacturerSn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturerSn", req.getManufacturerSn()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturerSn", req.getManufacturerSn()));
            }
        }
        if (!isNullorEmpty(req.getRangeNum())) {
            if (req.getRangeNum().contains("%") || req.getRangeNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "rangeNum", req.getRangeNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "rangeNum", req.getRangeNum()));
            }
        }
        if (!isNullorEmpty(req.getVnumber())) {
            if (req.getVnumber().contains("%") || req.getVnumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "VNumber", req.getVnumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", req.getVnumber()));
            }
        }
        if (!isNullorEmpty(req.getOwningOrganization())) {
            if (req.getOwningOrganization().contains("%") || req.getOwningOrganization().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "owningOrganization", req.getOwningOrganization()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "owningOrganization", req.getOwningOrganization()));
            }
        }
        if (!isNullorEmpty(req.getToolFamily()) && (assetFamilyList.isEmpty() || assetFamilyList.size() == 1)) {
            if (req.getToolFamily().contains("%") || req.getToolFamily().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolFamily", req.getToolFamily()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolFamily", req.getToolFamily()));
            }
        }
        if(!assetFamilyList.isEmpty() && assetFamilyList.size() > 1) {
            conditions.add(new QueryCondition(ConditionType.IN, "toolFamily", assetFamilyList));
        }
        if(req.getStatusList() != null && req.getStatusList().size() > 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "gtStatusCode", req.getStatusList()));
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "toolNum"));
        response = queryList(GtMaster.class, conditions, orderConditions);
        return response;
    }
    
    public List<GtTransactionInFromTransferDTO> getTransactionInFromTransferList(List<String> toolNumList, String inToolType, String inStockRoom, String businessUnit, List<String> businessUnitList) {
        List<String> childToolNumList = new ArrayList<>();
        List<String> parentToolNumList = new ArrayList<>();
        List<GtTransactionInFromTransferDTO> response = new ArrayList<>();
        boolean firstLoop = true;
        
        do {
            StringBuilder sql = new StringBuilder(3000);
            sql.append(" SELECT GT_MASTER.GT_MASTER_PK, GT_MASTER.TOOL_NUM, GT_MASTER.TEST_STATION_NUM, GT_MASTER.TOOL_NUM_DESC, \n");
            sql.append(" GT_MASTER.PART_NUMBER, GT_MASTER.PART_REVISION, GT_MASTER.CAL_DUE_DATE, GT_MASTER.UNIT_OF_MEASURE, \n");
            sql.append(" GT_MASTER.GT_STATUS_CODE, GT_MASTER.SKILL_LEVEL, GT_MASTER.RECALC_CAL_DUE, GT_MASTER.STATUS_CODE_DATE, \n");
            sql.append(" GT_MASTER.RECALC_CAL_STATUS_DATE, GT_MASTER.BUSINESS_UNIT, \n");
            sql.append(" GT_TRANS_USE.GT_TRANS_USE_PK, GT_TRANS_USE.OUT_TOOL_TYPE, GT_TRANS_USE.OUT_STOCK_ROOM, \n");
            sql.append(" GT_TRANS_USE.OUT_LOCATION, GT_TRANS_USE.OUT_QTY, GT_TRANS_USE.IN_TOOL_TYPE, GT_TRANS_USE.IN_STOCK_ROOM, \n");
            sql.append(" GT_TRANS_USE.IN_LOCATION, GT_TRANS_USE.IN_QTY, GT_TRANS_USE.OUT_EMPLOYEE, GT_TRANS_USE.OUT_DATE, GT_TRANS_USE.TRANS_USE_OUT_MTSN, \n");
            sql.append(" AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, \n");
            sql.append(" AC_IDS_BUM.DEPT_NUM, AC_IDS_BUM.WORK_SHIFT, \n");
            sql.append(" G_ITEM_MASTER.PART_DESC, \n");
            sql.append(" GT_MASTER.LOCATION, \n");
            sql.append(" (SELECT Count(*) FROM   GT_PREVENT_MAINTENANCE \n");
            sql.append(" WHERE  TOOL_NUM = GT_MASTER.TOOL_NUM \n");
            sql.append(" AND PM_TYPE = 'Interval' \n");
            sql.append(" AND BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT) AS INTERVAL_COUNT, \n");
            sql.append(" GT_MASTER.USE_ASSET_STOCK_LOC_REL ");
            sql.append(" FROM GT_MASTER GT_MASTER \n");
            sql.append(" LEFT JOIN GT_TRANS_USE GT_TRANS_USE ON \n");
            sql.append(" (GT_MASTER.TOOL_NUM = GT_TRANS_USE.TOOL_NUM AND GT_MASTER.BUSINESS_UNIT = GT_TRANS_USE.BUSINESS_UNIT) \n");
            sql.append(" LEFT JOIN AC_IDS ON \n");
            sql.append(" (GT_TRANS_USE.OUT_EMPLOYEE = AC_IDS.LOGINID) \n");
            sql.append(" LEFT JOIN AC_IDS_BUM ON \n");
            sql.append(" (GT_TRANS_USE.OUT_EMPLOYEE = AC_IDS_BUM.LOGINID AND GT_TRANS_USE.BUSINESS_UNIT = AC_IDS_BUM.BUSINESS_UNIT) \n");
            sql.append(" LEFT JOIN G_ITEM_MASTER ON \n");
            sql.append(" (GT_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND GT_MASTER.BUSINESS_UNIT IN (:businessUnitList)) \n");
            sql.append(" WHERE GT_TRANS_USE.TOOL_NUM_STATUS = 'O' \n");
            sql.append(" AND GT_MASTER.R_STATUS = 'A' \n");
            sql.append(" AND GT_TRANS_USE.BUSINESS_UNIT = :businessUnit \n");
            sql.append(" AND GT_TRANS_USE.IN_TOOL_TYPE = :inToolType \n");
            sql.append(" AND GT_TRANS_USE.IN_STOCK_ROOM = :inStockRoom \n");
            
            if(firstLoop) {
                sql.append(" AND GT_MASTER.TOOL_NUM IN (:toolNumList) \n");
            } else {
                sql.append(" AND GT_MASTER.TEST_STATION_NUM IN (:parentToolNumList) \n");
                sql.append(" AND GT_MASTER.TOOL_NUM NOT IN (:childToolNumList) \n");
            }
            
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("businessUnitList", businessUnitList);
            query.setParameter("inToolType", inToolType);
            query.setParameter("inStockRoom", inStockRoom);
            
            if (firstLoop) {
                query.setParameterList("toolNumList", toolNumList);
                firstLoop = false;
            } else {
                query.setParameterList("parentToolNumList", parentToolNumList);
                query.setParameterList("childToolNumList", childToolNumList);
            }
            
            List<Object[]> queryList = query.list();
            parentToolNumList.clear();
            queryList.forEach((element) -> {
                GtTransactionInFromTransferDTO record = new GtTransactionInFromTransferDTO(element);
                response.add(record);
                childToolNumList.add(record.getToolNum());
                parentToolNumList.add(record.getToolNum());
            });
        } while(!parentToolNumList.isEmpty());
        
        return response;
    }
    
    public List<GtTransactionInByEmployeeRequestDTO> getTransactionInByEmployeeList(List<String> toolNumList, 
            String businessUnit, List<String> businessUnitList, String gtype, String stockRoom){
        List<GtTransactionInByEmployeeRequestDTO> response = new ArrayList<>();
        List<String> allToolNumList = new ArrayList<>();
        List<String> parentToolNumList = new ArrayList<>();
        boolean firstLoop = true;
        do{
          StringBuilder sql = new StringBuilder(3000);
          sql.append(" SELECT GT_MASTER.TOOL_NUM, ");
          sql.append("        GT_MASTER.TOOL_NUM_DESC, ");
          sql.append("        GT_MASTER.TEST_STATION_NUM, ");
          sql.append("        GT_MASTER.CAL_DUE_DATE, ");
          sql.append("        GT_MASTER.DUE_DATE, ");
          sql.append("        GT_MASTER.PART_NUMBER, ");
          sql.append("        GT_MASTER.PART_REVISION, ");
          sql.append("        GT_MASTER.UNIT_OF_MEASURE, ");
          sql.append("        GT_MASTER.RECALC_CAL_DUE, ");
          sql.append("        GT_MASTER.GT_STATUS_CODE, ");
          sql.append("        GT_MASTER.TOOL_CRITICALITY_CODE, ");
          sql.append("        GT_MASTER.PRIORITY, ");
          sql.append("        GT_MASTER.LOCATION, ");
          sql.append("        GT_MASTER.STOCK_ROOM, ");
          sql.append("        GT_MASTER.GTYPE, ");
          sql.append("        GT_MASTER.FREQUENCY, ");
          sql.append("        GT_MASTER.FREQUENCY_TYPE, ");
          sql.append("        GT_TOOL_USE.OUT_DATE, ");
          sql.append("        GT_TOOL_USE.WORK_ORDER, ");
          sql.append("        GT_TOOL_USE.PROJECT, ");
          sql.append("        GT_TOOL_USE.OUT_EMPLOYEE, ");
          sql.append("        GT_TOOL_USE.OUT_LOCATION, ");
          sql.append("        GT_TOOL_USE.OUT_STOCK_ROOM, ");
          sql.append("        GT_TOOL_USE.IN_LOCATION, ");
          sql.append("        GT_TOOL_USE.OUT_QTY, ");
          sql.append("        GT_TOOL_USE.ISSUED_TO_LOCATION, ");
          sql.append("        GT_TOOL_USE.TOOL_USE_OUT_MTSN, ");
          sql.append("        GT_MASTER.LOCATION_CODE, ");
          sql.append("        G_ITEM_MASTER.PART_DESC, ");
          sql.append("        GT_MASTER.GT_MASTER_PK, ");
          sql.append("        GT_TOOL_USE.GT_TOOL_USE_PK, ");
          sql.append("        AC_IDS.FIRSTNAME, ");
          sql.append("        AC_IDS.LASTNAME, ");
          sql.append("        AC_IDS_BUM.DEPT_NUM, ");
          sql.append("        (SELECT Count(*) ");
          sql.append("         FROM   GT_PREVENT_MAINTENANCE ");
          sql.append("         WHERE  TOOL_NUM = GT_MASTER.TOOL_NUM ");
          sql.append("                AND PM_TYPE = 'Interval' ");
          sql.append("                AND BUSINESS_UNIT = :businessUnit ) AS INTERVAL_COUNT, ");
          sql.append("        GT_MASTER.BUSINESS_UNIT, ");
          sql.append("        GT_MASTER.USE_ASSET_STOCK_LOC_REL ");
          sql.append(" FROM   GT_MASTER ");
          sql.append("        LEFT JOIN GT_TOOL_USE ");
          sql.append("              ON ( GT_MASTER.TOOL_NUM = GT_TOOL_USE.TOOL_NUM )");
          sql.append("                  AND ( GT_MASTER.BUSINESS_UNIT = GT_TOOL_USE.BUSINESS_UNIT )");
          sql.append("        LEFT JOIN G_ITEM_MASTER ");
          sql.append("              ON ( GT_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
          sql.append("                  AND G_ITEM_MASTER.BUSINESS_UNIT IN :businessUnitList ) ");
          sql.append("        LEFT JOIN AC_IDS ");
          sql.append("              ON ( AC_IDS.LOGINID = GT_TOOL_USE.OUT_EMPLOYEE ) ");
          sql.append("        LEFT JOIN AC_IDS_BUM ");
          sql.append("              ON ( AC_IDS_BUM.LOGINID = GT_TOOL_USE.OUT_EMPLOYEE ");
          sql.append("                  AND AC_IDS_BUM.BUSINESS_UNIT = :businessUnit ) ");
          sql.append(" WHERE  ( GT_TOOL_USE.GTYPE = :gtype ) ");
          sql.append("        AND ( GT_TOOL_USE.OUT_STOCK_ROOM = :stockRoom ) ");
          sql.append("        AND GT_TOOL_USE.BUSINESS_UNIT = :businessUnit ");
          sql.append("        AND ( GT_TOOL_USE.TOOL_NUM_STATUS = 'O' ) ");
          sql.append("        AND GT_MASTER.R_STATUS = 'A' ");
          sql.append("        AND GT_MASTER.GT_STATUS_CODE = 'OE' ");
          if(firstLoop){
              sql.append(" AND GT_MASTER.TOOL_NUM IN :toolNumList ");
          } else{
              sql.append(" AND GT_MASTER.TEST_STATION_NUM IN :parentToolNumList ");
              sql.append(" AND GT_MASTER.TOOL_NUM NOT IN :allToolNumList ");
          }
          Session session = sessionFactory.getCurrentSession();
          NativeQuery query = session.createNativeQuery(sql.toString());
          query.setParameter("gtype", gtype);
          query.setParameter("businessUnit", businessUnit);
          query.setParameter("stockRoom", stockRoom);
          query.setParameterList("businessUnitList", businessUnitList);
          if(firstLoop){
              query.setParameterList("toolNumList", toolNumList);
          } else{
              query.setParameterList("parentToolNumList", parentToolNumList);
              query.setParameterList("allToolNumList", allToolNumList);
          }
          firstLoop = false;
          List<Object[]> queryList = query.list();
          parentToolNumList.clear();
          queryList.forEach((element) -> {
              GtTransactionInByEmployeeRequestDTO record = new GtTransactionInByEmployeeRequestDTO(element);
              response.add(record);
              allToolNumList.add(record.getToolNum());
              parentToolNumList.add(record.getToolNum());
          });
        } while(!parentToolNumList.isEmpty());
        return response;
    }
    
    public List<GtTransactionInFromCustomerDTO> getTransactionInFromCustomerList(List<String> toolNumList, 
            String businessUnit, List<String> businessUnitList, String gtype, String stockRoom, String customer){
        List<GtTransactionInFromCustomerDTO> response = new ArrayList<>();
        List<String> allToolNumList = new ArrayList<>();
        List<String> parentToolNumList = new ArrayList<>();
        boolean firstLoop = true;
        do{
          StringBuilder sql = new StringBuilder(3000);
          sql.append(" SELECT GT_MASTER.TOOL_NUM, ");
          sql.append("        GT_MASTER.TEST_STATION_NUM, ");
          sql.append("        GT_MASTER.TOOL_NUM_DESC, ");
          sql.append("        GT_MASTER.PART_NUMBER, ");
          sql.append("        G_ITEM_MASTER.PART_DESC, ");
          sql.append("        GT_MASTER.PART_REVISION, ");
          sql.append("        GT_MASTER.TRANS_OUT_DISPLAY_MESSAGE, ");
          sql.append("        GT_MASTER.GT_STATUS_CODE, ");
          sql.append("        GT_MASTER.STATUS_CODE_DATE, ");
          sql.append("        GT_MASTER.RECALC_CAL_STATUS_DATE, ");
          sql.append("        G_CUSTOMER.CUSTOMER_NAME, ");
          sql.append("        GT_CUST_TRANS.IN_STOCK_ROOM, ");
          sql.append("        GT_MASTER.STORED_UID, ");
          sql.append("        GT_MASTER.CONCATENATED_UID, ");
          sql.append("        GT_CUST_TRANS.CUSTOMER_NUMBER, ");
          sql.append("        GT_CUST_TRANS.CUST_USE_OUT_MTSN, ");
          sql.append("        GT_MASTER.OWNING_CONTRACT, ");
          sql.append("        GT_CUST_TRANS.PROGRAM_CODE, ");
          sql.append("        GT_CUST_TRANS.RECEIVING_DOCUMENT, ");
          sql.append("        GT_MASTER.CONTRACT_AUTH_DOC, ");
          sql.append("        GT_MASTER.LOCATION, ");
          sql.append("        GT_MASTER.CONTRACT_AUTH_DATE, ");
          sql.append("        GT_MASTER.CONTRACT_POST_DATE, ");
          sql.append("        GT_MASTER.CAL_DUE_DATE, ");
          sql.append("        GT_MASTER.GT_MASTER_PK, ");
          sql.append("        GT_MASTER.STOCK_ROOM, ");
          sql.append("        GT_MASTER.GTYPE, ");
          sql.append("        GT_MASTER.FREQUENCY, ");
          sql.append("        GT_MASTER.FREQUENCY_TYPE, ");
          sql.append("        GT_CUST_TRANS.GT_CUST_TRANS_PK, ");
          sql.append("        (SELECT Count(*) ");
          sql.append("         FROM   GT_PREVENT_MAINTENANCE ");
          sql.append("         WHERE  TOOL_NUM = GT_MASTER.TOOL_NUM ");
          sql.append("                AND PM_TYPE = 'Interval' ");
          sql.append("                AND BUSINESS_UNIT = :businessUnit ) AS INTERVAL_COUNT, ");
          sql.append("        GT_MASTER.BUSINESS_UNIT, ");
          sql.append("        GT_MASTER.USE_ASSET_STOCK_LOC_REL ");
          sql.append(" FROM   GT_MASTER ");
          sql.append("        LEFT JOIN GT_CUST_TRANS ");
          sql.append("              ON ( GT_MASTER.TOOL_NUM = GT_CUST_TRANS.TOOL_NUM ) ");
          sql.append("                  AND ( GT_MASTER.BUSINESS_UNIT = GT_CUST_TRANS.BUSINESS_UNIT ) ");
          sql.append("        LEFT JOIN G_ITEM_MASTER ");
          sql.append("              ON ( GT_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ");
          sql.append("                  AND G_ITEM_MASTER.BUSINESS_UNIT IN :businessUnitList ) ");
          sql.append("        LEFT JOIN G_CUSTOMER ");
          sql.append("              ON ( G_CUSTOMER.CUSTOMER_NUMBER = GT_CUST_TRANS.CUSTOMER_NUMBER ");
          sql.append("                  AND G_CUSTOMER.BUSINESS_UNIT IN :businessUnitList ) ");
          sql.append(" WHERE ( GT_CUST_TRANS.GTYPE = :gtype ) ");
          sql.append("       AND ( GT_CUST_TRANS.OUT_STOCK_ROOM = :stockRoom ) ");
          sql.append("       AND ( GT_CUST_TRANS.BUSINESS_UNIT = :businessUnit ) ");
          sql.append("       AND ( GT_CUST_TRANS.TOOL_NUM_STATUS = 'O' ) ");
          sql.append("       AND ( GT_MASTER.R_STATUS = 'A' ) ");
          sql.append("       AND ( GT_MASTER.GT_STATUS_CODE = 'OC' ) ");
          if (firstLoop) {
            sql.append(" AND GT_MASTER.TOOL_NUM IN :toolNumList ");
          } else {
            sql.append(" AND GT_MASTER.TEST_STATION_NUM IN :parentToolNumList ");
            sql.append(" AND GT_MASTER.TOOL_NUM NOT IN :allToolNumList ");
          }
          if (!isNull(customer) && !customer.isEmpty()) {
              sql.append(" AND GT_CUST_TRANS.CUSTOMER_NUMBER = :customer");
          }
          Session session = sessionFactory.getCurrentSession();
          NativeQuery query = session.createNativeQuery(sql.toString());
          query.setParameter("gtype", gtype);
          query.setParameter("businessUnit", businessUnit);
          query.setParameter("stockRoom", stockRoom);
          query.setParameterList("businessUnitList", businessUnitList);
          if (firstLoop) {
              query.setParameterList("toolNumList", toolNumList);
          } else {
              query.setParameterList("parentToolNumList", parentToolNumList);
              query.setParameterList("allToolNumList", allToolNumList);
          }
          if (!isNull(customer) && !customer.isEmpty()) {
              query.setParameter("customer", customer);
          }
          firstLoop = false;
          List<Object[]> queryList = query.list();
          parentToolNumList.clear();
          queryList.forEach((element) -> {
              GtTransactionInFromCustomerDTO record = new GtTransactionInFromCustomerDTO(element);
              response.add(record);
              allToolNumList.add(record.getToolNum());
              parentToolNumList.add(record.getToolNum());
          });
          
        } while(!parentToolNumList.isEmpty());
        
        return response;
        
    }
    
     public GtProcCalibResultsResponseDTO getGtCalibrationRecord(String businessUnit, long gtsn, String toolNum ){
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT GT_MASTER.FREQUENCY, \n" +
                "       GT_MASTER.FREQUENCY_TYPE,\n" +
                "       GT_MASTER.GT_STATUS_CODE,\n" +
                "       GT_MASTER.LOCATION_CODE,\n" +
                "       GT_CAL_RECORD.GTSN,\n" +
                "       GT_CAL_RECORD.START_DATE,\n" +
                "       GT_CAL_RECORD.COMPLETE_DATE,\n" +
                "       GT_CAL_RECORD.CAL_DUE_DATE     AS CR_CAL_DUE_DATE,\n" +
                "       GT_CAL_RECORD.NEXT_CAL_DATE,\n" +
                "       GT_CAL_RECORD.END_LOGINID,\n" +
                "       GT_CAL_RECORD.V_NUMBER         AS CR_V_NUMBER,\n" +
                "       GT_CAL_RECORD.SITE_CODE        AS CR_SITE_CODE,\n" +
                "       GT_CAL_RECORD.CAL_COMPLETE,\n" +
                "       GT_CAL_RECORD.PM_COMPLETE      AS CR_PM_COMPLETE,\n" +
                "       GT_CAL_RECORD.CERTIFICATE_NUM  AS CR_CERTIFICATE_NUM,\n" +
                "       GT_CAL_RECORD.CALIBRATION_COST AS CR_CALIBRATION_COST,\n" +
                "       GT_CAL_RECORD.CAL_ADJ_REQ,\n" +
                "       GT_CAL_RECORD.NCSN,\n" +
                "       GT_CAL_RECORD.CAL_PASS_FAIL,\n" +
                "       GT_CAL_RECORD.CAL_RECORD_MTSN,\n" +
                "       GT_CAL_RECORD.ATTACHMENT_GRP   AS REMARK_GRP,\n" +
                "       GT_CAL_RECORD.STARTED_BY       AS CAL_AUTHOR,\n" +
                "       GT_CAL_RECORD.WHO_MODIFIED     AS CAL_WHO_MODIFIED,\n" +
                "       GT_CAL_RECORD.DATE_MODIFIED    AS CAL_DATE_MODIFIED,\n" +
                "       GT_MASTER.CAL_STATUS           AS PM_STATUS, \n" +
                "       GT_MASTER.TOOL_NUM           AS TOOL_NUM \n" +
                "  FROM GT_MASTER \n" +
                "       LEFT JOIN GT_CAL_RECORD\n" +
                "           ON     (GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM)\n" +
                "              AND (GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) \n"+
                "   WHERE     (GT_CAL_RECORD.GTSN = :gtsn)\n" +
                    "       AND (GT_MASTER.TOOL_NUM = :toolNum)\n" +
                    "       AND (GT_MASTER.BUSINESS_UNIT = :businessUnit)");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);
        query.setParameter("toolNum", toolNum);
        logger.log(Level.INFO, "05. About to check GtProcCalibResultsResponseDTO uniqueness");
        Object[] queryResponse = (Object[]) query.uniqueResult();
        GtProcCalibResultsResponseDTO response = new GtProcCalibResultsResponseDTO(queryResponse);
        logger.log(Level.INFO, "06. Finished checking GtProcCalibResultsResponseDTO uniqueness :\n"+response);
        return response;
    }
     
     public List<GtCalRecordFamilyDTO> getGtCalRecordFamilyList(String agentOptionsBusinessUnit){
        StringBuilder sql = new StringBuilder(256);
        sql.append( " SELECT DISTINCT G2.TOOL_NUM, ");
        sql.append( "                 G2.FREQUENCY, ");
        sql.append( "                 G2.TOOL_NUM_REV, ");
        sql.append( "                 G2.TOOL_FAMILY, ");
        sql.append( "                 G3.GT_GOOD_CAL, ");
        sql.append( "                 G3.GT_BAD_CAL, ");
        sql.append( "                 G3.PRCNT_GOOD_FREQ, ");
        sql.append( "                 G3.PRCNT_BAD_FREQ, ");
        sql.append( "                 G3.MIN_FREQ, ");
        sql.append( "                 G3.MAX_FREQ ");
        sql.append( " FROM GT_CAL_RECORD G1, GT_MASTER G2, GT_TOOL_FAMILY G3 ");
        sql.append( " WHERE  G1.TOOL_NUM = G2.TOOL_NUM  ");
        sql.append( " AND G3.TOOL_FAMILY = G2.TOOL_FAMILY ");
        sql.append( " AND G1.BUSINESS_UNIT = G2.BUSINESS_UNIT  ");
        sql.append( " AND ((G1.COMPLETE_DATE >= G2.FREQ_CHANGE_DATE) OR (G2.FREQ_CHANGE_DATE IS NULL))  ");
        sql.append( " AND G2.R_STATUS = 'A'  ");
        sql.append( " AND G2.USE_AS_FREQ_ADJ = 'T'  ");
        sql.append( " AND G3.ACTIVATE_FREQ_ADJ = 'T'  ");
        sql.append( " AND G3.R_STATUS = 'A' ");
        sql.append( " AND G2.BUSINESS_UNIT = :agentOptionsBusinessUnit ");
        sql.append( " ORDER BY G2.TOOL_FAMILY, G2.TOOL_NUM ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("agentOptionsBusinessUnit", agentOptionsBusinessUnit);
        
        List<GtCalRecordFamilyDTO> response = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object[] item : queryResponse) {
            GtCalRecordFamilyDTO newRec = new GtCalRecordFamilyDTO(item);
            response.add( newRec );
        }
        
        return response;
     }
     
     public List<GtMaster> getGtMasterByStatus(List<String> gtStatusList, String agentBusinessUnit){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "gtStatusCode", gtStatusList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", agentBusinessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GtMaster> gtMaster = queryList(GtMaster.class, conditions);
        return gtMaster;
     }

    public List<GtMaster> getGtMasterByToolNumList(List<String> toolNumbers, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGtMasterByToolNumList(session, toolNumbers, businessUnit);
    }
     
     public List<GtMaster> getGtMasterByToolNumList(Session session, List<String> toolNumbers, String businessUnit){

        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "toolNum", toolNumbers));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        List<GtMaster> gtMaster = queryList(GtMaster.class, conditions, session);
        return gtMaster;
     }

    public List<GtMaster> getGtMasterByGType(String gtype, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GtMaster> gtMaster = queryList(GtMaster.class, conditions);
        return gtMaster;
    }
    
     public long getPassQuantity(String toolNum, String agentOptionsBusinessUnit){
        StringBuilder sql = new StringBuilder(256);
        sql.append( " SELECT COUNT(*) AS CNT  ");
        sql.append( " FROM GT_CAL_RECORD G1, GT_MASTER G2, GT_TOOL_FAMILY G3 ");
        sql.append( " WHERE G1.TOOL_NUM = G2.TOOL_NUM  ");
        sql.append( " AND G3.TOOL_FAMILY = G2.TOOL_FAMILY  ");
        sql.append( " AND G2.TOOL_NUM = :toolNum  ");
        sql.append( " AND G1.BUSINESS_UNIT = G2.BUSINESS_UNIT  ");
        sql.append( " AND (G2.R_STATUS = 'A')  ");
        sql.append( " AND (G2.USE_AS_FREQ_ADJ = 'T')  ");
        sql.append( " AND (G3.ACTIVATE_FREQ_ADJ = 'T')  ");
        sql.append( " AND ((G1.COMPLETE_DATE >= G2.FREQ_CHANGE_DATE) OR (G2.FREQ_CHANGE_DATE IS NULL))  ");
        sql.append( " AND G3.R_STATUS = 'A'  ");
        sql.append( " AND (G1.CAL_PASS_FAIL = 'P')  ");
        sql.append( " AND ((G1.CAL_ADJ_REQ = 'F') OR (G1.CAL_ADJ_REQ IS NULL)) ");
        sql.append( " AND (G2.BUSINESS_UNIT = :agentOptionsBusinessUnit) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("toolNum", toolNum);
        query.setParameter("agentOptionsBusinessUnit", agentOptionsBusinessUnit);
        
        Object queryResponse = query.getSingleResult();
        long response = queryResponse != null ? ((Number)queryResponse).longValue() : 0;
        return response;
     }
     
     public long getFailQuantity(String toolNum, String agentOptionsBusinessUnit){
        StringBuilder sql = new StringBuilder(256);
        sql.append( " SELECT COUNT(*) AS CNT  ");
        sql.append( " FROM GT_CAL_RECORD G1, GT_MASTER G2, GT_TOOL_FAMILY G3 ");
        sql.append( " WHERE G1.TOOL_NUM = G2.TOOL_NUM  ");
        sql.append( " AND G3.TOOL_FAMILY = G2.TOOL_FAMILY  ");
        sql.append( " AND G2.TOOL_NUM = :toolNum  ");
        sql.append( " AND G1.BUSINESS_UNIT = G2.BUSINESS_UNIT  ");
        sql.append( " AND (G2.R_STATUS = 'A')  ");
        sql.append( " AND (G2.USE_AS_FREQ_ADJ = 'T')  ");
        sql.append( " AND (G3.ACTIVATE_FREQ_ADJ = 'T')  ");
        sql.append( " AND ((G1.COMPLETE_DATE >= G2.FREQ_CHANGE_DATE) OR (G2.FREQ_CHANGE_DATE IS NULL))  ");
        sql.append( " AND G3.R_STATUS = 'A'  ");
        sql.append( " AND ((G1.CAL_PASS_FAIL = 'F') OR ((G1.CAL_PASS_FAIL = 'P') AND (G1.CAL_ADJ_REQ = 'T'))) ");
        sql.append( " AND (G2.BUSINESS_UNIT = :agentOptionsBusinessUnit) ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("toolNum", toolNum);
        query.setParameter("agentOptionsBusinessUnit", agentOptionsBusinessUnit);
        
        Object queryResponse = query.getSingleResult();
        long response = queryResponse != null ? ((Number)queryResponse).longValue() : 0;
        return response;
     }
     
    public long getGtMasterAssociatedWithToolFamily(String toolFamily) {
        StringBuilder sql = new StringBuilder(256);
        sql.append( " SELECT COUNT(*) AS CNT  ");
        sql.append( " FROM GT_MASTER ");
        sql.append( " WHERE TOOL_FAMILY = :toolFamily ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("toolFamily", toolFamily);
        
        Object queryResponse = query.getSingleResult();
        long response = queryResponse != null ? ((Number)queryResponse).longValue() : 0;
        return response;
    }
    
    public List<TcmValidateToolNumberDTO> getGtMasterWithGtPreventMaintenance(String toolNum, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(3000);
        sql.append(" SELECT GT_MASTER.TOOL_NUM,  ");
        sql.append(" GT_MASTER.BUSINESS_UNIT,  ");
        sql.append(" GT_MASTER.CAL_DUE_DATE, ");
        sql.append(" GT_PREVENT_MAINTENANCE.PM_DUE_DATE ");
        sql.append(" FROM GT_MASTER  ");
        sql.append(" LEFT JOIN GT_PREVENT_MAINTENANCE  ");
        sql.append(" ON GT_MASTER.TOOL_NUM = GT_PREVENT_MAINTENANCE.TOOL_NUM ");
        sql.append(" AND GT_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append(" WHERE GT_MASTER.BUSINESS_UNIT IN ( :businessUnitList ) ");
        sql.append(" AND GT_MASTER.TOOL_NUM = :toolNum ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("toolNum", toolNum);
        query.setParameterList("businessUnitList", businessUnitList);
        
        List<TcmValidateToolNumberDTO> response = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object[] item : queryResponse) {
            TcmValidateToolNumberDTO newRec = new TcmValidateToolNumberDTO(item);
            response.add(newRec);
        }
        return response;
    }

    public List<GtMaster> getGtMasterRecordWithAssocaitedStatusParamPreventModUsedNotCheckedByToolNum(String toolNum, String businessUnit) {
        StringBuilder sb = new StringBuilder(1024);
        sb.append(" SELECT GT_MASTER.* \n");
        sb.append(" FROM GT_MASTER \n");
        sb.append(" LEFT JOIN GT_STATUS \n");
        sb.append(" ON GT_MASTER.GT_STATUS_CODE = GT_STATUS.GT_STATUS_CODE \n");
        sb.append(" AND GT_MASTER.BUSINESS_UNIT = GT_STATUS.BUSINESS_UNIT \n");
        sb.append(" WHERE GT_MASTER.TOOL_NUM = :toolNum \n");
        sb.append(" AND GT_MASTER.R_STATUS = 'A' \n");
        sb.append(" AND GT_MASTER.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND GT_STATUS.PREVENT_MOD_USAGE = 'F' \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("toolNum", toolNum);
        query.setParameter("businessUnit", businessUnit);

        query.addEntity(GtMaster.class);

        List<GtMaster> response = query.list();
        return response;

    }

    public List<GtMaster> getGtListForEscalation(GtListEscalationRequestDTO request) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        if (!isNullorEmpty(request.getToolNum())) {
            if (request.getToolNum().contains("%") || request.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.ILIKE, "toolNum", request.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", request.getToolNum()));
            }
        }
        if (!isNull(request.getEscCalibDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "escCalibDate", request.getEscCalibDate()));
            conditions.add(new QueryCondition(ConditionType.LT, "escCalibDate",  dateUtils.addDay(request.getEscCalibDate(), 1)));
        }

        if (!isNull(request.getEscTransDate())) {
            conditions.add(new QueryCondition(ConditionType.GE, "escTransDate", request.getEscTransDate()));
            conditions.add(new QueryCondition(ConditionType.LT, "escTransDate",  dateUtils.addDay(request.getEscTransDate(), 1)));
        }

        if (!isNullorEmpty(request.getGtype())) {
            if (request.getGtype().contains("%") || request.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", request.getGtype()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", request.getGtype()));
            }
        }

        if (!isNullorEmpty(request.getStockRoom())) {
            if (request.getStockRoom().contains("%") || request.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "stockRoom", request.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", request.getStockRoom()));
            }
        }
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", request.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        return queryList(GtMaster.class, conditions, session);
    }

    public GtMaster getGtMaster(String toolNum, String businessUnit, String gtype, String stockRoom) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", stockRoom));
        return querySingle(GtMaster.class, conditions);
    }

}
