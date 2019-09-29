package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import javax.persistence.TemporalType;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "AutoSamplingDAO")
@Transactional
public class AutoSamplingDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private AgentLog agentLog;

    /* Enums */
    public static enum RI_AUTO_SAMP_RELATION {
        krPNtoSN,
        krPNtoMAN,
        krPNtoSNtoMAN,
        krMANOnly,
        krPFAMtoSN
    };

    public static enum TDirection {
        diRelax("R"),
        diTighten("T"),
        diNormal("N");

        private final String value;

        private TDirection(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };
    
    public static enum TChangeSource {
        RI_CHANGE_SRC("R"),
        NC_CHANGE_SRC("N");

        private final String value;

        private TChangeSource(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };
    
    public static enum TChangeReason {
        RI_GOOD_CHANGE("GOOD RECEIPTS"),
        NC_BAD_CHANGE("NONCONFORMANCE");

        private final String value;

        private TChangeReason(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };

    /* Common Methods */
    public void addAgentLogDetails(long logId,
            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel,
            String logTrace,
            List<AgentLogDTO> logs,
            boolean saveLog) {
        if (saveLog) {
            agentLog.addAgentLogDetails(logId, logLevel, logTrace, logs);
        } else {
            if (logLevel.getValue() > 2) {
                logger.debug(logTrace);
            } else {
                logger.error(logTrace);
            }
        }
    }

    public void setParamter(NativeQuery query, String sql, String parameterName, Object parameterValue) {
        if (sql.contains(parameterName)) {
            query.setParameter(parameterName, parameterValue);
        }
    }

    public void setDateParameter(NativeQuery query, String sql, String parameterName, Date parameterValue) {
        if (sql.contains(parameterName)) {
            query.setParameter(parameterName, parameterValue, TemporalType.DATE);
        }
    }

    /* Level 3 Methods */
    public void UpdateProcessIP(TDirection changeDir,
            String currentLevel,
            Long ipsn,
            String partNumber,
            String OperCode,
            Date changeEvent,
            TChangeSource src,
            Long ipMasterPk,
            String planCode,
            String businessUnit,
            boolean stop,
            Long logId,
            List<AgentLogDTO> logs,
            boolean saveLog) {
        
    }
    
    public BigDecimal CalcCritQty(List<Long> goodSns,
            String moduleType, 
            String planCode,
            String businessUnit) {
        String sql = " SELECT SUM(CRIT_QTY) AS CRIT_QTY FROM FROM (SELECT MIN(PASS_QTY + FAIL_QTY) AS CRIT_QTY FROM RI_RESULT"
                + " WHERE RISN IN ( :goodSns ) AND (PLAN_CODE = :planCode) "
                + " AND (BUSINESS_UNIT = :bu ) GROUP BY RISN) A ";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        setParamter(query, sql, "planCode", planCode);
        setParamter(query, sql, "bu", businessUnit);
        setParamter(query, sql,"goodSns", goodSns);
        BigDecimal value = (BigDecimal) query.uniqueResult();
        return value == null ? BigDecimal.ZERO : value;
    }
    
    public void BuildProcessRIQuery(String aSampleType,
            StringBuilder qTemp,
            String srNcStatusRate,
            RI_AUTO_SAMP_RELATION relation,
            boolean riAllowAllNcSamp,
            String riAutoSampExcludePn
    ) {
        String templCommon = " AND (RM.PART_REVISION = :DFLT_PR) AND (RM.R_STATUS = 'A') AND (RM.BUSINESS_UNIT =:BU) ";
        qTemp.append(" SELECT MOD_LINK_SN AS SN, NC.NC_PN AS PART_NUMBER, NC.NC_SUPPLIER AS SUPPLIER, NC.SITE_CODE, NC.MANUFACTURER, NC.PART_FAMILY, ")
                .append(NCDateFld(srNcStatusRate) + " AS SOURCE_DATE,'N' AS ID, NC.BUSINESS_UNIT , " )
                .append(" RIS.DISCONTINUE, RIS.USE_AS_SAMP, RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE , RM.RI_MASTER_PK ")
                .append(" FROM NONCONFORM NC INNER JOIN RI_MASTER RM ON ")
                .append(WCNCKeyRel(relation, false))
                .append(templCommon)
                .append(" INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append(" AND (RIS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = '1916') ");
        }
        qTemp.append(" AND (RIS.DISCONTINUE = 'F') ")
                .append(" AND " + NCDateFld(srNcStatusRate) + " > RIS.CHANGE_EVENT ")
                .append(" AND " + BuildNCStatus(srNcStatusRate));
        // TODO: mbu condition
        qTemp.append(" AND (NC.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        qTemp.append(" AND (NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE WHERE ")
                .append(" (BUSINESS_UNIT = NC.BUSINESS_UNIT) AND (APPLIES_TO_SAMPLING= ''T''))) ")
                .append(" AND (NCSN IN (SELECT NCSN FROM NCLINE_D WHERE (CAUSE_CODE IN ")
                .append(" (SELECT CAUSE_CODE FROM G_CAUSE_CODES WHERE ")
                .append(" (BUSINESS_UNIT in (NC.BUSINESS_UNIT, :MBU)) AND (APPLIES_TO_SAMPLING = 'T')) ")
                .append(" AND BUSINESS_UNIT = NC.BUSINESS_UNIT))) ")
                .append(" AND ((NC.MOD_LINK_SN = (SELECT RISN FROM RI_RECORD WHERE RISN=NC.MOD_LINK_SN AND INSP_ORIGIN = 'R' ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (USED_IN_Z14_SAMP  = 'F') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (USED_IN_1916_SAMP  = 'F') ");
        }
        qTemp.append(" AND (REINSPECT = 'F') ")
                .append(" AND BUSINESS_UNIT = NC.BUSINESS_UNIT ")
                .append(" )) ");
        if(riAllowAllNcSamp) {
            qTemp.append(" OR ((MOD_LINK_SN = 0) OR (MOD_LINK_SN IS NULL)) OR (MOD_LINK_FROM <> 'RI')) ");
        } else {
            qTemp.append(")");
        }
        qTemp.append(" UNION ALL ")
                .append(" SELECT RISN AS SN, RI.PART_NUMBER, RI.SUPPLIER, RI.SITE_CODE, RI.MANUFACTURER, RI.PART_FAMILY, DATE_COMPLETED as SOURCE_DATE, 'B' as ID, RI.BUSINESS_UNIT, ")
                .append(" RIS.DISCONTINUE, RIS.USE_AS_SAMP, RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE , RM.RI_MASTER_PK ")
                .append(" FROM RI_RECORD RI INNER JOIN RI_MASTER RM ON ")
                .append(WCRIKeyRel(relation, false))
                .append(templCommon)
                .append(" INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append(" ND (RIS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = '1916') ");
        }
        qTemp.append(" AND (RIS.DISCONTINUE = 'F') ");
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly) {
            qTemp.append(" AND (RI.PART_NUMBER NOT LIKE :EXPN) ");
        }
        qTemp.append(" AND DATE_COMPLETED > RIS.CHANGE_EVENT ")
                .append(" AND (RI.QTY_REJECTED <> 0) AND (RI.INSP_ORIGIN = 'R') ")
                .append(" AND (RI.R_STATUS = 'A') ");
        // TODO: mbu condition
        qTemp.append(" AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        
        qTemp.append(" AND (RI.REINSPECT = 'F') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RI.USED_IN_Z14_SAMP  = 'F') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RI.USED_IN_1916_SAMP  = 'F') ");
        }
        
        qTemp.append(" UNION ALL ")
                .append(" SELECT RISN AS SN, RI.PART_NUMBER, RI.SUPPLIER, RI.SITE_CODE, RI.MANUFACTURER, RI.PART_FAMILY, DATE_COMPLETED as SOURCE_DATE, 'G' as ID, RI.BUSINESS_UNIT, ")
                .append(" RIS.DISCONTINUE, RIS.USE_AS_SAMP, RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE , RM.RI_MASTER_PK ")
                .append(" FROM RI_RECORD RI INNER JOIN RI_MASTER RM ON ")
                .append(WCRIKeyRel(relation, false))
                .append(templCommon)
                .append(" INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append(" ND (RIS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = '1916') ");
        }
        qTemp.append(" AND (RIS.DISCONTINUE = 'F') ");
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly) {
            qTemp.append(" AND (RI.PART_NUMBER NOT LIKE :EXPN) ");
        }
        qTemp.append(" AND RI.DATE_COMPLETED > RIS.CHANGE_EVENT ")
                .append(" AND (RI.QTY_REJECTED = 0) AND (RI.INSP_ORIGIN = 'R') ")
                .append(" AND (RI.R_STATUS = 'A') ");
        // TODO: mbu condition
        qTemp.append(" AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        
        qTemp.append(" AND (RI.REINSPECT = 'F') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RI.USED_IN_Z14_SAMP  = 'F') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RI.USED_IN_1916_SAMP  = 'F') ");
        }
    }
    
    public void UpdateProcessRI(TDirection changeDir,
            String currentLevel,
            String partNumber,
            String partRev,
            String supplier,
            String siteCode,
            String manufacturer,
            String partFamily,
            Date changeEvent,
            TChangeSource src,
            Long riMasterPk,
            String planCode,
            String businessUnit,
            boolean stop,
            Long logId,
            List<AgentLogDTO> logs,
            boolean saveLog) throws SQLException {
        String message = " Changing" + " Current Level for PN:" + partNumber
                + ", Supplier:" + supplier
                + ", Site Code:" + siteCode
                + ", Manuf.:" + manufacturer
                + ", Part Family:" + partFamily
                + " to "+ currentLevel;
        if(stop) {
          message = message + " Discontinued";
        }
        addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);

        Session session = sessionFactory.getCurrentSession();
        String sqlText = "SELECT * FROM RI_SAMP_LEVEL WHERE (RI_MASTER_PK = :RI_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU)";
        NativeQuery sqlQuery = session.createNativeQuery(sqlText, RiSampLevel.class);
        setParamter(sqlQuery, sqlText, "RI_MASTER_PK", riMasterPk);
        setParamter(sqlQuery, sqlText, "PLAN_CODE", planCode);
        setParamter(sqlQuery, sqlText, "BU", businessUnit);
        List<RiSampLevel> riSampLevelList = sqlQuery.list();
        String recDetailStr = "Changing Current Level for Part Number = " + partNumber
                + " Part Revision = " + partRev
                + " Supplier = " + supplier
                + " Site Code = " + siteCode
                + " Manufacturer = " + manufacturer
                + " Part Family = " + partFamily
                + " BusinessUnit = " + businessUnit
                + " to " + currentLevel;
        
        if (riSampLevelList.isEmpty()) {
            addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                    "Fail, UpdateProcessRI(): Selecting Current Level RI_SAMP_LEVEL at -- " 
                            + recDetailStr,
                    logs, saveLog);
            return;
        }
        Date changeDate = dateUtils.getCurrentDBDate();
        for(RiSampLevel sampLevel: riSampLevelList) { 
        // Expectation: the list will contain only one record
            try {
                RiSampLevel riSampLevel = new RiSampLevel();
                BeanUtils.copyProperties(sampLevel, riSampLevel);
                if(stop) {
                    riSampLevel.setDiscontinue("T");
                }
                riSampLevel.setPrevLevel(riSampLevel.getCurrLevel());
                riSampLevel.setChangeId("system");
                riSampLevel.setChangeDate(changeDate);
                riSampLevel.setChangeEvent(changeEvent);
                riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev() + 1);

                if(riSampLevel.getCurrLevel() == null || riSampLevel.getCurrLevel().isEmpty()) {
                    addAgentLogDetails(logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                            "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- " 
                                    + recDetailStr,
                            logs, saveLog);
                    continue;
                }

                if(changeDir == TDirection.diRelax) {
                    riSampLevel.setCurrLevel(currentLevel);
                    riSampLevel.setChangeDirection(changeDir.getValue());
                    riSampLevel.setChangeSource(TChangeSource.RI_CHANGE_SRC.getValue());
                    riSampLevel.setChangeReason(TChangeReason.RI_GOOD_CHANGE.getValue());
                } else {
                    riSampLevel.setCurrLevel(riSampLevel.getCurrLevel());
                    riSampLevel.setChangeDirection(changeDir.getValue());
                    riSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                    riSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
                }
                
                saveOrUpdate(riSampLevel);
                RiSampLevelHist hist = new RiSampLevelHist();
                BeanUtils.copyProperties(riSampLevel, hist);
                saveOrUpdate(hist);
                
            } catch (Exception ex) {
                addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "AutoSamplingDAO.UpdateProcessRI Exception: " + ex.getMessage(),
                    logs, saveLog);
            }
        }
    }
    
    public boolean Check2outof5(Integer idx, List<Boolean> sw) {
        boolean result = false;
        int bad;
        int count;
        if(idx < 2) {
            return result;
        } else if (idx >= 5) {
            count = 5;
        } else {
            count = idx;
        }
        bad = 0;
        for(int i=-count; i <= -1; i++) {
            if(sw.get((idx+1)%5) ) {
                bad++;
            }
        }
        if(bad >= 2) {
            result = true;
        }
        return result;
    }
    
    public Date GetGreaterDate(Date date1, Date date2) {
        if(date1 == null || date2 == null) {
            return null;
        }
        return date1.compareTo(date2) < 0 ? date2: date1;
    }
    
    public void BuildRIQuery(StringBuilder sb,
            String PN, String SN, String SC, String MAN, String PFAM,
            Date GDate, Date BDate,
            String srNcStatusRate, RI_AUTO_SAMP_RELATION relation,
            boolean riAllowAllNcSamp, String riAutoSampExcludePn
    ) {
        sb.append("SELECT ")
            .append(NCDateFld(srNcStatusRate))
            .append(" as DC, MOD_LINK_SN as SN,MOD_LINK_FROM, 'N' as ID, BUSINESS_UNIT ")
            .append(" FROM NONCONFORM ")
            .append(" WHERE " + WCNCKeyRel(relation, true));
        if(BDate != null) {
            sb.append(" AND " + NCDateFld(srNcStatusRate) + " > :BDate ");
        }
        sb.append(" AND " + BuildNCStatus(srNcStatusRate))
                .append(" AND (NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE WHERE (BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AND (APPLIES_TO_SAMPLING = 'T'))) ")
                .append(" AND (NCSN IN (SELECT NCSN FROM NCLINE_D WHERE ")
                .append(" (CAUSE_CODE IN (SELECT CAUSE_CODE FROM G_CAUSE_CODES WHERE ")
                .append(" (BUSINESS_UNIT in (NONCONFORM.BUSINESS_UNIT, :MBU)) AND (APPLIES_TO_SAMPLING = 'T'))) ")
                .append(" AND (BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT))) ");
        
        //TODO: mbu condition
        sb.append(" AND (BUSINESS_UNIT =:BU ");
        sb.append(" AND (MOD_LINK_SN = (SELECT RISN FROM RI_RECORD WHERE (RISN = NONCONFORM.MOD_LINK_SN) AND (INSP_ORIGIN = 'R') ")
                .append(" AND (USED_IN_AUTO_SAMP = 'F') ")
                .append(" AND (BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) ")
                .append(" AND (MOD_LINK_FROM = 'RI') ) ");
        if(riAllowAllNcSamp) {
            sb.append(" or ((MOD_LINK_SN = 0) OR (MOD_LINK_SN IS NULL)) OR (MOD_LINK_FROM <> 'RI')) ");
        } else {
            sb.append(" ) ");
        }
        sb.append(" UNION ALL ")
                .append(" SELECT DATE_COMPLETED as DC, RISN as SN,'RI' as MOD_LINK_FROM , 'B' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append(" WHERE "+ WCRIKeyRel(relation, false));
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly && riAutoSampExcludePn != null && !riAutoSampExcludePn.isEmpty()) {
            sb.append(" AND (PART_NUMBER NOT LIKE :EXPN) ");
        }
        if(BDate != null) {
            sb.append(" AND DATE_COMPLETED > :BDate ");
        }
        sb.append(" AND (QTY_REJECTED <> 0) AND (INSP_ORIGIN = 'R') ");
        
        //TODO: mbu condition
        sb.append(" AND (BUSINESS_UNIT =:BU ");
        
        sb.append(" AND (USED_IN_AUTO_SAMP = 'F') ");
        
        sb.append(" UNION ALL ")
                .append(" SELECT DATE_COMPLETED as DC, RISN as SN,'RI' as MOD_LINK_FROM , 'G' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append(" WHERE "+ WCRIKeyRel(relation, false));
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly && riAutoSampExcludePn != null && !riAutoSampExcludePn.isEmpty()) {
            sb.append(" AND (PART_NUMBER NOT LIKE :EXPN) ");
        }
        if(GDate != null) {
            sb.append(" AND DATE_COMPLETED > :GDate ");
        }
        sb.append(" AND (QTY_REJECTED = 0) AND (INSP_ORIGIN = 'R') ");
        
        //TODO: mbu condition
        sb.append(" AND (BUSINESS_UNIT =:BU ");
        
        sb.append(" AND (USED_IN_AUTO_SAMP = 'F') ");
        sb.append(" ORDER BY 1 ASC ");
    }
    
    public void UpdateRI(TDirection changeDir,
            String partNumber,
            String partRev,
            String supplier,
            String siteCode,
            String manufacturer,
            String partFamily,
            Date changeDate,
            Long riMasterPk,
            String planCode,
            String businessUnit,
            List<String> autoLevelList,
            Long logId,
            List<AgentLogDTO> logs,
            boolean saveLog) {
        String message = "";
        if (changeDir == TDirection.diRelax) {
            message = "Reducing";
        } else {
            message = "Tightening";
        }
        message = message + " Current Level for PN:" + partNumber
                + ", Supplier:" + supplier
                + ", Site Code:" + siteCode
                + ", Manuf.:" + manufacturer
                + ", Part Family:" + partFamily;
        addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);

        Session session = sessionFactory.getCurrentSession();
        String sqlText = "SELECT * FROM RI_SAMP_LEVEL WHERE (RI_MASTER_PK = :RI_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU)";
        NativeQuery sqlQuery = session.createNativeQuery(sqlText, RiSampLevel.class);
        setParamter(sqlQuery, sqlText, "RI_MASTER_PK", riMasterPk);
        setParamter(sqlQuery, sqlText, "PLAN_CODE", planCode);
        setParamter(sqlQuery, sqlText, "BU", businessUnit);
        List<RiSampLevel> riSampLevelList = sqlQuery.list();
        
        String recDetailStr = " Part Number = " + partNumber
                + " Part Revision = " + partRev
                + " Supplier = " + supplier
                + " Site Code = " + siteCode
                + " Manufacturer = " + manufacturer
                + " Part Family = " + partFamily
                + " BusinessUnit = " + businessUnit;
        
        if (riSampLevelList.isEmpty()) {
            addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                    "Fail, UpdateRI(): Selecting Current Level RI_SAMP_LEVEL at -- " 
                            + recDetailStr,
                    logs, saveLog);
            return;
        }
        for(RiSampLevel sampLevel: riSampLevelList) { 
        // Expectation: the list will contain only one record
            try {
                RiSampLevel riSampLevel = new RiSampLevel();
                BeanUtils.copyProperties(sampLevel, riSampLevel);
                if(!"A".equals(riSampLevel.getrStatus())) {
                    continue;
                }
                riSampLevel.setPrevLevel(riSampLevel.getCurrLevel());
                riSampLevel.setChangeId("system");
                riSampLevel.setChangeDate(changeDate);
                riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev() + 1);

                if(riSampLevel.getCurrLevel() == null || riSampLevel.getCurrLevel().isEmpty()) {
                    addAgentLogDetails(logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                            "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- " 
                                    + recDetailStr,
                            logs, saveLog);
                    continue;
                }
                int index = autoLevelList.indexOf(riSampLevel.getCurrLevel());
                if(index == -1) {
                    addAgentLogDetails(logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, 
                            "Error : CURRENT LEVEL Information not found in Table G_AUTO_LEVEL -- " 
                                    + recDetailStr,
                            logs, saveLog);
                    continue;
                }

                if(changeDir == TDirection.diRelax) {
                    if(index > 0) {
                        riSampLevel.setCurrLevel(autoLevelList.get(index - 1));
                    } else {
                        riSampLevel.setCurrLevel(riSampLevel.getCurrLevel());
                    }
                    riSampLevel.setChangeDirection(changeDir.getValue());
                    riSampLevel.setChangeSource(TChangeSource.RI_CHANGE_SRC.getValue());
                    riSampLevel.setChangeReason(TChangeReason.RI_GOOD_CHANGE.getValue());
                } else {
                    if(index < (autoLevelList.size() - 1)) {
                        riSampLevel.setCurrLevel(autoLevelList.get(index + 1));
                    } else {
                        riSampLevel.setCurrLevel(riSampLevel.getCurrLevel());
                    }
                    riSampLevel.setChangeDirection(changeDir.getValue());
                    riSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                    riSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
                }
                
                saveOrUpdate(riSampLevel);
                RiSampLevelHist hist = new RiSampLevelHist();
                BeanUtils.copyProperties(riSampLevel, hist);
                saveOrUpdate(hist);
                
            } catch (Exception ex) {
                addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "AutoSamplingDAO.UpdateRI : " + ex.getMessage(),
                    logs, saveLog);
            }
        }
    }

    /* Level 4 Methods */
    public String WCNCKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) { // TODO: need to figure out where to find this isSiteManaged
            strSiteCode = " AND (SITE_CODE = :SC) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(NC_PN = :PN) AND (NC_SUPPLIER = :SN)" + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(NC_PN = :PN) AND (MANUFACTURER = :MAN)";
                break;
            case krPNtoSNtoMAN:
                result = "(NC_PN = :PN) AND (NC_SUPPLIER = :SN) AND (MANUFACTURER = :MAN)"
                        + strSiteCode;
                break;
            case krMANOnly:
                result = "(MANUFACTURER = :MAN)";
                break;
            case krPFAMtoSN:
                result = "(PART_FAMILY =:PFAM) AND (NC_SUPPLIER = :SN)" + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    public String WCRIKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) { // TODO: need to figure out where to find this isSiteManaged
            strSiteCode = " AND (SITE_CODE = :SC) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(PART_NUMBER = :PN) AND (SUPPLIER = :SN)" + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(PART_NUMBER = :PN) AND (MANUFACTURER = :MAN)";
                break;
            case krPNtoSNtoMAN:
                result = "(PART_NUMBER = :PN) AND (SUPPLIER = :SN) AND (MANUFACTURER = :MAN)"
                        + strSiteCode;
                break;
            case krMANOnly:
                result = "(MANUFACTURER = :MAN)";
                break;
            case krPFAMtoSN:
                result = "(PART_FAMILY =:PFAM) AND (SUPPLIER = :SN)" + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    public String NCDateFld(String status) {
        if (status == null) {
            status = "";
        }
        String result;
        switch (status) {
            case "WA":
                result = " NC_DATE_DIS ";
                break;
            case "WCL":
                result = " NC_DATE_APPR ";
                break;
            default:
                result = " NC_DATE_CLS ";
                break;
        }
        return result;
    }

    public String BuildNCStatus(String status) {
        if (status == null) {
            status = "";
        }
        String result;
        switch (status) {
            case "WA":
                result = " (NC_STATUS in ('WA', 'WCL', 'CLS')) ";
                break;
            case "WCL":
                result = " (NC_STATUS in ('WCL', 'CLS')) ";
                break;
            default:
                result = " (NC_STATUS in ('CLS')) ";
                break;
        }
        return result;
    }
}
