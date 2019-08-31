// LINT_TAG 64AFD06B5583323098F194E69BCE70E7287AC171B46AB266472057CA64285830
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;



@Repository(value = "InterfaceCronsDAO")
@Transactional
public class InterfaceCronsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;


    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private RiMasterDAO riMasterDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private GAutoLevelDAO autoLevelDAO;

    @Autowired
    private DateUtils dateUtils;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceCronsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs);
    }

    public Boolean processAgentRiRoutings(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
            return false;
        }

        evaluatePoDetailsForRoutingCron(businessUnit);

        return true;
    }

    private void evaluatePoDetailsForRoutingCron(GBusinessUnit businessUnit) {
        List<Object[]> poDetailList = getPoDetailsForRoutingCron(businessUnit);

        for (Object[] element : poDetailList) {
            addRowsInTable(element);
        }



    }

    private List<Object[]> getPoDetailsForRoutingCron(GBusinessUnit businessUnit) {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT rp.*,  rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_po_line_item rp, ri_routings_trans_tmp rr, G_ITEM_MASTER gi ");
        sql.append(" where rr.TRANS_TYPE = 'P' ");
        sql.append(" and rr.r_status = 'P' ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and gi.part_number = COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) ");
        sql.append(" and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" and rp.po_number = rr.po_number ");
        sql.append(" and rp.RELEASE_NUM = rr.RELEASE_NUM ");
        sql.append(" and rp.po_line = rr.po_line ");
        sql.append(" and rp.business_unit = rr.business_unit ");
        sql.append(" and rp.R_STATUS = 'A'; ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private Boolean addRowsInTable(Object element) {
        logger.debug(element);
        return true;
    }
    
    public Boolean processAgentAutoSamp(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

//        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
//            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
//            return false;
//        }
        List<RiMaster> riMasterList = riMasterDAO.getRiMasterListByBu(null, agentInfo.getBusinessUnit());
        RiSetup riSetup = riSetupDAO.getSiConfig(businessUnit.getBusinessUnit());
        
        List<GAutoLevel> autoLevelListForAUTO = autoLevelDAO.getAutoLevelsList("AUTO",
                businessUnit.getBusinessUnit());
        for(RiMaster riMaster: riMasterList) {
            List<RiSampLevel> riSampLevelList = riMasterDAO.getRiSampleLevelListForRiMaster(
                    riMaster.getRiMasterPk(), riMaster.getBusinessUnit());
            for(RiSampLevel riSampLevel: riSampLevelList) {
                if("AUTO".equals(riSampLevel.getPlanCode())) {
                    processAutoSamplingForAUTO(agentInfo, logId, logs, agentName, riSetup, riMaster, autoLevelListForAUTO, riSampLevel);
                } else if ("1916".equals(riSampLevel.getPlanCode())) {
                    processAutoSamplingForMILSTD1916(agentInfo, logId, logs, agentName, riSetup, riMaster, riSampLevel);
                }
            }
        }
        return true;
    }
    
    public String getConditionsToFetchRiRecordForRiMaster(RiSetup riSetup, RiMaster riMaster, List<String> conditionString, List<Object> conditionValue) {
        boolean queryByPartNumber = "SMB".contains(riSetup.getAutoSampKeyRel());
        boolean queryByManufacturer = "MBO".contains(riSetup.getAutoSampKeyRel());
        boolean queryBySupplierSite = "SBF".contains(riSetup.getAutoSampKeyRel());
        boolean queryByPartFamily = "F".equals(riSetup.getAutoSampKeyRel());
        String sql = "";
        
        sql = " RI_RECORD.BUSEINSS_UNIT = :businessUnit ";
        conditionString.add("businessUnit");
        conditionValue.add(riMaster.getBusinessUnit());
        
        if(queryByPartNumber && !isNullorEmpty(riMaster.getPartNumber())) {
            sql += " AND RI_RECORD.PART_NUMBER = :partNumber ";
            conditionString.add("partNumber");
            conditionValue.add(riMaster.getPartNumber());
        }
        
        if(queryByManufacturer && !isNullorEmpty(riMaster.getManufacturer())) {
            sql += " AND RI_RECORD.MANUFACTURER = :manufacturer ";
            conditionString.add("manufacturer");
            conditionValue.add(riMaster.getManufacturer());
        }
        
        if(queryBySupplierSite && !isNullorEmpty(riMaster.getSupplier())) {
            sql += " AND RI_RECORD.SUPPLIER = :supplier ";
            conditionString.add("supplier");
            conditionValue.add(riMaster.getSupplier());
        }
        
        if(queryBySupplierSite && !isNullorEmpty(riMaster.getSiteCode())) {
            sql += " AND RI_RECORD.SITE_CODE = :siteCode ";
            conditionString.add("siteCode");
            conditionValue.add(riMaster.getSiteCode());
        }
        
        if(queryByPartFamily && !isNullorEmpty(riMaster.getPartFamily())) {
            sql += " AND RI_RECORD.PART_FAMILY = :partFamily ";
            conditionString.add("partFamily");
            conditionValue.add(riMaster.getPartFamily());
        }
        
        return sql;
    }
    
    public String getConditionsToFetchNCForRiMaster(RiSetup riSetup, RiMaster riMaster, List<String> conditionString, List<Object> conditionValue) {
        boolean queryByPartNumber = "SMB".contains(riSetup.getAutoSampKeyRel());
        boolean queryByManufacturer = "MBO".contains(riSetup.getAutoSampKeyRel());
        boolean queryBySupplierSite = "SBF".contains(riSetup.getAutoSampKeyRel());
        boolean queryByPartFamily = "F".equals(riSetup.getAutoSampKeyRel());
        String sql = "";
        
        sql = " NONCONFORM.BUSEINSS_UNIT = :businessUnit ";
        conditionString.add("businessUnit");
        conditionValue.add(riMaster.getBusinessUnit());
        
        if(queryByPartNumber && !isNullorEmpty(riMaster.getPartNumber())) {
            sql += " AND NONCONFORM.NC_PN = :partNumber ";
            conditionString.add("partNumber");
            conditionValue.add(riMaster.getPartNumber());
        }
        
        if(queryByManufacturer && !isNullorEmpty(riMaster.getManufacturer())) {
            sql += " AND NONCONFORM.MANUFACTURER = :manufacturer ";
            conditionString.add("manufacturer");
            conditionValue.add(riMaster.getManufacturer());
        }
        
        if(queryBySupplierSite && !isNullorEmpty(riMaster.getSupplier())) {
            sql += " AND NONCONFORM.NC_SUPPLIER = :supplier ";
            conditionString.add("supplier");
            conditionValue.add(riMaster.getSupplier());
        }
        
        if(queryBySupplierSite && !isNullorEmpty(riMaster.getSiteCode())) {
            sql += " AND NONCONFORM.SITE_CODE = :siteCode ";
            conditionString.add("siteCode");
            conditionValue.add(riMaster.getSiteCode());
        }
        
        if(queryByPartFamily && !isNullorEmpty(riMaster.getPartFamily())) {
            sql += " AND NONCONFORM.PART_FAMILY = :partFamily ";
            conditionString.add("partFamily");
            conditionValue.add(riMaster.getPartFamily());
        }
        
        return sql;
    }
    
    private String getCondiotionsForGoodReceiptsByPlanType(RiSetup riSetup, List<String> conditionString, List<Object> conditionValue, Date today, String planType) {
        String sql = "";
        if("AUTO".equals(planType)) {
            sql += " RI_RECORD.USED_IN_AUTO_SAMP  = 'F' ";
            if(riSetup.getRiGoodDays() != null) {
                sql += " AND RI_RECORD.DATE_COMPLETED <= :dateCompleted ";
                conditionString.add("dateCompleted");
                conditionValue.add(dateUtils.addDay(today, 0 - (riSetup.getRiGoodDays().intValue())));
            }
            if("O".equals(riSetup.getAutoSampKeyRel()) && !isNullorEmpty(riSetup.getExcludePn())) {
                sql += " AND RI_RECORD.PART_NUMBER NOT LIKE :excludePn ";
                conditionString.add("excludePn");
                conditionValue.add("%"+riSetup.getExcludePn());
            }
        } else if("1916N".equals(planType)) {
            sql += " RI_RECORD.USED_IN_1916_SAMP  = 'F' ";
            if(riSetup.getRiGoodDays1916()!= null) {
                sql += " AND RI_RECORD.DATE_COMPLETED <= :dateCompleted ";
                conditionString.add("dateCompleted");
                conditionValue.add(dateUtils.addDay(today, 0 - (riSetup.getRiGoodDays1916().intValue())));
            }
        } else if("1916R".equals(planType)) {
            sql += " RI_RECORD.USED_IN_1916_SAMP  = 'F' ";
            if(riSetup.getRiBadDays1916()!= null) {
                sql += " AND RI_RECORD.DATE_COMPLETED <= :dateCompleted ";
                conditionString.add("dateCompleted");
                conditionValue.add(dateUtils.addDay(today, 0 - (riSetup.getRiBadDays1916().intValue())));
            }
        } else if("1916T".equals(planType)) {
            sql += " RI_RECORD.USED_IN_1916_SAMP  = 'F' ";
        }
        return sql;
    }
    
    private String getCondiotionsForNCByPlanType(RiSetup riSetup, List<String> conditionString, List<Object> conditionValue, Date today, String planType) {
        String sql = "";
        if("AUTO".equals(planType) && riSetup.getNcBadDays() != null) {
            sql += " AND NONCONFORM.NC_DATE_CLS <= :dateBadCls ";
            conditionString.add("dateBadCls");
            conditionValue.add(dateUtils.addDay(today, 0 - (riSetup.getNcBadDays().intValue())));
        }
        return sql;
    }
    
    public List<RiRecord> getGoodReceiptsForMethodAuto(RiMaster riMaster, RiSetup riSetup, Date today, String planType) {
        String sql = "SELECT * FROM RI_RECORD\n"
                + "WHERE\n"
                + "(\n"
                + "	SELECT COUNT(*) FROM NONCONFORM\n"
                + "	LEFT JOIN NC_TYPE_HIST\n"
                + "		ON  NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE\n"
                + "		AND  NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV\n"
                + "		AND  NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT\n"
                + "	WHERE MOD_LINK_FROM = 'RI'\n"
                + "	AND MOD_LINK_SN = RI_RECORD.RISN\n"
                + "	AND NC_STATUS <> 'VD'\n"
                + "	AND NC_TYPE_HIST.APPLIES_TO_SAMPLING = 'T'\n"
                + "	AND (\n"
                + "		SELECT COUNT(*) FROM NCLINE_D\n"
                + "		LEFT JOIN G_CAUSE_CODES\n"
                + "			ON NCLINE_D.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT\n"
                + "			AND NCLINE_D.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE\n"
                + "		WHERE NCLINE_D.NCSN = NONCONFORM.NCSN\n"
                + "		AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n"
                + "		AND G_CAUSE_CODES.APPLIES_TO_SAMPLING = 'T'\n"
                + "	) > 0\n"
                + ") = 0 "
                + " AND RI_RECORD.R_STATUS = 'A' "
                + " AND RI_RECORD.INSP_STATUS = 'C' "
                + " AND RI_RECORD.REINSPECT = 'F' ";
        
        List<String> conditionString = new ArrayList<>();
        List<Object> conditionValue = new ArrayList<>();
        
        sql += " AND " + getCondiotionsForGoodReceiptsByPlanType(riSetup, conditionString, conditionValue, today, planType);
        
        sql += " AND " + getConditionsToFetchRiRecordForRiMaster(riSetup, riMaster, conditionString, conditionValue);
        
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        for( int i=0; i<conditionString.size(); i++) {
            query.setParameter(conditionString.get(i), conditionValue.get(i));
        }
        query.addEntity(RiRecord.class);
        return query.list();
    }
    
    public List<Nonconform> getNonconformsRelatedToRisnAutoSamp(Long risn, String businessUnit) {
        String sql = "SELECT NONCONFORM.* FROM NONCONFORM\n"
                + "	LEFT JOIN NC_TYPE_HIST\n"
                + "		ON  NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE\n"
                + "		AND  NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV\n"
                + "		AND  NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT\n"
                + "	WHERE MOD_LINK_FROM = 'RI'\n"
                + "	AND MOD_LINK_SN = :risn \n"
                + "	AND BUSINESS_UNIT = :businessUnit \n"
                + "	AND NC_STATUS <> 'VD'\n"
                + "	AND NC_TYPE_HIST.APPLIES_TO_SAMPLING = 'T'\n"
                + "	AND (\n"
                + "		SELECT COUNT(*) FROM NCLINE_D\n"
                + "		LEFT JOIN G_CAUSE_CODES\n"
                + "			ON NCLINE_D.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT\n"
                + "			AND NCLINE_D.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE\n"
                + "		WHERE NCLINE_D.NCSN = NONCONFORM.NCSN\n"
                + "		AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n"
                + "		AND G_CAUSE_CODES.APPLIES_TO_SAMPLING = 'T'\n"
                + "	) > 0";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("risn", risn);
        query.setParameter("businessUnit", businessUnit);
        query.addEntity(Nonconform.class);
        return query.list();
    }
    
    public List<Nonconform> getNonconformsRelatedToRiSampleAuto(RiMaster riMaster, RiSetup riSetup, RiSampLevel sampleLevel, Date today, String planType) {
        String sql = "SELECT NONCONFORM.* FROM NONCONFORM\n"
                + "	LEFT JOIN NC_TYPE_HIST\n"
                + "		ON  NONCONFORM.NC_TYPE = NC_TYPE_HIST.TYPE_CODE\n"
                + "		AND  NONCONFORM.NC_TYPE_REV = NC_TYPE_HIST.TYPE_REV\n"
                + "		AND  NONCONFORM.BUSINESS_UNIT = NC_TYPE_HIST.BUSINESS_UNIT\n"
                + "	WHERE NC_TYPE_HIST.APPLIES_TO_SAMPLING = 'T'\n"
                + "	AND (\n"
                + "		SELECT COUNT(*) FROM NCLINE_D\n"
                + "		LEFT JOIN G_CAUSE_CODES\n"
                + "			ON NCLINE_D.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT\n"
                + "			AND NCLINE_D.CAUSE_CODE = G_CAUSE_CODES.CAUSE_CODE\n"
                + "		WHERE NCLINE_D.NCSN = NONCONFORM.NCSN\n"
                + "		AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT\n"
                + "		AND G_CAUSE_CODES.APPLIES_TO_SAMPLING = 'T'\n"
                + "	) > 0 ";
        List<String> conditionString = new ArrayList<>();
        List<Object> conditionValue = new ArrayList<>();
        
        sql += "     AND NONCONFORM.NC_DATE_CLS > :dateCls ";
        conditionString.add("dateCls");
        conditionValue.add(sampleLevel.getChangeDate());
        
        sql += getCondiotionsForNCByPlanType(riSetup, conditionString, conditionValue, today, planType);
        
        if("F".equals(riSetup.getAllowAllNcSamp())) {
            sql += " AND NONCONFORM.MOD_LINK_FROM = 'RI' ";
        }
        
        getConditionsToFetchNCForRiMaster(riSetup, riMaster, conditionString, conditionValue);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        for( int i=0; i<conditionString.size(); i++) {
            query.setParameter(conditionString.get(i), conditionValue.get(i));
        }
        query.addEntity(Nonconform.class);
        return query.list();
    }
    
    public void processAutoSamplingForAUTO(AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs,
            String agentName,
            RiSetup riSetup,
            RiMaster riMaster,
            List<GAutoLevel> autoLevelList,
            RiSampLevel sampleRecord) throws SQLException {
        Date today = dateUtils.getCurrentDBDate();
        List<RiRecord> goodReceipts = getGoodReceiptsForMethodAuto(riMaster, riSetup, today, "AUTO");
        List<Nonconform> ncList = getNonconformsRelatedToRiSampleAuto(riMaster, riSetup, sampleRecord, today, "AUTO");
        boolean tightenEvent = (riSetup.getNcBadQty() != null) 
                && (ncList.size() >= riSetup.getNcBadQty());
        boolean reduceEvent = !tightenEvent && (riSetup.getRiGoodRcpts() != null) 
                && (goodReceipts.size() >= riSetup.getRiGoodRcpts());
        if(reduceEvent) {
            int index = 0;
            for(GAutoLevel level: autoLevelList) {
                if(level.getAutoLevel() == null ? sampleRecord.getCurrLevel() == null : level.getAutoLevel().equals(sampleRecord.getCurrLevel())) {
                    break;
                }
                index++;
            }
            if(index < (autoLevelList.size() - 1)) {
                GAutoLevel nextLevel = autoLevelList.get(index + 1);
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel(nextLevel.getAutoLevel());
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason("GOOD RECEIPTS");
                sampleRecord.setChangeDirection("R");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
                for(RiRecord record: goodReceipts) {
                    record.setUsedInAutoSamp("T");
                }
                riMasterDAO.saveOrUpdateObjects(goodReceipts);
            }
            
        } else if (tightenEvent) {
            int index = 0;
            for(GAutoLevel level: autoLevelList) {
                if(level.getAutoLevel() == null ? sampleRecord.getCurrLevel() == null : level.getAutoLevel().equals(sampleRecord.getCurrLevel())) {
                    break;
                }
                index++;
            }
            if(index > 0) {
                GAutoLevel prevLevel = autoLevelList.get(index - 1);
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel(prevLevel.getAutoLevel());
                sampleRecord.setChangeReason("NONCONFORMANCE");
                sampleRecord.setChangeDirection("T");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
            }
        }
    }
    
    public void processAutoSamplingForMILSTD1916(AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs,
            String agentName,
            RiSetup riSetup,
            RiMaster riMaster,
            RiSampLevel sampleRecord) throws SQLException {
        Date today = dateUtils.getCurrentDBDate();
        List<Nonconform> ncList = getNonconformsRelatedToRiSampleAuto(riMaster, riSetup, sampleRecord, today, "1916");
        if("1916N".equals(sampleRecord.getCurrLevel())) {
            List<RiRecord> goodReceipts = getGoodReceiptsForMethodAuto(riMaster, riSetup, today, "1916N");
            if(goodReceipts.size() <=5 && ncList.size() >= 2) {
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel("1916T");
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason("NONCONFORMANCE");
                sampleRecord.setChangeDirection("T");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
            } else if(goodReceipts.size() > 10) {
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel("1916R");
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason("GOOD RECEIPTS");
                sampleRecord.setChangeDirection("R");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
                for(RiRecord record: goodReceipts) {
                    record.setUsedIn1916Samp("T");
                }
                riMasterDAO.saveOrUpdateObjects(goodReceipts);
            }
        } else if("1916R".equals(sampleRecord.getCurrLevel())) {
            List<RiRecord> reducedReceipts = getGoodReceiptsForMethodAuto(riMaster, riSetup, today, "1916R");
            if(reducedReceipts.isEmpty() || !ncList.isEmpty()) {
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel("1916N");
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason(!ncList.isEmpty() ? "NONCONFORMANCE": "Irregular Production");
                sampleRecord.setChangeDirection("T");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
            }
        } else if("1916T".equals(sampleRecord.getCurrLevel())) {
            List<RiRecord> goodReceipts = getGoodReceiptsForMethodAuto(riMaster, riSetup, today, "1916T");
            if(!ncList.isEmpty()) {
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setDiscontinue("T");
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason("Nonconformance on Tightened");
                sampleRecord.setChangeDirection("T");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
                for(RiRecord record: goodReceipts) {
                    record.setUsedIn1916Samp("T");
                }
                riMasterDAO.saveOrUpdateObjects(goodReceipts);
            } else if (goodReceipts.size() >= 5) {
                sampleRecord.setPrevLevel(sampleRecord.getCurrLevel());
                sampleRecord.setCurrLevel("1916N");
                sampleRecord.setUseAsSamp("T");
                sampleRecord.setChangeReason("GOOD RECEIPTS");
                sampleRecord.setChangeDirection("R");
                sampleRecord.setChangeDate(today);
                sampleRecord.setChangeId("system");
                sampleRecord.setCurrLvlRev(sampleRecord.getCurrLvlRev() == null 
                        ? 1
                        : sampleRecord.getCurrLvlRev() + 1);
                riMasterDAO.saveOrUpdateRiSampLevel(sampleRecord);
                for(RiRecord record: goodReceipts) {
                    record.setUsedIn1916Samp("T");
                }
                riMasterDAO.saveOrUpdateObjects(goodReceipts);
            }
        }
        
        
    }
}
