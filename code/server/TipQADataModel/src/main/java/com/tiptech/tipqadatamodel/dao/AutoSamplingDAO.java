package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.domain.IpSampLevelHist;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.function.Function;
import javafx.util.Pair;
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
    
    public static enum IP_UPDATE_SAMP_DATE {
        sNC,
        sGood,
        sSCR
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
        IP_CHANGE_SRC("I"),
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
        IP_GOOD_CHANGE("GOOD INPROCESS"),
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
    
    public QueryClass PopulateTmpTable(QueryClass queryClass) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(queryClass.SQL.toString());
        queryClass.setQueryParameter(query);
        queryClass.result = query.list();
        return queryClass;
    }
    
    /* Query Class */
    
    public class QueryClass {
        public StringBuilder SQL;
        public List<Pair<String, Object> > parameters;
        public List<Pair<String, Date> > dateParameters;
        public List<Object> result;
        
        QueryClass() {
            SQL = new StringBuilder();
            parameters = new ArrayList<>();
            dateParameters = new ArrayList<>();
        }
        
        public QueryClass addParameter(String name, Object value) {
            parameters.add(new Pair<>(name, value));
            return this;
        }
        
        public QueryClass addDateParameter(String name, Date value) {
            dateParameters.add(new Pair<>(name, value));
            return this;
        }
        
        public QueryClass append(String subSql) {
            SQL.append(subSql);
            return this;
        }
        
        public void setQueryParameter(NativeQuery query) {
            String sql = SQL.toString();
            parameters.forEach((condition) -> {
                setParamter(query, sql, condition.getKey(), condition.getValue());
            });
            dateParameters.forEach((condition) -> {
                setDateParameter(query, sql, condition.getKey(), condition.getValue());
            });
        }
    }

    /* Level 2 Methods */
    
    public void RIMovement() {
    }
    
    /* Level 3 Methods */
    
    public void GetIPNCRecords(QueryClass slNonConform, String businessUnit){
        slNonConform.addParameter("BU", businessUnit);
        PopulateTmpTable(slNonConform);
    }
    
    public void GetIPRecords(Long ipDayOverrideTight,
            String businessUnit,
            QueryClass slGoodIPwTight,
            QueryClass slGoodIP,
            QueryClass slScrapIP) throws SQLException{
        
        Date now = dateUtils.getCurrentDBDate();
        if(ipDayOverrideTight == null) {
            ipDayOverrideTight = 0L;
        }
        
        if(slGoodIPwTight != null && ipDayOverrideTight > 0L) {
            slGoodIPwTight.addDateParameter("TightDate",
                    dateUtils.addDay(now, ((Long)(0L - ipDayOverrideTight)).intValue()))
                    .addParameter("BU", businessUnit);
            PopulateTmpTable(slGoodIPwTight);
        }
        
        if(slGoodIP != null){
            if(ipDayOverrideTight > 0L) {
                slGoodIP.append("AND (IPS.CHANGE_DIRECTION = 'R')");
            }
            slGoodIP.addParameter("BU", businessUnit);
            PopulateTmpTable(slGoodIP);
        }
        if(slScrapIP != null){
            slScrapIP.addParameter("BU", businessUnit);
            PopulateTmpTable(slScrapIP);
        }
        
    }
    
    public void IPUpdateStartDate (IP_UPDATE_SAMP_DATE src,
            Date date,
            Long ipMasterPk,
            String planCode,
            String businessUnit){
        String updateSql = " UPDATE IP_SAMP_LEVEL set ";
        switch(src) {
            case sNC:
                updateSql += " NC_START_DATE = :PDate ";
                break;
            case sGood:
                updateSql += " IP_START_DATE = :PDate ";
                break;
            case sSCR:
                updateSql += " SCR_START_DATE = :PDate ";
                break;
            default:
                break;
        }
        updateSql += " WHERE (IP_MASTER_PK = :IP_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) ";
        updateSql += " AND (BUSINESS_UNIT =:BU) ";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery updateQuery = session.createNativeQuery(updateSql);
        setParamter(updateQuery, updateSql, "IP_MASTER_PK", ipMasterPk);
        setParamter(updateQuery, updateSql, "PLAN_CODE", planCode);
        setParamter(updateQuery, updateSql, "BU", businessUnit);
        setDateParameter(updateQuery, updateSql, "PDate", date);
        updateQuery.executeUpdate();
    }
    
    public void UpdateIP(TDirection changeDir,
            Long ipsn,
            String partNumber,
            String operCode,
            Date changeDate,
            Date IPStartDate,
            Date IPScrStartDate,
            Date NCStartDate,
            TChangeSource src,
            Long ipMasterPk,
            String planCode,
            String businessUnit,
            List<String> autoLevelList,
            Long logId,
            List<AgentLogDTO> logs,
            boolean saveLog) {
        String message;
        if(changeDir == TDirection.diRelax) {
            message = "Reducing";
        } else {
            message = "Tightening";
        }
        message = message + " Current Level for PN: " + partNumber
                + ", Operation Code: " + operCode
                + " . Last IPSN:  " + Long.toString(ipsn);
        addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);
        
        Session session = sessionFactory.getCurrentSession();
        
        String getSql = " SELECT * FROM IP_SAMP_LEVEL WHERE (IP_MASTER_PK = :IP_MASTER_PK) ";
        getSql += " AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU) ";
        getSql += " AND (USE_AS_SAMP = 'T') ";
        
        NativeQuery getQuery = session.createNativeQuery(getSql, IpSampLevel.class);
        setParamter(getQuery, getSql, "IP_MASTER_PK", ipMasterPk);
        setParamter(getQuery, getSql, "PLAN_CODE", planCode);
        setParamter(getQuery, getSql, "BU", businessUnit);
        List<IpSampLevel> ipSampLevelList = getQuery.list();
        
        String recDetailStr = "Business Unit: " + businessUnit
                + " Record Key: Part Number = " + partNumber
                + " Operation Code =  " + operCode;
        
        if(ipSampLevelList.isEmpty()) {
            addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                " Fail, UpdateIP(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr
                , logs, saveLog);
            return;
        }
        for(IpSampLevel itrIpSampLevel: ipSampLevelList) {
            try {
                IpSampLevel ipSampLevel = new IpSampLevel();
                BeanUtils.copyProperties(itrIpSampLevel, ipSampLevel);

                ipSampLevel.setPrevLevel(ipSampLevel.getCurrLevel());
                ipSampLevel.setChangeId("system");
                ipSampLevel.setChangeDate(changeDate);
                ipSampLevel.setCurrLvlRev(ipSampLevel.getCurrLvlRev() + 1);
                ipSampLevel.setNcStartDate(NCStartDate);
                ipSampLevel.setIpStartDate(IPStartDate);
                ipSampLevel.setScrStartDate(IPScrStartDate);
                if(ipSampLevel.getCurrLevel() == null || ipSampLevel.getCurrLevel().isEmpty()) {
                    addAgentLogDetails(logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        " Error : "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL  Is Null for --" + recDetailStr
                        , logs, saveLog);
                    continue;
                }
                int index = autoLevelList.indexOf(ipSampLevel.getCurrLevel());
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
                        ipSampLevel.setCurrLevel(autoLevelList.get(index - 1));
                    } else {
                        ipSampLevel.setCurrLevel(ipSampLevel.getCurrLevel());
                    }
                    ipSampLevel.setChangeDirection(changeDir.getValue());
                    ipSampLevel.setChangeSource(TChangeSource.IP_CHANGE_SRC.getValue());
                    ipSampLevel.setChangeReason(TChangeReason.IP_GOOD_CHANGE.getValue());
                } else {
                    if(index < (autoLevelList.size() - 1)) {
                        ipSampLevel.setCurrLevel(autoLevelList.get(index + 1));
                    } else {
                        ipSampLevel.setCurrLevel(ipSampLevel.getCurrLevel());
                    }
                    ipSampLevel.setChangeDirection(changeDir.getValue());
                    ipSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                    ipSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
                }
                saveOrUpdate(ipSampLevel);
                IpSampLevelHist hist = new IpSampLevelHist();
                BeanUtils.copyProperties(ipSampLevel, hist);
                hist.setIpsn(ipsn);
                saveOrUpdate(hist);
            } catch (Exception ex) {
                addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "AutoSamplingDAO.UpdateIP Exception: " + ex.getMessage(),
                    logs, saveLog);
            }
        }
    }
    
    public void BuildProcessIPQuery(
            QueryClass slNonConform,
            QueryClass slGoodIP,
            QueryClass slScrapIP,
            String aSampleType) {
        
        slNonConform.append(" SELECT nc.MOD_LINK_SN AS SN, nc.NC_PN AS PART_NUMBER, nc.OPERATION_CODE, nc.NC_DATE_CREAT AS DATE_COMPLETED ")
                .append(" , 'N' as ID, IPS.CURR_LEVEL, nc.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append(" FROM NONCONFORM nc INNER JOIN IP_MASTER IPM ON ")
                .append(" (nc.NC_PN = IPM.PART_NUMBER) AND (nc.OPERATION_CODE = IPM.OPERATION_CODE) ")
                .append(" INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append(" AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT) ")
                .append(" AND (nc.NC_DATE_CREAT >= IPS.CHANGE_EVENT) ")
                .append(" AND (nc.NC_STATUS <> 'VD') AND (nc.MOD_LINK_FROM = 'IP') ")
                .append(" AND (IPS.R_STATUS = 'A') ")
                .append(" AND (IPS.BUSINESS_UNIT =:BU) ");
        
        // TODO: mbu condition
        slNonConform.append(" AND (ips.BUSINESS_UNIT = nc.BUSINESS_UNIT) ");
        
        slNonConform.append(" AND (IPS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            slNonConform.append(" AND (IPS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            slNonConform.append(" AND (IPS.PLAN_CODE = '1916') ");
        }
        slNonConform.append(" AND (ips.DISCONTINUE = 'F') ");
        
        // in the s/w requirement there was a variable stmpUsedInSamp which was used
        // but no value assigned to it in earlier
        // assigning some possible string to the variable; need to clarify
        String stmpUsedInSamp = "";
        if("Z14".equals(aSampleType)) {
            stmpUsedInSamp = " (USED_IN_Z14_SAMP = 'F') ";
        } else if("1916".equals(aSampleType)) {
            stmpUsedInSamp = " (USED_IN_1916_SAMP = 'F') ";
        } else {
            stmpUsedInSamp = " 1=1 ";
        }
        
        slNonConform.append(" AND (nc.MOD_LINK_SN = (SELECT IPSN FROM IP_RECORD"
                + " WHERE (IPSN = nc.MOD_LINK_SN) AND "
                + stmpUsedInSamp);
        slNonConform.append(" and REINSPECT = 'F' and BUSINESS_UNIT = NC.BUSINESS_UNIT)) ");
        
        
        
        slGoodIP.append(" SELECT ip.IPSN as SN, ip.PART_NUMBER, ip.OPERATION_CODE,"
                + " ip.DATE_COMPLETED, 'G' as ID,  ")
                .append(" ips.CURR_LEVEL, ip.BUSINESS_UNIT, IPS.PLAN_CODE,"
                        + " IPM.IP_MASTER_PK FROM IP_RECORD ip"
                        + " INNER JOIN IP_MASTER IPM ON ")
                .append(" (ip.PART_NUMBER = IPM.PART_NUMBER)"
                        + " AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) ");
        if("Z14".equals(aSampleType)) {
            slGoodIP.append(" (ip.USED_IN_Z14_SAMP = 'F') ");
        } else if("1916".equals(aSampleType)) {
            slGoodIP.append(" (ip.USED_IN_1916_SAMP = 'F') ");
        }
        slGoodIP.append(" INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK "
                + " AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT) ")
                .append(" AND ((ip.QTY_SCRAP = 0) or (ip.QTY_SCRAP is null)) ")
                .append(" AND (ip.DATE_COMPLETED >= IPS.CHANGE_EVENT) ")
                .append(" AND (ip.DATE_COMPLETED >= IPS.CHANGE_EVENT) "
                        + " AND (IPS.R_STATUS = 'A')"
                        + " AND (IPS.USE_AS_SAMP = 'T')"
                        + " AND (IPS.DISCONTINUE = 'F')"
                        + " AND (ip.REINSPECT = 'F') ");
        if("Z14".equals(aSampleType)) {
            slGoodIP.append(" AND (IPS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            slGoodIP.append(" AND (IPS.PLAN_CODE = '1916') ");
        }
        slGoodIP.append(" AND (IPS.BUSINESS_UNIT = :BU) ");
        
        // TODO: mbu condition
        slGoodIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        
        
        
        slScrapIP.append(" SELECT ip.IPSN as SN, ip.part_number, ip.operation_code,"
                + " ip.date_completed, 'B' as id, ")
                .append(" ips.CURR_LEVEL, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK "
                        + " FROM IP_RECORD ip INNER JOIN IP_MASTER IPM ON ")
                .append(" (ip.PART_NUMBER = IPM.PART_NUMBER) AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) ");
        if("Z14".equals(aSampleType)) {
            slScrapIP.append(" (ip.USED_IN_Z14_SAMP = 'F') ");
        } else if("1916".equals(aSampleType)) {
            slScrapIP.append(" (ip.USED_IN_1916_SAMP = 'F') ");
        }
        slScrapIP.append(" INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK"
                + " AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT) ")
                .append(" AND (ip.QTY_SCRAP > 0) ")
                .append(" AND (ip.date_completed >= CHANGE_EVENT) ")
                .append(" AND (IPS.r_status = 'A') AND (IPS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            slScrapIP.append(" AND (IPS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            slScrapIP.append(" AND (IPS.PLAN_CODE = '1916') ");
        }
        slScrapIP.append(" AND (IPS.DISCONTINUE = 'F') AND (ip.REINSPECT = 'F') ")
                .append(" AND (IPS.Business_Unit =:BU) ");
        
        // TODO: mbu condition
        slScrapIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
    }
    
    public void TrimDoubleDipping() {
        
    }
    
    public void UpdateProcessIP(TDirection changeDir,
            String currentLevel,
            Long ipsn,
            String partNumber,
            String operCode,
            Date changeEvent,
            TChangeSource src,
            Long ipMasterPk,
            String planCode,
            String businessUnit,
            boolean stop,
            Long logId,
            List<AgentLogDTO> logs,
            boolean saveLog) throws SQLException {
        String message = "Changing Current Level for PN: " + partNumber
                + ", Operation Code: " + operCode
                + " to " + currentLevel;
        if(stop) {
            message = message + " Discontinue";
        }
        message = message + " Last IPSN: " + Long.toString(ipsn);
        addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);
        
        Session session = sessionFactory.getCurrentSession();
        
        String getSql = " SELECT * FROM IP_SAMP_LEVEL WHERE (IP_MASTER_PK = :IP_MASTER_PK) ";
        getSql += " AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU) ";
        getSql += " AND (USE_AS_SAMP = 'T') ";
        
        NativeQuery getQuery = session.createNativeQuery(getSql, IpSampLevel.class);
        setParamter(getQuery, getSql, "IP_MASTER_PK", ipMasterPk);
        setParamter(getQuery, getSql, "PLAN_CODE", planCode);
        setParamter(getQuery, getSql, "BU", businessUnit);
        List<IpSampLevel> ipSampLevelList = getQuery.list();
        
        String recDetailStr = "Business Unit: " + businessUnit
                + " Record Key: Part Number = " + partNumber
                + " Operation Code =  " + operCode
                + " CURR LEVEL = " + currentLevel
                + " PlanCode = " + planCode;
        
        if(ipSampLevelList.isEmpty()) {
            addAgentLogDetails(logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                " Fail, UpdateProcessIP(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr
                , logs, saveLog);
            return;
        }
        Date now = dateUtils.getCurrentDBDate();
        for(IpSampLevel itrIpSampLevel: ipSampLevelList) {
            try {
                IpSampLevel ipSampLevel = new IpSampLevel();
                BeanUtils.copyProperties(itrIpSampLevel, ipSampLevel);

                ipSampLevel.setPrevLevel(ipSampLevel.getCurrLevel());
                ipSampLevel.setChangeId("system");
                ipSampLevel.setChangeDate(now);
                ipSampLevel.setChangeEvent(changeEvent);
                ipSampLevel.setCurrLvlRev(ipSampLevel.getCurrLvlRev() + 1);
                if(ipSampLevel.getCurrLevel() == null || ipSampLevel.getCurrLevel().isEmpty()) {
                    addAgentLogDetails(logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        " Error : "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL  Is Null for " + recDetailStr
                        , logs, saveLog);
                    continue;
                }
                ipSampLevel.setCurrLevel(currentLevel);
                ipSampLevel.setChangeDirection(changeDir.getValue());
                if(changeDir == TDirection.diRelax) {
                    ipSampLevel.setChangeSource(TChangeSource.IP_CHANGE_SRC.getValue());
                    ipSampLevel.setChangeReason(TChangeReason.IP_GOOD_CHANGE.getValue());
                } else {
                    ipSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                    ipSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
                }
                saveOrUpdate(ipSampLevel);
                IpSampLevelHist hist = new IpSampLevelHist();
                BeanUtils.copyProperties(ipSampLevel, hist);
                saveOrUpdate(hist);
            } catch (Exception ex) {
                addAgentLogDetails(logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, 
                    "AutoSamplingDAO.UpdateProcessIP Exception: " + ex.getMessage(),
                    logs, saveLog);
            }
        }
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
            QueryClass qTemp,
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
    
    public void BuildRIQuery(QueryClass sb,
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
        String message;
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
