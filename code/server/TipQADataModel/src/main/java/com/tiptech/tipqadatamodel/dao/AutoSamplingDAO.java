// LINT_TAG 84FC64E1C9337E7456EDAE66232AD694190980BEAC9F3D9BFE40F2668F67351
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GMinSample;
import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.domain.IpSampLevelHist;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import static java.util.Objects.isNull;

// processAutoSampling is the main function of this class

@Repository(value = "AutoSamplingDAO")
@Transactional
public class AutoSamplingDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(AutoSamplingDAO.class);
    private final Long DFLT_DAYS = 730L;
    private final int CHUNK_SIZE = 100;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private IpSetupDAO ipSetupDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    /* Enums */
    public enum RI_AUTO_SAMP_RELATION {
        krPNtoSN,
        krPNtoMAN,
        krPNtoSNtoMAN,
        krMANOnly,
        krPFAMtoSN
    }

    public enum IP_UPDATE_SAMP_DATE {
        sNC,
        sGood,
        sSCR
    }

    public enum TDirection {
        diRelax("R"),
        diTighten("T"),
        diNormal("N");

        TDirection(String value) {
            this.value = value;
        }

        private final String value;

        public String getValue() {
            return value;
        }
    }

    public enum TChangeSource {
        RI_CHANGE_SRC("R"),
        IP_CHANGE_SRC("I"),
        NC_CHANGE_SRC("N");

        TChangeSource(String value) {
            this.value = value;
        }

        private final String value;

        public String getValue() {
            return value;
        }
    }

    public enum TChangeReason {
        RI_GOOD_CHANGE("GOOD RECEIPTS"),
        IP_GOOD_CHANGE("GOOD INPROCESS"),
        NC_BAD_CHANGE("NONCONFORMANCE");

        TChangeReason(String value) {
            this.value = value;
        }

        private final String value;

        public String getValue() {
            return value;
        }
    }

    private void addAgentLogDetails(AgentInfoDTO agentInfo,
                                    long logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel,
                                    String logTrace,
                                    List<AgentLogDTO> logs,
                                    boolean saveLog) {
        if (saveLog) {
            agentLog.addNextAgentLogForced(agentInfo, logId, logLevel, logTrace, logs);
        } else {
            if (logLevel.getValue() > 2) {
                logger.debug(logTrace);
            } else {
                logger.error(logTrace);
            }
        }
    }

    /**
     * Internal utility class that encapsulates all configuration parameters for auto-sampling operations.
     * Contains setup values, business context, and runtime state shared across processing methods within AutoSamplingDAO.
     * Note: Ensure no Long value of this class is null to prevent NullPointerException during processing.
     */
    private class SetupParameters {
        private String riIgnorePartRev;
        public String riDfltKeyRelVal;
        public String riSubstPartRev;
        public Long riRiGoodDays;
        public Long riNcBadDays;
        public String srNcStatusRate;
        public String riAutoSampExcludePn;
        public Long riDayOverrideTight;
        public boolean riAllowAllNcSamp;
        public Long riRiGoodRcpts;
        public Long riNcBadQty;
        public Long ip1916BadDays;
        public Long ri1916BadDays;
        public Long ip1916GoodDays;
        public Long ri1916GoodDays;
        public String z14StopSamp;
        public Long z14NumStopSamp;
        public String riZ14StopSamp;
        public Long riZ14NumStopSamp;
        public Long ipIpSetupSn;
        public Long riRiSetupSn;
        public Long ipDayOverrideTight;
        public Long ipIpGoodDays;
        public Long ipIpGoodRcpts;
        public Long ipScrBadDays;
        public Long ipScrBadQty;
        public Long ipNcBadDays;
        public Long ipNcBadQty;
        public List<String> autoLevelList;
        public long logId;
        public boolean saveLog;
        public List<AgentLogDTO> logs;
        public String businessUnit;
        public String mbu;
        public boolean siteIsManaged;
        public boolean inMBU;
        public RI_AUTO_SAMP_RELATION riAutoSampKeyRel;
    }

    /**
     * Main entry point for automatic sampling level adjustments based on inspection history.
     * Processes all eligible parts/operations and adjusts sampling levels (tighten/relax) according to 
     * quality performance data from receiving inspection, nonconformance, and in-process records.
     * 
     * @param agentInfo agent execution context containing business unit and user information
     * @param logId unique identifier for this processing session's audit log
     * @param logs collection to store detailed processing log entries for database persistence
     */
    public void processAutoSampling(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        if(agentInfo == null) {
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "AutoSamplingDAO.processAutoSampling: agentDetails is null",
                    logs, true);
            return;
        }
        SetupParameters setupParameters = new SetupParameters();
        setupParameters.businessUnit = agentInfo.getBusinessUnit();
        setupParameters.saveLog = true;
        setupParameters.logId = logId;
        setupParameters.logs = logs;
        this.executeSamplingProcess(setupParameters, agentInfo);
    }

    /**
     * Executes the core sampling process workflow including setup validation, data collection, and level adjustments.
     * Coordinates all sub-processes: parameter loading, IP query building, cache initialization, and batch processing.
     */
    private void executeSamplingProcess(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        IpSetup ipSetup;
        try {
            ipSetup = this.getSetUpParametersFromIpSetup(setupParameters);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.getSetUpParametersFromIpSetup Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }

        RiSetup riSetup;
        try {
            riSetup = this.getSetUpParametersFromRiSetup(setupParameters);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.getSetUpParametersFromRiSetup Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }

        GBusinessUnit gBusinessUnit;
        try {
            gBusinessUnit = businessUnitDAO.getGBusinessUnit(setupParameters.businessUnit);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "BusinessUnitDAO.getGBusinessUnit Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }
        if(gBusinessUnit == null) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "AutoSamplingDAO.executeSamplingProcess Business Unit not found for businessUnit = " + setupParameters.businessUnit,
                    setupParameters.logs, setupParameters.saveLog);
            return;
        }

        setupParameters.siteIsManaged = "T".equals(gBusinessUnit.getActivateSupplierBySiteCode());
        setupParameters.mbu = gBusinessUnit.getParentBu();
        setupParameters.inMBU = (gBusinessUnit.getParentBu() == null
                || gBusinessUnit.getParentBu().equals(gBusinessUnit.getBusinessUnit()))
                && "T".equals(gBusinessUnit.getBuIsMasterBu());

        this.executeAutoSamp(setupParameters, agentInfo);
        this.executeZ14Samp(setupParameters, agentInfo);
        this.execute1916Samp(setupParameters, agentInfo);

        Date currentDate = dateUtils.getCurrentUTCDate();
        if(!isNull(riSetup)) {
            riSetup.setAutoSampRunDate(currentDate);
            saveOrUpdate(riSetup);
        }
        if(!isNull(ipSetup)) {
            ipSetup.setAutoSampRunDate(currentDate);
            saveOrUpdate(ipSetup);
        }
    }

    private IpSetup getSetUpParametersFromIpSetup(SetupParameters setupParameters){
        IpSetup ipSetup = ipSetupDAO.getIpSetupObject(setupParameters.businessUnit);

        if(ipSetup != null) {
            setupParameters.ipIpSetupSn = ipSetup.getIpsetupSn();
            setupParameters.ipDayOverrideTight = TipUtils.convertToLong(ipSetup.getDayOverrideTight(), 0L);
            setupParameters.ipIpGoodDays = TipUtils.convertToLong(ipSetup.getIpGoodDays(), 0L);
            if(setupParameters.ipIpGoodDays < 1) {
                setupParameters.ipIpGoodDays = DFLT_DAYS;
            }
            setupParameters.ipIpGoodRcpts = TipUtils.convertToLong(ipSetup.getIpGoodRcpts(), 0L);
            setupParameters.ipScrBadDays = TipUtils.convertToLong(ipSetup.getIpScrapDays(), 0L);
            if(setupParameters.ipScrBadDays < 1) {
                setupParameters.ipScrBadDays = DFLT_DAYS;
            }
            setupParameters.ipScrBadQty = TipUtils.convertToLong(ipSetup.getIpScrapRcpts(), 0L);
            setupParameters.ipNcBadDays = TipUtils.convertToLong(ipSetup.getNcBadDays(), 0L);
            if(setupParameters.ipNcBadDays < 1) {
                setupParameters.ipNcBadDays = DFLT_DAYS;
            }
            setupParameters.ip1916GoodDays = TipUtils.convertToLong(ipSetup.getIpGoodDays1916(), 0L);
            if(setupParameters.ip1916GoodDays < 1) {
                setupParameters.ip1916GoodDays = DFLT_DAYS;
            }
            setupParameters.ip1916BadDays = TipUtils.convertToLong(ipSetup.getIpBadDays1916(), 0L);
            if(setupParameters.ip1916BadDays < 1) {
                setupParameters.ip1916BadDays = DFLT_DAYS;
            }
            setupParameters.ipNcBadQty = TipUtils.convertToLong(ipSetup.getNcBadQty(), 0L);
            setupParameters.z14NumStopSamp = TipUtils.convertToLong(ipSetup.getZ14NumStopSamp(), 0L);
            setupParameters.z14StopSamp = ipSetup.getZ14StopSampling();
        }
        return ipSetup;
    }

    private RiSetup getSetUpParametersFromRiSetup(SetupParameters setupParameters){
        RiSetup riSetup = riSetupDAO.getSiConfig(setupParameters.businessUnit);

        if(riSetup != null) {
            setupParameters.riRiSetupSn = TipUtils.convertToLong(riSetup.getRisetupSn(), 0L);
            setupParameters.srNcStatusRate = riSetup.getNcStatusRate();
            switch(riSetup.getAutoSampKeyRel()){
                case "M":
                    setupParameters.riAutoSampKeyRel = RI_AUTO_SAMP_RELATION.krPNtoMAN;
                    break;
                case "B":
                    setupParameters.riAutoSampKeyRel = RI_AUTO_SAMP_RELATION.krPNtoSNtoMAN;
                    break;
                case "O":
                    setupParameters.riAutoSampKeyRel = RI_AUTO_SAMP_RELATION.krMANOnly;
                    break;
                case "F":
                    setupParameters.riAutoSampKeyRel = RI_AUTO_SAMP_RELATION.krPFAMtoSN;
                    break;
                default:
                    setupParameters.riAutoSampKeyRel = RI_AUTO_SAMP_RELATION.krPNtoSN;
                    break;
            }
            setupParameters.riZ14StopSamp = riSetup.getZ14StopSampling();
            setupParameters.riZ14NumStopSamp = TipUtils.convertToLong(riSetup.getZ14NumStopSamp(), 0L);
            setupParameters.riAutoSampExcludePn = riSetup.getExcludePn();
            setupParameters.riSubstPartRev = riSetup.getSubstPartRev();
            setupParameters.riIgnorePartRev = riSetup.getIgnorePartRev();
            setupParameters.riDfltKeyRelVal = riSetup.getDfltKeyRelVal();
            setupParameters.riAllowAllNcSamp = "T".equals(riSetup.getAllowAllNcSamp());
            setupParameters.riRiGoodDays = TipUtils.convertToLong(riSetup.getRiGoodDays(), 0L);
            setupParameters.ri1916GoodDays = TipUtils.convertToLong(riSetup.getRiGoodDays1916(), 0L);
            if(setupParameters.ri1916GoodDays < 1) {
                setupParameters.ri1916GoodDays = DFLT_DAYS;
            }
            setupParameters.ri1916BadDays = TipUtils.convertToLong(riSetup.getRiBadDays1916(), 0L);
            if(setupParameters.ri1916BadDays < 1) {
                setupParameters.ri1916BadDays = DFLT_DAYS;
            }
            setupParameters.riNcBadDays = TipUtils.convertToLong(riSetup.getNcBadDays(), 0L);
            if(setupParameters.riNcBadDays < 1) {
                setupParameters.riNcBadDays = DFLT_DAYS;
            }
            setupParameters.riDayOverrideTight = TipUtils.convertToLong(riSetup.getDayOverrideTight(), 0L);
            setupParameters.riRiGoodRcpts = TipUtils.convertToLong(riSetup.getRiGoodRcpts(), 0L);
            setupParameters.riNcBadQty = TipUtils.convertToLong(riSetup.getNcBadQty(), 0L);
        }
        return riSetup;
    }

    private List<String> getAutoLevelStringList(String businessUnit) {
        SelectQuery<?> autoLevel = new SelectQuery<>();
        autoLevel.append("SELECT AUTO_LEVEL, AUTO_LEVEL_ORDER FROM G_AUTO_LEVEL")
                .append(" WHERE (AUTO_LEVEL IS NOT NULL)")
                .append(" AND (TIP_DEFAULT = 'F')")
                .append(" AND (BUSINESS_UNIT = :BU)")
                .append(" ORDER BY AUTO_LEVEL_ORDER DESC ")
                .addParameter("BU", businessUnit);
        autoLevel.fetchRawResultList();
        
        List<String> result = new ArrayList<>();
        for (Object[] row : autoLevel.getRawResultList()) {
            if (row != null && row.length > 0 && row[0] != null) {
                result.add(String.valueOf(row[0]));
            }
        }
        return result;
    }

    private void executeAutoSamp(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            setupParameters.autoLevelList = this.getAutoLevelStringList(setupParameters.businessUnit);
            try {
                this.ipAdjustments(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ipAdjustments Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                this.riMovement(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.riMovement Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.executeAutoSamp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    private void executeZ14Samp (SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            try {
                this.processIPZ14(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.processIPZ14 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                this.processRIZ14(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.processRIZ14 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.executeZ14Samp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    private void execute1916Samp (SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            try {
                this.processIP1916(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.processIP1916 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                this.processRi1916(setupParameters, agentInfo);
            } catch (Exception ex) {
                this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.processRi1916 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.execute1916Samp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    /* All Auxilary DTO */
    private class RIMovementResultDTO {
        public String partNumber;
        public String partFamily;
        public String manufacturer;
        public String siteCode;
        public String supplier;
        public long riMasterPk;
        public String useAsSamp;
        public String planCode;
        public Date changeDate;
        public String changeDirection;

        RIMovementResultDTO(Object[] element) {
            partNumber = String.valueOf(element[0]);
            supplier = String.valueOf(element[1]);
            siteCode = String.valueOf(element[2]);
            manufacturer = String.valueOf(element[3]);
            partFamily = String.valueOf(element[4]);
            riMasterPk = TipUtils.convertToLong(element[5]);
            useAsSamp = String.valueOf(element[6]);
            planCode = String.valueOf(element[7]);
            changeDate = (Date) (element[8]);
            changeDirection = String.valueOf(element[9]);
        }
    }

    private class BuildRIQueryDTO {
        public Date DC;
        public Long SN;
        public String ModLinkFrom;
        public String ID;
        public String businessUnit;

        BuildRIQueryDTO(Object[] element) {
            DC = element[0] == null ? null : (Date) element[0];
            SN = TipUtils.convertToLong(element[1]);
            ModLinkFrom = String.valueOf(element[2]);
            ID = String.valueOf(element[3]);
            businessUnit = String.valueOf(element[4]);
        }
    }

    private class BuildIPQueryDTO {
        public Long ipsn;
        public String partNumber;
        public String operationCode;
        public BigDecimal qtyScrap;
        public Date dateCompleted;
        public String ID;
        public Date ipStartDate;
        public Date ncStartDate;
        public Date scrStartDate;
        public String businessUnit;
        public String planCode;
        public Long ipMasterPk;

        BuildIPQueryDTO(Object[] element) {
            ipsn = TipUtils.convertToLong(element[0]);
            partNumber = String.valueOf(element[1]);
            operationCode = String.valueOf(element[2]);
            qtyScrap = TipUtils.convertToBigDecimal(element[3]);
            dateCompleted = element[4] == null ? null : (Date) element[4];
            ID = String.valueOf(element[5]);
            ipStartDate = element[6] == null ? null : (Date) element[6];
            ncStartDate = element[7] == null ? null : (Date) element[7];
            scrStartDate = element[8] == null ? null : (Date) element[8];
            businessUnit = String.valueOf(element[9]);
            planCode = String.valueOf(element[10]);
            ipMasterPk = TipUtils.convertToLong(element[11]);
        }
    }

    private class BuildProcessIPQueryDTO {
        public Long SN;
        public String partNumber;
        public String operationCode;
        public Date dateCompleted;
        public String ID;
        public String currLevel;
        public String businessUnit;
        public String planCode;
        public long ipMasterPk;

        BuildProcessIPQueryDTO(Object[] element) {
            SN = TipUtils.convertToLong(element[0]);
            partNumber = String.valueOf(element[1]);
            operationCode = String.valueOf(element[2]);
            dateCompleted = element[3] == null ? null : (Date) element[3];
            ID = String.valueOf(element[4]);
            currLevel = String.valueOf(element[5]);
            businessUnit = String.valueOf(element[6]);
            planCode = String.valueOf(element[7]);
            ipMasterPk = TipUtils.convertToLong(element[8]);
        }
    }

    private class BuildProcessRIQueryDTO {
        public Long SN;
        public String partNumber;
        public String supplier;
        public String siteCode;
        public String manufacturer;
        public String partFamily;
        public Date sourceDate;
        public String ID;
        public String businessUnit;
        public String discontinue;
        public String useAsSamp;
        public Date changeEvent;
        public String currLevel;
        public String planCode;
        public long riMasterPk;

        BuildProcessRIQueryDTO(Object[] element) {
            SN = TipUtils.convertToLong(element[0]);
            partNumber = String.valueOf(element[1]);
            supplier = String.valueOf(element[2]);
            siteCode = String.valueOf(element[3]);
            manufacturer = String.valueOf(element[4]);
            partFamily = String.valueOf(element[5]);
            sourceDate = element[6] == null ? null : (Date) element[6];
            ID = String.valueOf(element[7]);
            businessUnit = String.valueOf(element[8]);
            discontinue = String.valueOf(element[9]);
            useAsSamp = String.valueOf(element[10]);
            changeEvent = element[11] == null ? null : (Date) element[11];
            currLevel = String.valueOf(element[12]);
            planCode = String.valueOf(element[13]);
            riMasterPk = TipUtils.convertToLong(element[14]);
        }
    }

    /* Auxiliary DTO define ends */

    private List<BuildIPQueryDTO> getNcRecordsForIpAdjustments(SetupParameters setupParameters) {
        SelectQuery<BuildIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT NC.MOD_LINK_SN AS IPSN, NC.NC_PN AS PART_NUMBER, NC.OPERATION_CODE, '1' AS QTY_SCRAP, NC.NC_DATE_CREAT AS DATE_COMPLETED, 'N' as ID, ")
                .append("IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, NC.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM NONCONFORM NC ")
                .append("INNER JOIN IP_MASTER IPM ON NC.NC_PN = IPM.PART_NUMBER AND NC.OPERATION_CODE = IPM.OPERATION_CODE AND NC.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("LEFT JOIN IP_SAMP_LEVEL_HIST IPSH ON NC.MOD_LINK_SN = IPSH.IPSN AND IPSH.USE_AS_SAMP = 'T' AND IPSH.BUSINESS_UNIT = NC.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND NC.NC_DATE_CREAT >= IPS.NC_START_DATE ")
                .append("WHERE IPSH.IPSN IS NULL AND NC.NC_STATUS <> 'VD' ")
                .append(" AND NC.MOD_LINK_FROM = 'IP' AND IPM.R_STATUS = 'A' ")
                .append(" AND (IPS.BUSINESS_UNIT = :BU) ");
        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "NC.", false,
                    true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = NC.BUSINESS_UNIT) ");
        }
        query.append(" AND (IPS.USE_AS_SAMP = 'T') ") //JPC ATS#5426
                .append(" AND (IPS.PLAN_CODE = 'AUTO') ")
                .addParameter("BU", setupParameters.businessUnit);

        query.fetchTypedResultList(BuildIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildIPQueryDTO> getGoodIpForIpAdjustments(SetupParameters setupParameters) {
        SelectQuery<BuildIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT ip.IPSN, ip.PART_NUMBER, ip.OPERATION_CODE, ip.QTY_SCRAP, ip.DATE_COMPLETED, 'I' as ID, ")
                .append("IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM IP_RECORD ip ")
                .append("INNER JOIN IP_MASTER IPM ON ip.PART_NUMBER = IPM.PART_NUMBER ")
                .append("AND ip.OPERATION_CODE = IPM.OPERATION_CODE AND ip.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("LEFT JOIN IP_SAMP_LEVEL_HIST hist ON ip.IPSN = hist.IPSN ")
                .append("AND hist.USE_AS_SAMP = 'T' AND hist.BUSINESS_UNIT = ip.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND ip.DATE_COMPLETED >= IPS.IP_START_DATE ")
                .append("WHERE hist.IPSN IS NULL ")
                .append("AND ((ip.QTY_SCRAP = 0) OR (ip.QTY_SCRAP IS NULL)) ")
                .append("AND IPM.R_STATUS = 'A' AND IPS.USE_AS_SAMP = 'T' ")
                .append("AND (IPS.PLAN_CODE = 'AUTO') ")
                .append("AND (IPS.BUSINESS_UNIT = :BU) ");

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "ip.", false,
                    true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }

        if(setupParameters.ipDayOverrideTight > 0L) {
            query.append(" AND (IPS.CHANGE_DIRECTION = 'R') ");
        }

        query.addParameter("BU", setupParameters.businessUnit);
        query.fetchTypedResultList(BuildIPQueryDTO::new);

        return query.getTypedResultList();
    }

    private List<BuildIPQueryDTO> getGoodIpWithTightForIpAdjustments(SetupParameters setupParameters, Date currentUtcDate) {
        SelectQuery<BuildIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT ip.IPSN, ip.PART_NUMBER, ip.OPERATION_CODE, ip.QTY_SCRAP, ip.DATE_COMPLETED, 'I' as ID, ")
                .append("IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM IP_RECORD ip ")
                .append("INNER JOIN IP_MASTER IPM ON ip.PART_NUMBER = IPM.PART_NUMBER ")
                .append("AND ip.OPERATION_CODE = IPM.OPERATION_CODE AND ip.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("LEFT JOIN IP_SAMP_LEVEL_HIST hist ON ip.IPSN = hist.IPSN ")
                .append("AND hist.USE_AS_SAMP = 'T' AND hist.BUSINESS_UNIT = ip.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT ")
                .append("WHERE hist.IPSN IS NULL ")
                .append("AND ((ip.QTY_SCRAP = 0) OR (ip.QTY_SCRAP IS NULL)) ")
                .append("AND (ip.DATE_COMPLETED > (SELECT MAX(CHANGE_DATE) ")
                .append("FROM IP_SAMP_LEVEL_HIST ISH ")
                .append("INNER JOIN IP_MASTER IM ON ISH.IP_MASTER_PK = IM.IP_MASTER_PK ")
                .append("WHERE (CHANGE_DIRECTION = 'T') AND (CHANGE_DATE IS NOT NULL) ")
                .append("AND (IM.PART_NUMBER = ip.PART_NUMBER) AND (IM.OPERATION_CODE = ip.OPERATION_CODE) ")
                .append("AND (ISH.USE_AS_SAMP = 'T') AND (ISH.PLAN_CODE = 'AUTO') ")
                .append("HAVING MAX(ISH.CHANGE_DATE) < :TightDate)) ")
                .append("AND (IPS.R_STATUS = 'A') ")
                .append("AND (IPS.USE_AS_SAMP = 'T') ") //JPC ATS#5426
                .append("AND (IPS.PLAN_CODE = 'AUTO') ")
                .append("AND (IPS.BUSINESS_UNIT = :BU) ")
                .addParameter("TightDate", DateUtils.addDay(currentUtcDate, -(setupParameters.ipDayOverrideTight.intValue())))
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "ip.", false,
                    true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }

        query.fetchTypedResultList(BuildIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildIPQueryDTO> getScrapIpForIpAdjustments(SetupParameters setupParameters) {
        SelectQuery<BuildIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT ip.ipsn, ip.part_number, ip.operation_code, ip.qty_scrap, ip.date_completed, 'S' as id, ")
                .append("IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM IP_RECORD ip  ")
                .append("INNER JOIN IP_MASTER IPM ON ip.PART_NUMBER = IPM.PART_NUMBER ")
                .append("AND ip.OPERATION_CODE = IPM.OPERATION_CODE AND ip.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("LEFT JOIN IP_SAMP_LEVEL_HIST hist ON ip.IPSN = hist.IPSN ")
                .append("AND hist.USE_AS_SAMP = 'T' AND hist.BUSINESS_UNIT = ip.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND ip.DATE_COMPLETED >= IPS.SCR_START_DATE ")
                .append("WHERE hist.IPSN IS NULL AND ip.QTY_SCRAP > 0 ")
                .append("AND IPS.R_STATUS = 'A' ")
                .append("AND (IPS.USE_AS_SAMP = 'T') ") // JPC ATS#5426
                .append("AND (IPS.PLAN_CODE = 'AUTO') ")
                .append("AND IPS.BUSINESS_UNIT = :BU ")
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "ip.", false,
                    true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }

        query.fetchTypedResultList(BuildIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private void ipAdjustments(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        Date now = dateUtils.getCurrentUTCDate();
        List<BuildIPQueryDTO> ipQueryList = new ArrayList<>();

        ipQueryList.addAll(this.getNcRecordsForIpAdjustments(setupParameters));
        ipQueryList.addAll(this.getGoodIpForIpAdjustments(setupParameters));
        ipQueryList.addAll(this.getGoodIpWithTightForIpAdjustments(setupParameters, now));
        ipQueryList.addAll(this.getScrapIpForIpAdjustments(setupParameters));

        // Collect unique (ipMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> ipSampLevelCacheKeys = ipQueryList.stream()
                .map(record -> record.ipMasterPk + "|" + record.planCode + "|" + record.businessUnit)
                .collect(Collectors.toSet());
        
        Map<String, IpSampLevel> ipSampLevelCache = this.buildIpSampLevelCache(ipSampLevelCacheKeys);
        List<IpSampLevel> modifiedIpSampLevels = new ArrayList<>();
        List<IpSampLevelHist> histRecords = new ArrayList<>();

        ipQueryList.stream()
                .collect(Collectors.groupingBy(record -> 
                        record.partNumber + "|" + record.operationCode,
                        LinkedHashMap::new,
                        Collectors.toList())
                ).values()
                .forEach(groupRecords -> this.processIpAdjustmentsForGroup(groupRecords, setupParameters, ipSampLevelCache, modifiedIpSampLevels, histRecords, now, agentInfo));

        // Batch persist all modified IpSampLevel records
        modifiedIpSampLevels.forEach(this::saveOrUpdate);
        
        // Batch persist all history records
        histRecords.forEach(this::saveOrUpdate);
    }

    /**
     * Processes IP sampling adjustments for a grouped set of records with the same part/operation.
     * Uses cached IpSampLevel records to minimize database interactions and batch history creation.
     */
    private void processIpAdjustmentsForGroup(List<BuildIPQueryDTO> groupRecords,
                                              SetupParameters setupParameters,
                                              Map<String, IpSampLevel> ipSampLevelCache,
                                              List<IpSampLevel> modifiedIpSampLevels,
                                              List<IpSampLevelHist> histRecords,
                                              Date now,
                                              AgentInfoDTO agentInfo) {
        if(groupRecords.isEmpty()) {
            return;
        }
        
        BuildIPQueryDTO firstRecord = groupRecords.get(0);
        int IPCount = 0;
        int NCCount = 0;
        int ScrCount = 0;
        Date nextIPDate = null;
        Date nextNCDate = null;
        Date nextScrDate = null;
        Date tmpIPStartDate = firstRecord.ipStartDate;
        Date tmpSCRStartDate = firstRecord.scrStartDate;
        Date tmpNCStartDate = firstRecord.ncStartDate;
        Long ipMasterPk = firstRecord.ipMasterPk;
        String planCode = firstRecord.planCode;
        String tmpPartNum = firstRecord.partNumber;
        String tmpOpCode = firstRecord.operationCode;

        for(BuildIPQueryDTO tblResults : groupRecords) {
            if("I".equals(tblResults.ID) && IPCount > 0 && nextIPDate == null) {
                nextIPDate = tblResults.dateCompleted;
            } else if("N".equals(tblResults.ID) && NCCount > 0 && nextNCDate == null) {
                nextNCDate = tblResults.dateCompleted;
            } else if("S".equals(tblResults.ID) && ScrCount > 0 && nextScrDate == null) {
                nextScrDate = tblResults.dateCompleted;
            }
            try {
                if("I".equals(tblResults.ID)) {
                    if(IPCount == 0) {
                        tmpIPStartDate = tblResults.dateCompleted;
                        nextIPDate = null;
                    }
                    IPCount++;
                    if(nextNCDate != null && tblResults.dateCompleted != null &&
                            DateUtils.differenceInDays(tmpIPStartDate, tblResults.dateCompleted) > setupParameters.ipIpGoodDays) {
                        if(nextIPDate != null) {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sGood,
                                    nextIPDate,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpIPStartDate = nextIPDate;
                            nextIPDate = null;
                        } else {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sGood,
                                    tblResults.dateCompleted,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpIPStartDate = tblResults.dateCompleted;
                        }
                        if(IPCount > 0) {
                            IPCount--;
                        }
                    } else if (setupParameters.ipIpGoodRcpts > 0L && IPCount >= setupParameters.ipIpGoodRcpts) {
                        if(tmpNCStartDate == null) {
                            tmpNCStartDate = tblResults.ncStartDate;
                        }
                        if(tmpSCRStartDate == null) {
                            tmpSCRStartDate = tblResults.scrStartDate;
                        }
                        this.updateCachedIpSampLevel(TDirection.diRelax,
                                null,
                                ipMasterPk,
                                tblResults.ipsn,
                                tmpPartNum,
                                tmpOpCode,
                                now,
                                null,
                                tblResults.dateCompleted,
                                tmpSCRStartDate,
                                tmpNCStartDate,
                                planCode,
                                setupParameters.businessUnit,
                                setupParameters.autoLevelList,
                                ipSampLevelCache,
                                modifiedIpSampLevels,
                                histRecords,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo,
                                false);
                        IPCount = 0;
                    }
                } else if("S".equals(tblResults.ID)) {
                    if(ScrCount == 0) {
                        tmpSCRStartDate = tblResults.scrStartDate;
                        nextScrDate = null;
                    }
                    IPCount = 0;
                    ScrCount++;
                    if(tmpSCRStartDate != null && tblResults.scrStartDate != null &&
                            DateUtils.differenceInDays(tmpSCRStartDate, tblResults.scrStartDate) > setupParameters.ipScrBadDays) {
                        if(nextScrDate != null) {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sSCR,
                                    nextScrDate,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpSCRStartDate = nextScrDate;
                            nextScrDate = null;
                        } else {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sSCR,
                                    tblResults.dateCompleted,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpSCRStartDate = tblResults.dateCompleted;
                        }
                        if(ScrCount > 0) {
                            ScrCount--;
                        }
                    } else if (setupParameters.ipScrBadQty > 0L && ScrCount >= setupParameters.ipScrBadQty) {
                        if(tmpIPStartDate == null) {
                            tmpIPStartDate = tblResults.ipStartDate;
                        }
                        if(tmpNCStartDate == null) {
                            tmpNCStartDate = tblResults.ncStartDate;
                        }
                        this.updateCachedIpSampLevel(TDirection.diTighten,
                                null,
                                ipMasterPk,
                                tblResults.ipsn,
                                tmpPartNum,
                                tmpOpCode,
                                now,
                                null,
                                tblResults.dateCompleted,
                                tblResults.dateCompleted,
                                tmpNCStartDate,
                                planCode,
                                setupParameters.businessUnit,
                                setupParameters.autoLevelList,
                                ipSampLevelCache,
                                modifiedIpSampLevels,
                                histRecords,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo,
                                false);
                        ScrCount = 0;
                    }
                } else if("N".equals(tblResults.ID)) {
                    if(NCCount == 0) {
                        tmpNCStartDate = tblResults.dateCompleted;
                        nextNCDate = null;
                    }
                    IPCount = 0;
                    NCCount++;
                    if(tmpNCStartDate != null && tblResults.dateCompleted != null &&
                            DateUtils.differenceInDays(tmpNCStartDate, tblResults.dateCompleted) > setupParameters.ipNcBadDays) {
                        if(nextNCDate != null) {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sNC,
                                    nextNCDate,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpNCStartDate = nextNCDate;
                            nextNCDate = null;
                        } else {
                            this.updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE.sNC,
                                    tblResults.dateCompleted,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels);
                            tmpNCStartDate = tblResults.dateCompleted;
                        }
                        if(NCCount > 0) {
                            NCCount--;
                        }
                    } else if (setupParameters.ipNcBadQty > 0L && NCCount >= setupParameters.ipNcBadQty) {
                        if(tmpIPStartDate == null) {
                            tmpIPStartDate = tblResults.ipStartDate;
                        }
                        if(tmpSCRStartDate == null) {
                            tmpSCRStartDate = tblResults.scrStartDate;
                        }
                        this.updateCachedIpSampLevel(TDirection.diTighten,
                                null,
                                ipMasterPk,
                                tblResults.ipsn,
                                tmpPartNum,
                                tmpOpCode,
                                now,
                                null,
                                tblResults.dateCompleted,
                                tmpSCRStartDate,
                                tblResults.dateCompleted,
                                planCode,
                                setupParameters.businessUnit,
                                setupParameters.autoLevelList,
                                ipSampLevelCache,
                                modifiedIpSampLevels,
                                histRecords,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo,
                                false);
                        NCCount = 0;
                    }
                }
            } catch (Exception e) {
                addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        String.format("AutoSamplingDAO.IPAdjustment Exception: %s BusinessUnit: %s Record Key: Part Number = %s  Operation Code = %s",
                                e.getMessage(), setupParameters.businessUnit, tmpPartNum, tmpOpCode
                        ),
                        setupParameters.logs, setupParameters.saveLog);
            }
        }
    }

    /**
     * Processes receiving inspection (RI) records for Z14 sampling level adjustments.
     * Handles RI-specific logic including duplicate filtering and sampling level updates based on inspection results.
     */
    private void processRIZ14(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        List<BuildProcessRIQueryDTO> riQueryResultList = this.getRiQueryResultForZ14And1916("Z14", setupParameters);
        List<BuildProcessRIQueryDTO> riQueryResultCloneList = this.trimDoubleDippingForRIProcessQuery(riQueryResultList);

        Set<Long> uniqueSns = riQueryResultList.stream()
                .map(record -> record.SN)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Set<String> uniqueBusinessUnits = riQueryResultList.stream()
                .map(record -> record.businessUnit)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Map<String, Map<Long, BigDecimal>> critQtyCache = this.buildCritQtyCache(uniqueSns, uniqueBusinessUnits, "RI");
        Map<String, List<GMinSample>> maxFailQtyCache = this.buildMaxFailQtyCache(uniqueBusinessUnits);

        // Collect unique (riMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> riSampLevelCacheKeys = riQueryResultList.stream()
                .map(record -> record.riMasterPk + "|" + record.planCode + "|" + record.businessUnit)
                .collect(Collectors.toSet());

        Map<String, RiSampLevel> riSampLevelCache = this.buildRiSampLevelCache(riSampLevelCacheKeys);
        List<RiSampLevel> modifiedRiSampLevels = new ArrayList<>();
        Map<String, List<Long>> allUpdates = new HashMap<>();

        riQueryResultList.stream()
                .collect(Collectors.groupingBy(record -> record.partNumber + "|" + record.supplier + "|" + record.siteCode + "|" + record.manufacturer + "|" + record.partFamily,
                        LinkedHashMap::new,
                        Collectors.toList()))
                .values()
                .forEach(groupRecords -> {
                    Map<String, List<Long>> groupUpdates = this.processRiZ14ForGroup(
                            groupRecords,
                            riQueryResultCloneList,
                            critQtyCache,
                            maxFailQtyCache,
                            riSampLevelCache,
                            modifiedRiSampLevels,
                            setupParameters,
                            agentInfo);
                    groupUpdates.forEach((businessUnit, snList) ->
                            allUpdates.computeIfAbsent(businessUnit, k -> new ArrayList<>())
                                    .addAll(snList)
                    );
                });

        // Chunked UPDATE per businessUnit to avoid large IN clauses
        allUpdates.forEach((businessUnit, snList) -> {
            for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
                List<Long> chunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));

                UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                qVariant.append("UPDATE RI_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                        .append("WHERE RISN IN :snList AND BUSINESS_UNIT = :BU ")
                        .addParameter("snList", chunk)
                        .addParameter("BU", businessUnit);
                qVariant.executeStatement();
            }
        });

        // Persist all modified RiSampLevel records, and Corresponding Hist
        modifiedRiSampLevels.forEach(riSampLevel -> {
            this.saveOrUpdate(riSampLevel);
            RiSampLevelHist hist = new RiSampLevelHist();
            BeanUtils.copyProperties(riSampLevel, hist);
            this.saveOrUpdate(hist);
        });
    }

    /**
     * Processes Z14 sampling adjustments for a grouped set of RI records with the same part/operation.
     * Evaluates critical quantity thresholds and determines appropriate sampling level changes for the group.
     */
    private Map<String, List<Long>> processRiZ14ForGroup(
            List<BuildProcessRIQueryDTO> groupRecords,
            List<BuildProcessRIQueryDTO> riQueryResultCloneList,
            Map<String, Map<Long, BigDecimal>> critQtyCache,
            Map<String, List<GMinSample>> maxFailQtyCache,
            Map<String, RiSampLevel> riSampLevelCache,
            List<RiSampLevel> modifiedRiSampLevels,
            SetupParameters setupParameters,
            AgentInfoDTO agentInfo) {
        if(groupRecords.isEmpty()) {
            return new HashMap<>();
        }
        
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(Collections.nCopies(5, Boolean.FALSE));
        List<Long> goodRiSNList = new ArrayList<>();
        BuildProcessRIQueryDTO firstRecord = groupRecords.get(0);
        String tmpPartNum = firstRecord.partNumber;
        String tmpSupplier = firstRecord.supplier;
        String tmpSiteCode = firstRecord.siteCode;
        String tmpMan = firstRecord.manufacturer;
        String tmpPFAM = firstRecord.partFamily;
        Long RiMasterPk = null;
        String PlanCode = "";
        String CurrentLevel = "";
        String CurrentBU = "";
        int good = 0;
        int bad = 0;
        int totalReceipts = 0;
        int swIdx = 0;
        Date ChangeEvent = null;
        BigDecimal critQty = BigDecimal.ZERO;

        for(BuildProcessRIQueryDTO tblResults : groupRecords) {
            try {
                tmpPartNum = tblResults.partNumber;
                tmpSupplier = tblResults.supplier;
                tmpSiteCode = tblResults.siteCode;
                tmpMan = tblResults.manufacturer;
                tmpPFAM = tblResults.partFamily;
                RiMasterPk = tblResults.riMasterPk;
                PlanCode = tblResults.planCode;
                CurrentLevel = tblResults.currLevel;
                CurrentBU = tblResults.businessUnit;
                if ("Z14R".equals(CurrentLevel) && "NB".contains(tblResults.ID) && ChangeEvent == null) {
                    ChangeEvent = tblResults.sourceDate;
                    this.updateCachedRiSampLevel(
                            TDirection.diTighten,
                            "Z14N",
                            tmpPartNum,
                            ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                            tmpSupplier,
                            tmpSiteCode,
                            tmpMan,
                            tmpPFAM,
                            ChangeEvent,
                            dateUtils.getCurrentUTCDate(),
                            RiMasterPk,
                            PlanCode,
                            setupParameters.businessUnit,
                            null,
                            riSampLevelCache,
                            modifiedRiSampLevels,
                            false,
                            setupParameters.logId,
                            setupParameters.logs,
                            setupParameters.saveLog,
                            agentInfo
                    );
                } else if ("Z14N".equals(CurrentLevel)){
                    if("G".equals(tblResults.ID)) {
                        slidingWindow.set(swIdx%5, Boolean.TRUE);
                        swIdx++;
                        good++;
                        if(goodRiSNList.isEmpty()) {
                            goodRiSNList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        } else {
                            goodRiSNList.add(tblResults.SN);
                        }
                        if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodRiSNList, "RI", PlanCode, CurrentBU));
                            goodRiSNList.clear();
                            goodRiSNList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        }
                        if(good >= 10 && ChangeEvent == null) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodRiSNList, "RI", PlanCode, CurrentBU));
                            if(this.isMaxFailQtyValid(critQty, setupParameters.businessUnit, maxFailQtyCache)) {
                                ChangeEvent = tblResults.sourceDate;
                                this.updateCachedRiSampLevel(
                                        TDirection.diRelax,
                                        "Z14R",
                                        tmpPartNum,
                                        ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                        tmpSupplier,
                                        tmpSiteCode,
                                        tmpMan,
                                        tmpPFAM,
                                        ChangeEvent,
                                        dateUtils.getCurrentUTCDate(),
                                        RiMasterPk,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        null,
                                        riSampLevelCache,
                                        modifiedRiSampLevels,
                                        false,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo
                                );
                                goodRiSNList.clear();
                                critQty = BigDecimal.ZERO;
                                good = 0;
                                bad = 0;
                            }
                        }
                    } else if ("BN".contains(tblResults.ID)) {
                        goodRiSNList.clear();
                        good = 0;
                        slidingWindow.set(swIdx % 5, Boolean.FALSE);
                        swIdx++;
                        if(ChangeEvent == null && this.check2outof5(swIdx, slidingWindow)) {
                            ChangeEvent = tblResults.sourceDate;
                            this.updateCachedRiSampLevel(
                                    TDirection.diTighten,
                                    "Z14T",
                                    tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                    tmpSupplier,
                                    tmpSiteCode,
                                    tmpMan,
                                    tmpPFAM,
                                    ChangeEvent,
                                    dateUtils.getCurrentUTCDate(),
                                    RiMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    riSampLevelCache,
                                    modifiedRiSampLevels,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo
                            );
                            swIdx = 0;
                            Collections.fill(slidingWindow, Boolean.FALSE);
                        }
                    }
                } else if ("Z14T".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        good++;
                    } else {
                        good = 0;
                        bad++;
                    }
                    totalReceipts++;
                    if(good >= 5 && bad < 1 && ChangeEvent == null) {
                        ChangeEvent = tblResults.sourceDate;
                        this.updateCachedRiSampLevel(
                                TDirection.diRelax,
                                "Z14N",
                                tmpPartNum,
                                ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                dateUtils.getCurrentUTCDate(),
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                null,
                                riSampLevelCache,
                                modifiedRiSampLevels,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo
                        );
                        good = 0;
                        bad = 0;
                    } else {
                        if("T".equals(setupParameters.riZ14StopSamp) && totalReceipts >= setupParameters.riZ14NumStopSamp.intValue()
                                && bad >= 1  && ChangeEvent == null) {
                            bad = 0;
                            ChangeEvent = tblResults.sourceDate;
                            this.updateCachedRiSampLevel(
                                    TDirection.diTighten,
                                    "Z14T",
                                    tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                    tmpSupplier,
                                    tmpSiteCode,
                                    tmpMan,
                                    tmpPFAM,
                                    ChangeEvent,
                                    dateUtils.getCurrentUTCDate(),
                                    RiMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    riSampLevelCache,
                                    modifiedRiSampLevels,
                                    true,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo
                            );
                        }
                    }
                }
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        String.format("AutoSamplingDAO.processRiZ14ForGroup Exception: %s  BusinessUnit: %s  Record Key: Part Number = %s Supplier = %s Site Code = %s MANUFACTURER = %s Part Family = %s",
                                ex.getMessage(), setupParameters.businessUnit, tmpPartNum, tmpSupplier, tmpSiteCode, tmpMan, tmpPFAM),
                        setupParameters.logs, setupParameters.saveLog);
            }
        }

        Map<String, List<Long>> updatesPerBusinessUnit = new HashMap<>();
        if(ChangeEvent != null) {
            for (BuildProcessRIQueryDTO tblResults : riQueryResultCloneList) {
                if (tmpPartNum.equals(tblResults.partNumber)
                        && tmpSupplier.equals(tblResults.supplier)
                        && tmpSiteCode.equals(tblResults.siteCode)
                        && tmpMan.equals(tblResults.manufacturer)
                        && tmpPFAM.equals(tblResults.partFamily)
                        && tblResults.sourceDate != null
                        && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {

                    updatesPerBusinessUnit.computeIfAbsent(tblResults.businessUnit, k -> new ArrayList<>())
                            .add(tblResults.SN);
                }
            }
        }
        return updatesPerBusinessUnit;
    }

    /**
     * Processes receiving inspection (RI) records for 1916 sampling level adjustments.
     * Handles RI-specific logic for 1916 rule set including duplicate filtering and sampling level updates.
     */
    private void processRi1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        List<BuildProcessRIQueryDTO> riQueryResultList = this.getRiQueryResultForZ14And1916("1916", setupParameters);
        List<BuildProcessRIQueryDTO> riQueryResultCloneList = this.trimDoubleDippingForRIProcessQuery(riQueryResultList);

        Set<Long> uniqueSns = riQueryResultList.stream()
                .map(record -> record.SN)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Set<String> uniqueBusinessUnits = riQueryResultList.stream()
                .map(record -> record.businessUnit)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Map<String, Map<Long, BigDecimal>> critQtyCache = this.buildCritQtyCache(uniqueSns, uniqueBusinessUnits, "RI");

        // Collect unique (riMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> riSampLevelCacheKeys = riQueryResultList.stream()
                .map(record -> record.riMasterPk + "|" + record.planCode + "|" + record.businessUnit)
                .collect(Collectors.toSet());

        Map<String, RiSampLevel> riSampLevelCache = this.buildRiSampLevelCache(riSampLevelCacheKeys);
        List<RiSampLevel> modifiedRiSampLevels = new ArrayList<>();
        
        Map<String, List<Long>> allUpdates = new HashMap<>();
        riQueryResultList.stream()
                .collect(Collectors.groupingBy(record -> record.partNumber + "|" + record.supplier + "|" + record.siteCode + "|" + record.manufacturer + "|" + record.partFamily,
                        LinkedHashMap::new,
                        Collectors.toList()))
                .values()
                .forEach(groupRecords -> {
                    Map<String, List<Long>> groupUpdates = this.processRi1916Group(
                            groupRecords,
                            riQueryResultCloneList,
                            critQtyCache,
                            riSampLevelCache,
                            modifiedRiSampLevels,
                            setupParameters,
                            agentInfo);
                    groupUpdates.forEach((businessUnit, snList) -> 
                            allUpdates.computeIfAbsent(businessUnit, k -> new ArrayList<>()).addAll(snList));
                });
        
        allUpdates.forEach((businessUnit, snList) -> {
            for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
                List<Long> chunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));
                
                UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                qVariant.append("UPDATE RI_RECORD SET USED_IN_1916_SAMP = 'T' ")
                        .append("WHERE RISN IN :snList AND BUSINESS_UNIT = :BU ")
                        .addParameter("snList", chunk)
                        .addParameter("BU", businessUnit);
                qVariant.executeStatement();
            }
        });

        // Persist all modified RiSampLevel records, and Corresponding Hist
        modifiedRiSampLevels.forEach(riSampLevel -> {
            this.saveOrUpdate(riSampLevel);
            RiSampLevelHist hist = new RiSampLevelHist();
            BeanUtils.copyProperties(riSampLevel, hist);
            this.saveOrUpdate(hist);
        });
    }

    /**
     * Processes 1916 sampling adjustments for a grouped set of RI records with the same part/operation.
     * Evaluates critical quantity thresholds and determines appropriate sampling level changes for the 1916 rule set.
     */
    private Map<String, List<Long>> processRi1916Group(List<BuildProcessRIQueryDTO> groupRecords,
                                                       List<BuildProcessRIQueryDTO> riQueryResultCloneList,
                                                       Map<String, Map<Long, BigDecimal>> critQtyCache,
                                                       Map<String, RiSampLevel> riSampLevelCache,
                                                       List<RiSampLevel> modifiedRiSampLevels,
                                                       SetupParameters setupParameters,
                                                       AgentInfoDTO agentInfo) {
        if(groupRecords.isEmpty()) {
            return new HashMap<>();
        }
        
        Date now = dateUtils.getCurrentUTCDate();
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(Collections.nCopies(5, Boolean.FALSE));
        List<Long> goodRiSNList = new ArrayList<>();
        BuildProcessRIQueryDTO firstRecord = groupRecords.get(0);
        String tmpPartNum = firstRecord.partNumber;
        String tmpSupplier = firstRecord.supplier;
        String tmpSiteCode = firstRecord.siteCode;
        String tmpMan = firstRecord.manufacturer;
        String tmpPFAM = firstRecord.partFamily;
        Long RiMasterPk = null;
        String PlanCode = "";
        String CurrentLevel = "";
        String CurrentBU = "";
        int good = 0;
        int swIdx = 0;
        Date ChangeEvent = null;
        BigDecimal critQty = BigDecimal.ZERO;

        for(BuildProcessRIQueryDTO tblResults : groupRecords) {
            try {
                RiMasterPk = tblResults.riMasterPk;
                PlanCode = tblResults.planCode;
                CurrentLevel = tblResults.currLevel;
                CurrentBU = tblResults.businessUnit;
                if ("1916R".equals(CurrentLevel) && ("NB".contains(tblResults.ID)
                        || (tblResults.sourceDate != null
                            && tblResults.sourceDate.compareTo(DateUtils.addDay(now, -(setupParameters.ri1916BadDays.intValue()))) > 0))) {
                    ChangeEvent = tblResults.sourceDate;
                    this.updateCachedRiSampLevel(
                            TDirection.diTighten,
                            "1916N",
                            tmpPartNum,
                            ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                            tmpSupplier,
                            tmpSiteCode,
                            tmpMan,
                            tmpPFAM,
                            ChangeEvent,
                            dateUtils.getCurrentUTCDate(),
                            RiMasterPk,
                            PlanCode,
                            setupParameters.businessUnit,
                            null,
                            riSampLevelCache,
                            modifiedRiSampLevels,
                            false,
                            setupParameters.logId,
                            setupParameters.logs,
                            setupParameters.saveLog,
                            agentInfo
                    );
                } else if ("1916T".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        good++;
                    } else {
                        good = 0;
                    }
                    if(good >= 5) {
                        ChangeEvent = tblResults.sourceDate;
                        this.updateCachedRiSampLevel(
                                TDirection.diRelax,
                                "1916N",
                                tmpPartNum,
                                ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                dateUtils.getCurrentUTCDate(),
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                null,
                                riSampLevelCache,
                                modifiedRiSampLevels,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo
                        );
                        good = 0;
                    }
                } else if ("1916N".equals(CurrentLevel)){
                    if("G".equals(tblResults.ID)) {
                        slidingWindow.set(swIdx%5, Boolean.TRUE);
                        swIdx++;
                        good++;
                        if(goodRiSNList.isEmpty()) {
                            goodRiSNList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        } else {
                            goodRiSNList.add(tblResults.SN);
                        }
                        if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodRiSNList, "RI", PlanCode, CurrentBU));
                            goodRiSNList.clear();
                            goodRiSNList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        }
                        if(good >= 10 && tblResults.sourceDate != null
                            && tblResults.sourceDate.compareTo(DateUtils.addDay(now, -(setupParameters.ri1916GoodDays.intValue()))) > 0) {
                            ChangeEvent = tblResults.sourceDate;
                            this.updateCachedRiSampLevel(
                                    TDirection.diRelax,
                                    "1916R",
                                    tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                    tmpSupplier,
                                    tmpSiteCode,
                                    tmpMan,
                                    tmpPFAM,
                                    ChangeEvent,
                                    dateUtils.getCurrentUTCDate(),
                                    RiMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    riSampLevelCache,
                                    modifiedRiSampLevels,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo
                            );
                            goodRiSNList.clear();
                            critQty = BigDecimal.ZERO;
                            good = 0;
                        }
                    } else if ("BN".contains(tblResults.ID)) {
                        goodRiSNList.clear();
                        good = 0;
                        slidingWindow.set(swIdx % 5, Boolean.FALSE);
                        swIdx++;
                        if(this.check2outof5(swIdx, slidingWindow)) {
                            ChangeEvent = tblResults.sourceDate;
                            this.updateCachedRiSampLevel(
                                    TDirection.diTighten,
                                    "1916T",
                                    tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                    tmpSupplier,
                                    tmpSiteCode,
                                    tmpMan,
                                    tmpPFAM,
                                    ChangeEvent,
                                    dateUtils.getCurrentUTCDate(),
                                    RiMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    riSampLevelCache,
                                    modifiedRiSampLevels,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo
                            );
                            swIdx = 0;
                            Collections.fill(slidingWindow, Boolean.FALSE);
                        }
                    }
                }
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        String.format("AutoSamplingDAO.processRi1916Group Exception: %s BusinessUnit: %s Record Key: Part Number = %s Supplier = %s Site Code = %s MANUFACTURER = %s Part Family = %s",
                                ex.getMessage(), setupParameters.businessUnit, tmpPartNum, tmpSupplier, tmpSiteCode, tmpMan, tmpPFAM),
                        setupParameters.logs, setupParameters.saveLog);
            }
        }
        
        Map<String, List<Long>> updatesPerBusinessUnit = new HashMap<>();
        if(ChangeEvent != null) {
            for (BuildProcessRIQueryDTO tblResults : riQueryResultCloneList) {
                if (tmpPartNum.equals(tblResults.partNumber)
                        && tmpSupplier.equals(tblResults.supplier)
                        && tmpSiteCode.equals(tblResults.siteCode)
                        && tmpMan.equals(tblResults.manufacturer)
                        && tmpPFAM.equals(tblResults.partFamily)
                        && tblResults.sourceDate != null
                        && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {

                    updatesPerBusinessUnit.computeIfAbsent(tblResults.businessUnit, k -> new ArrayList<>())
                            .add(tblResults.SN);
                }
            }
        }
        return updatesPerBusinessUnit;
    }

    /**
     * Processes in-process (IP) inspection records for Z14 sampling level adjustments.
     * Handles IP-specific logic including duplicate filtering and sampling level updates based on process performance.
     */
    private void processIPZ14(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        List<BuildProcessIPQueryDTO> ipQueryResultList = this.fetchBuildProcessIPQueryDTOList("Z14", setupParameters);
        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = this.trimDoubleDippingForIPQuery(ipQueryResultList);

        Set<Long> uniqueSns = ipQueryResultList.stream()
                .map(record -> record.SN)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Set<String> uniqueBusinessUnits = ipQueryResultList.stream()
                .map(record -> record.businessUnit)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Map<String, Map<Long, BigDecimal>> critQtyCache = this.buildCritQtyCache(uniqueSns, uniqueBusinessUnits, "IP");
        Map<String, List<GMinSample>> maxFailQtyCache = this.buildMaxFailQtyCache(uniqueBusinessUnits);

        // Collect unique (ipMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> ipSampLevelCacheKeys = ipQueryResultList.stream()
                .map(record -> record.ipMasterPk + "|" + record.planCode + "|" + record.businessUnit)
                .collect(Collectors.toSet());

        Map<String, IpSampLevel> ipSampLevelCache = this.buildIpSampLevelCache(ipSampLevelCacheKeys);
        List<IpSampLevel> modifiedIpSampLevels = new ArrayList<>();
        List<IpSampLevelHist> histRecords = new ArrayList<>();
        
        Map<String, List<Long>> allUpdates = new HashMap<>();
        ipQueryResultList.stream()
                .collect(Collectors.groupingBy(record -> record.partNumber + "|" + record.operationCode,
                        LinkedHashMap::new,
                        Collectors.toList()))
                .values()
                .forEach(groupRecords -> {
                    Map<String, List<Long>> groupUpdates = this.processIpZ14Group(
                            groupRecords,
                            ipQueryResultCloneList,
                            critQtyCache,
                            maxFailQtyCache,
                            ipSampLevelCache,
                            modifiedIpSampLevels,
                            histRecords,
                            setupParameters,
                            agentInfo);
                    groupUpdates.forEach((businessUnit, snList) -> allUpdates.computeIfAbsent(businessUnit, k -> new ArrayList<>()).addAll(snList));
                });
        
        // Batch update with chunking
        allUpdates.forEach((businessUnit, snList) -> {
            for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
                List<Long> chunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));
                
                UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                qVariant.append("UPDATE IP_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                        .append(" WHERE IPSN IN :snList AND BUSINESS_UNIT = :BU ")
                        .addParameter("snList", chunk)
                        .addParameter("BU", businessUnit);
                qVariant.executeStatement();
            }
        });

        // Batch persist all modified IpSampLevel records
        modifiedIpSampLevels.forEach(this::saveOrUpdate);

        // Batch persist all history records
        histRecords.forEach(this::saveOrUpdate);
    }

    /**
     * Processes Z14 sampling adjustments for a grouped set of IP records with the same part/operation.
     * Implements sliding window logic for "2 out of 5" rule evaluation and determines sampling level changes.
     */
    private Map<String, List<Long>> processIpZ14Group(List<BuildProcessIPQueryDTO> groupRecords,
                                                      List<BuildProcessIPQueryDTO> ipQueryResultCloneList,
                                                      Map<String, Map<Long, BigDecimal>> critQtyCache,
                                                      Map<String, List<GMinSample>> maxFailQtyCache,
                                                      Map<String, IpSampLevel> ipSampLevelCache,
                                                      List<IpSampLevel> modifiedIpSampLevels,
                                                      List<IpSampLevelHist> histRecords,
                                                      SetupParameters setupParameters,
                                                      AgentInfoDTO agentInfo) {
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(Collections.nCopies(5, Boolean.FALSE));
        List<Long> goodIpSnList = new ArrayList<>();
        Date ChangeEvent = null;
        int good = 0;
        int bad = 0;
        int totalReceipts = 0;
        int swIdx = 0;
        BigDecimal critQty = BigDecimal.ZERO;
        String tmpPartNum = "";
        String tmpOpCode = "";
        String CurrentLevel = "";
        String CurrentBU = "";
        String PlanCode = "";

        if(!groupRecords.isEmpty()) {
            tmpPartNum = groupRecords.get(0).partNumber;
            tmpOpCode = groupRecords.get(0).operationCode;
        }

        for(BuildProcessIPQueryDTO tblResults : groupRecords) {
            try {
                tmpPartNum = tblResults.partNumber;
                tmpOpCode = tblResults.operationCode;
                CurrentLevel = tblResults.currLevel;
                CurrentBU = tblResults.businessUnit;
                PlanCode = tblResults.planCode;
                if ("Z14R".equals(CurrentLevel) && "NB".contains(tblResults.ID) && ChangeEvent == null) {
                    ChangeEvent = tblResults.dateCompleted;
                    this.updateCachedIpSampLevel(TDirection.diTighten,
                            "Z14N",
                            tblResults.ipMasterPk,
                            tblResults.SN,
                            tmpPartNum,
                            tmpOpCode,
                            null,
                            ChangeEvent,
                            null,
                            null,
                            null,
                            PlanCode,
                            setupParameters.businessUnit,
                            null,
                            ipSampLevelCache,
                            modifiedIpSampLevels,
                            histRecords,
                            setupParameters.logId,
                            setupParameters.logs,
                            setupParameters.saveLog,
                            agentInfo,
                            false);
                } else if("Z14N".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        slidingWindow.set(swIdx%5, Boolean.TRUE);
                        swIdx++;
                        good++;
                        if(goodIpSnList.isEmpty()) {
                            goodIpSnList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        } else {
                            goodIpSnList.add(tblResults.SN);
                        }
                        if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodIpSnList, "IP", PlanCode, CurrentBU));
                            goodIpSnList.clear();
                            goodIpSnList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        }
                        if(good >= 10 && ChangeEvent == null) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodIpSnList, "IP", PlanCode, CurrentBU));
                            if(this.isMaxFailQtyValid(critQty, setupParameters.businessUnit, maxFailQtyCache)) {
                                ChangeEvent = tblResults.dateCompleted;
                                this.updateCachedIpSampLevel(TDirection.diRelax,
                                        "Z14R",
                                        tblResults.ipMasterPk,
                                        tblResults.SN,
                                        tmpPartNum,
                                        tmpOpCode,
                                        null,
                                        ChangeEvent,
                                        null,
                                        null,
                                        null,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        null,
                                        ipSampLevelCache,
                                        modifiedIpSampLevels,
                                        histRecords,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo,
                                        false);
                                goodIpSnList.clear();
                                critQty = BigDecimal.ZERO;
                                good = 0;
                                bad = 0;
                            }
                        }
                    } else if ("BN".contains(tblResults.ID)) {
                        goodIpSnList.clear();
                        good = 0;
                        slidingWindow.set(swIdx % 5, Boolean.FALSE);
                        swIdx++;
                        if(ChangeEvent == null && this.check2outof5(swIdx, slidingWindow)) {
                            ChangeEvent = tblResults.dateCompleted;
                            this.updateCachedIpSampLevel(TDirection.diTighten,
                                    "Z14T",
                                    tblResults.ipMasterPk,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    null,
                                    ChangeEvent,
                                    null,
                                    null,
                                    null,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels,
                                    histRecords,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo,
                                    false);
                            swIdx = 0;
                            Collections.fill(slidingWindow, Boolean.FALSE);
                        }
                    }
                } else if("Z14T".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        good++;
                    } else {
                        good = 0;
                        bad++;
                    }
                    totalReceipts++;
                    if(good >= 5 && bad < 1 && ChangeEvent == null) {
                        ChangeEvent = tblResults.dateCompleted;
                        this.updateCachedIpSampLevel(TDirection.diRelax,
                                "Z14N",
                                tblResults.ipMasterPk,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                null,
                                ChangeEvent,
                                null,
                                null,
                                null,
                                PlanCode,
                                setupParameters.businessUnit,
                                null,
                                ipSampLevelCache,
                                modifiedIpSampLevels,
                                histRecords,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo,
                                false);
                        good = 0;
                        bad = 0;
                    } else {
                        if("T".equals(setupParameters.z14StopSamp) && totalReceipts >= setupParameters.z14NumStopSamp.intValue()
                                && bad >= 1  && ChangeEvent == null) {
                            bad = 0;
                            ChangeEvent = tblResults.dateCompleted;
                            this.updateCachedIpSampLevel(TDirection.diTighten,
                                    "Z14T",
                                    tblResults.ipMasterPk,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    null,
                                    ChangeEvent,
                                    null,
                                    null,
                                    null,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels,
                                    histRecords,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo,
                                    true);
                        }
                    }
                }
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        String.format("AutoSamplingDAO.processIpZ14Group Exception: %s BusinessUnit: %s Record Key: Part Number = %s Operation Code = %s Z14 CURR LEVEL: %s",
                                ex.getMessage(), setupParameters.businessUnit, tmpPartNum, tmpOpCode, CurrentLevel),
                        setupParameters.logs, setupParameters.saveLog);
            }
        }

        Map<String, List<Long>> updatesPerBusinessUnit = new HashMap<>();
        if(ChangeEvent != null) {
            for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                if(!tmpPartNum.equals(tblResults.partNumber) || !tmpOpCode.equals(tblResults.operationCode)) {
                    continue;
                }
                if(tblResults.dateCompleted != null && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                    updatesPerBusinessUnit.computeIfAbsent(tblResults.businessUnit, k -> new ArrayList<>())
                            .add(tblResults.SN);
                }
            }
        }
        return updatesPerBusinessUnit;
    }

    /**
     * Processes in-process (IP) inspection records for 1916 sampling level adjustments.
     * Handles IP-specific logic for 1916 rule set including duplicate filtering and sampling level updates.
     */
    private void processIP1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        List<BuildProcessIPQueryDTO> ipQueryResultList = this.fetchBuildProcessIPQueryDTOList("1916", setupParameters);
        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = this.trimDoubleDippingForIPQuery(ipQueryResultList);

        Set<Long> uniqueSns = ipQueryResultList.stream()
                .map(record -> record.SN)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Set<String> uniqueBusinessUnits = ipQueryResultList.stream()
                .map(record -> record.businessUnit)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        Map<String, Map<Long, BigDecimal>> critQtyCache = this.buildCritQtyCache(uniqueSns, uniqueBusinessUnits, "IP");

        // Collect unique (ipMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> ipSampLevelCacheKeys = ipQueryResultList.stream()
                .map(record -> record.ipMasterPk + "|" + record.planCode + "|" + record.businessUnit)
                .collect(Collectors.toSet());

        Map<String, IpSampLevel> ipSampLevelCache = this.buildIpSampLevelCache(ipSampLevelCacheKeys);
        List<IpSampLevel> modifiedIpSampLevels = new ArrayList<>();
        List<IpSampLevelHist> histRecords = new ArrayList<>();
        
        Map<String, List<Long>> allUpdates = new HashMap<>();
        ipQueryResultList.stream()
                .collect(Collectors.groupingBy(record -> record.partNumber + "|" + record.operationCode,
                        LinkedHashMap::new,
                        Collectors.toList()))
                .values()
                .forEach(groupRecords -> {
                    Map<String, List<Long>> groupUpdates = this.processIp1916Group(
                            groupRecords,
                            ipQueryResultCloneList,
                            critQtyCache,
                            ipSampLevelCache,
                            modifiedIpSampLevels,
                            histRecords,
                            setupParameters,
                            agentInfo);
                    groupUpdates.forEach((businessUnit, snList) -> 
                            allUpdates.computeIfAbsent(businessUnit, k -> new ArrayList<>()).addAll(snList));
                });
        
        // Batch update with chunking
        allUpdates.forEach((businessUnit, snList) -> {
            for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
                List<Long> chunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));
                
                UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                qVariant.append("UPDATE IP_RECORD SET USED_IN_1916_SAMP = 'T' ")
                        .append(" WHERE IPSN IN :snList AND BUSINESS_UNIT = :BU ")
                        .addParameter("snList", chunk)
                        .addParameter("BU", businessUnit);
                qVariant.executeStatement();
            }
        });

        // Batch persist all modified IpSampLevel records
        modifiedIpSampLevels.forEach(this::saveOrUpdate);

        // Batch persist all history records
        histRecords.forEach(this::saveOrUpdate);
    }

    /**
     * Processes 1916 sampling adjustments for a grouped set of IP records with the same part/operation.
     * Implements sliding window logic for "2 out of 5" rule evaluation and determines sampling level changes for 1916 rule set.
     */
    private Map<String, List<Long>> processIp1916Group(List<BuildProcessIPQueryDTO> groupRecords,
                                                       List<BuildProcessIPQueryDTO> ipQueryResultCloneList,
                                                       Map<String, Map<Long, BigDecimal>> critQtyCache,
                                                       Map<String, IpSampLevel> ipSampLevelCache,
                                                       List<IpSampLevel> modifiedIpSampLevels,
                                                       List<IpSampLevelHist> histRecords,
                                                       SetupParameters setupParameters,
                                                       AgentInfoDTO agentInfo) {
        Date ChangeEvent = null;
        Date now = dateUtils.getCurrentUTCDate();
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(Collections.nCopies(5, Boolean.FALSE));
        List<Long> goodIpSnList = new ArrayList<>();
        int good = 0;
        int swIdx = 0;
        BigDecimal critQty = BigDecimal.ZERO;
        String tmpPartNum = "";
        String tmpOpCode = "";
        String CurrentLevel = "";
        String CurrentBU = "";
        String PlanCode = "";

        if(!groupRecords.isEmpty()) {
            tmpPartNum = groupRecords.get(0).partNumber;
            tmpOpCode = groupRecords.get(0).operationCode;
        }

        for(BuildProcessIPQueryDTO tblResults : groupRecords) {
            try {
                CurrentLevel = tblResults.currLevel;
                CurrentBU = tblResults.businessUnit;
                PlanCode = tblResults.planCode;
                if ("1916R".equals(CurrentLevel)
                        && ("NB".contains(tblResults.ID)
                        || (tblResults.dateCompleted != null
                            && tblResults.dateCompleted.compareTo(DateUtils.addDay(now, -(setupParameters.ip1916BadDays.intValue()))) > 0))) {
                    ChangeEvent = tblResults.dateCompleted;
                    this.updateCachedIpSampLevel(TDirection.diTighten,
                            "1916N",
                            tblResults.ipMasterPk,
                            tblResults.SN,
                            tmpPartNum,
                            tmpOpCode,
                            null,
                            ChangeEvent,
                            null,
                            null,
                            null,
                            PlanCode,
                            setupParameters.businessUnit,
                            null,
                            ipSampLevelCache,
                            modifiedIpSampLevels,
                            histRecords,
                            setupParameters.logId,
                            setupParameters.logs,
                            setupParameters.saveLog,
                            agentInfo,
                            false);
                } else if("1916T".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        good++;
                    } else {
                        good = 0;
                    }
                    if(good >= 5) {
                        ChangeEvent = tblResults.dateCompleted;
                        this.updateCachedIpSampLevel(TDirection.diRelax,
                                "1916N",
                                tblResults.ipMasterPk,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                null,
                                ChangeEvent,
                                null,
                                null,
                                null,
                                PlanCode,
                                setupParameters.businessUnit,
                                null,
                                ipSampLevelCache,
                                modifiedIpSampLevels,
                                histRecords,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo,
                                false);
                        good = 0;
                    }
                } else if ("1916N".equals(CurrentLevel)) {
                    if("G".equals(tblResults.ID)) {
                        slidingWindow.set(swIdx%5, Boolean.TRUE);
                        swIdx++;
                        good++;
                        if(goodIpSnList.isEmpty()) {
                            goodIpSnList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        } else {
                            goodIpSnList.add(tblResults.SN);
                        }
                        if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                            critQty = critQty.add(this.calcCritQtyFromCache(critQtyCache, goodIpSnList, "IP", PlanCode, CurrentBU));
                            goodIpSnList.clear();
                            goodIpSnList.add(tblResults.SN);
                            CurrentBU = tblResults.businessUnit;
                        }
                        if(good >= 10 && tblResults.dateCompleted != null
                            && tblResults.dateCompleted.compareTo(DateUtils.addDay(now, -(setupParameters.ip1916GoodDays.intValue()))) > 0) {
                            ChangeEvent = tblResults.dateCompleted;
                            this.updateCachedIpSampLevel(TDirection.diRelax,
                                    "1916R",
                                    tblResults.ipMasterPk,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    null,
                                    ChangeEvent,
                                    null,
                                    null,
                                    null,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels,
                                    histRecords,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo,
                                    false);
                            goodIpSnList.clear();
                            critQty = BigDecimal.ZERO;
                            good = 0;
                        }
                    } else if ("BN".contains(tblResults.ID)) {
                        goodIpSnList.clear();
                        good = 0;
                        slidingWindow.set(swIdx % 5, Boolean.FALSE);
                        swIdx++;
                        if(this.check2outof5(swIdx, slidingWindow)) {
                            ChangeEvent = tblResults.dateCompleted;
                            this.updateCachedIpSampLevel(TDirection.diTighten,
                                    "1916T",
                                    tblResults.ipMasterPk,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    null,
                                    ChangeEvent,
                                    null,
                                    null,
                                    null,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    null,
                                    ipSampLevelCache,
                                    modifiedIpSampLevels,
                                    histRecords,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo,
                                    false);
                            swIdx = 0;
                            Collections.fill(slidingWindow, Boolean.FALSE);
                        }
                    }
                }
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        String.format("AutoSamplingDAO.processIp1916Group Exception: %s BusinessUnit: %s Record Key: Part Number = %s Operation Code = %s 1916 CURR LEVEL: %s",
                                ex.getMessage(), setupParameters.businessUnit, tmpPartNum, tmpOpCode, CurrentLevel),
                        setupParameters.logs, setupParameters.saveLog);
            }
        }

        Map<String, List<Long>> updatesPerBusinessUnit = new HashMap<>();
        if(ChangeEvent != null) {
            for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                if(!tmpPartNum.equals(tblResults.partNumber)
                    || !tmpOpCode.equals(tblResults.operationCode)) {
                    continue;
                }
                if(tblResults.dateCompleted != null && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                    updatesPerBusinessUnit.computeIfAbsent(tblResults.businessUnit, k -> new ArrayList<>())
                            .add(tblResults.SN);
                }
            }
        }
        return updatesPerBusinessUnit;
    }

    private void riMovement(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        Date now = dateUtils.getCurrentUTCDate();
        SelectQuery<RIMovementResultDTO> qTempl = new SelectQuery<>();
        boolean addRiSampLevelJoin = false;

        qTempl.append(" SELECT DISTINCT ")
                .append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY, ")
                .append(" RIM.RI_MASTER_PK, RIS.USE_AS_SAMP, RIS.PLAN_CODE,")
                .append(" RIS.CHANGE_DATE, RIS.CHANGE_DIRECTION")
                .append(" FROM RI_RECORD RIR INNER JOIN RI_MASTER RIM ON ");
        switch(setupParameters.riAutoSampKeyRel) {
            case krPNtoSN:
                qTempl.append(" RIR.SUPPLIER = RIM.SUPPLIER AND ((RIR.SITE_CODE = rim.SITE_CODE) OR (RIM.SITE_CODE = :DFLT)) ")
                        .append(" AND (RIR.PART_NUMBER = rim.PART_NUMBER) ")
                        .append(" AND (RIM.MANUFACTURER = :DFLT) ")
                        .append(" AND (RIM.PART_FAMILY = :DFLT)")
                        .append(" AND (RIR.BUSINESS_UNIT = RIM.BUSINESS_UNIT)");
                addRiSampLevelJoin = true;
                break;
            case krPNtoMAN:
                qTempl.append(" (RIR.MANUFACTURER = RIM.MANUFACTURER)  ")
                        .append(" AND (RIR.PART_NUMBER = RIM.PART_NUMBER)  ")
                        .append(" AND (RIM.SUPPLIER = :DFLT)  ")
                        .append(" AND (RIM.SITE_CODE = :DFLT)  ")
                        .append(" AND (RIM.PART_FAMILY = :DFLT) ");
                addRiSampLevelJoin = true;
                break;
            case krPNtoSNtoMAN:
                qTempl.append(" (RIR.SUPPLIER = RIM.supplier)  ")
                        .append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE = :DFLT))  ")
                        .append(" AND (RIR.PART_NUMBER = RIM.PART_NUMBER)  ")
                        .append(" AND (rir.MANUFACTURER = RIM.MANUFACTURER)  ")
                        .append(" AND (RIM.PART_FAMILY =:DFLT) ");
                addRiSampLevelJoin = true;
                break;
            case krMANOnly:
                qTempl.append(" (RIR.MANUFACTURER = RIM.MANUFACTURER) ")
                        .append(" AND (RIM.PART_NUMBER = :DFLT) ")
                        .append(" AND (RIM.SUPPLIER = :DFLT) ")
                        .append(" AND (RIM.SITE_CODE = :DFLT) AND (RIM.PART_FAMILY = :DFLT)")
                        .append(" AND (RIM.PART_FAMILY =:DFLT)");
                addRiSampLevelJoin = true;
                break;
            case krPFAMtoSN:
                qTempl.append(" (RIR.SUPPLIER = RIM.SUPPLIER)  ")
                        .append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE = :DFLT))  ")
                        .append(" AND (RIR.PART_FAMILY = RIM.PART_FAMILY)  ")
                        .append(" AND (RIM.MANUFACTURER = :DFLT) AND (RIM.PART_NUMBER = :DFLT) ");
                addRiSampLevelJoin = true;
                break;
            default:
                break;
        }
        if(addRiSampLevelJoin) {
            qTempl.append(" INNER JOIN RI_SAMP_LEVEL RIS ON RIM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                    .append(" AND (RIM.BUSINESS_UNIT = RIS.BUSINESS_UNIT) ")
                    .addParameter("DFLT", setupParameters.riDfltKeyRelVal);
        }

        if("T".equals(setupParameters.riIgnorePartRev)) {
            qTempl.append(" AND (RIM.PART_REVISION = :DFLT_PR) ")
                    .addParameter("DFLT_PR", setupParameters.riSubstPartRev);
        }

        qTempl.append(" AND (RIR.DATE_COMPLETED > :RunRange) ")
                .addParameter("RunRange", DateUtils.addDay(now, -((int) Long.max(setupParameters.riRiGoodDays, setupParameters.riNcBadDays))))
                .append(" WHERE (RIM.r_status = 'A') ")
                .append(" AND (RIS.r_status = 'A') ")
                .append(" AND (RIS.USE_AS_SAMP = 'T') ")
                .append(" AND (RIR.INSP_ORIGIN = 'R') ")
                .append(" AND ((RIS.PLAN_CODE  = 'AUTO'))")
                .append(" AND (RIM.BUSINESS_UNIT = :BU) ")
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.inMBU) {
            qTempl.append(this.addBusinessUnit(
                    "AND", setupParameters.businessUnit,
                    "rir.",
                    false,
                    true,
                    null,
                    setupParameters.mbu
            ));
        } else {
            qTempl.append(" AND (rir.BUSINESS_UNIT = rim.BUSINESS_UNIT) ");
        }

        addAgentLogDetails(agentInfo, setupParameters.logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Start: RI_RECORD MODIFY at" + now.toString(),
                setupParameters.logs,
                setupParameters.saveLog);

        qTempl.fetchTypedResultList(RIMovementResultDTO::new);
        List<RIMovementResultDTO> riMovementResultDTOList = qTempl.getTypedResultList();

        Date goodDaysChangeWithCurrent = DateUtils.addDay(now, -(setupParameters.riRiGoodDays.intValue()));
        Date badDaysChangeWithCurrent = DateUtils.addDay(now, -(setupParameters.riNcBadDays.intValue()));

        // Collect unique (riMasterPk, planCode, businessUnit) combinations for IpSampLevel cache
        Set<String> riSampLevelCacheKeys = riMovementResultDTOList.stream()
                .map(record -> record.riMasterPk + "|" + record.planCode + "|" + setupParameters.businessUnit)
                .collect(Collectors.toSet());

        Map<String, RiSampLevel> riSampLevelCache = this.buildRiSampLevelCache(riSampLevelCacheKeys);
        List<RiSampLevel> modifiedRiSampLevels = new ArrayList<>();
        Map<String, List<Long>> allUpdates = new HashMap<>();

        for(RIMovementResultDTO dto: riMovementResultDTOList) {
            Map<String, List<Long>> dtoUpdates = this.processSingleRiMovement(
                    dto,
                    goodDaysChangeWithCurrent,
                    badDaysChangeWithCurrent,
                    riSampLevelCache,
                    modifiedRiSampLevels,
                    setupParameters,
                    agentInfo);
            dtoUpdates.forEach((businessUnit, snList) -> 
                    allUpdates.computeIfAbsent(businessUnit, k -> new ArrayList<>()).addAll(snList));
        }
        
        // Batch update with chunking
        allUpdates.forEach((businessUnit, snList) -> {
            for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
                List<Long> chunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));
                
                UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                qVariant.append(" UPDATE RI_RECORD SET USED_IN_AUTO_SAMP = 'T' ")
                        .append(" WHERE RISN IN :snList AND BUSINESS_UNIT = :BU ")
                        .addParameter("snList", chunk)
                        .addParameter("BU", businessUnit);
                qVariant.executeStatement();
            }
        });

        // Persist all modified RiSampLevel records, and Corresponding Hist
        modifiedRiSampLevels.forEach(riSampLevel -> {
            this.saveOrUpdate(riSampLevel);
            RiSampLevelHist hist = new RiSampLevelHist();
            BeanUtils.copyProperties(riSampLevel, hist);
            this.saveOrUpdate(hist);
        });
    }

    /**
     * Processes sampling level adjustments for a single RI (Receiving Inspection) movement record.
     * Handles level transitions, update logic, and maintains audit trails for individual inspection results.
     */
    private Map<String, List<Long>> processSingleRiMovement(RIMovementResultDTO dto,
                                                            Date goodDaysChangeWithCurrent,
                                                            Date badDaysChangeWithCurrent,
                                                            Map<String, RiSampLevel> riSampLevelCache,
                                                            List<RiSampLevel> modifiedRiSampLevels,
                                                            SetupParameters setupParameters,
                                                            AgentInfoDTO agentInfo) {
        Map<String, List<Long>> updatesPerBusinessUnit = new HashMap<>();
        String partNumber = dto.partNumber == null ? setupParameters.riDfltKeyRelVal : dto.partNumber;
        String partRevision = ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : "");
        String supplier = dto.supplier == null ? setupParameters.riDfltKeyRelVal : dto.supplier;
        String siteCode = dto.siteCode == null ? setupParameters.riDfltKeyRelVal : dto.siteCode;
        String manufacturer = dto.manufacturer == null ? setupParameters.riDfltKeyRelVal : dto.manufacturer;
        String partFamily = dto.partFamily == null ? setupParameters.riDfltKeyRelVal : dto.partFamily;
        String LastType;
        int cnt;
        Date GoodDate;
        Date BadDate;
        Date ChangeEvent;

        try {
            if ("T".equals(dto.changeDirection)) {
                GoodDate = DateUtils.getGreaterDate(
                        DateUtils.addDay(dto.changeDate, -(setupParameters.riDayOverrideTight.intValue())),
                        goodDaysChangeWithCurrent);
            } else {
                GoodDate = DateUtils.getGreaterDate(dto.changeDate, goodDaysChangeWithCurrent);
            }
            BadDate = DateUtils.getGreaterDate(dto.changeDate, badDaysChangeWithCurrent);

            List<BuildRIQueryDTO> cdsTempList = this.getRiListForMovement(partNumber, supplier, siteCode, manufacturer, partFamily, GoodDate, BadDate, setupParameters);
            List<BuildRIQueryDTO> cdsCloneList = this.trimDoubleDippingForRIQuery(cdsTempList);

            LastType = "";
            ChangeEvent = null;
            cnt = 0;
            for (BuildRIQueryDTO cdsTemp : cdsTempList) {
                if (LastType.equals(cdsTemp.ID)) {
                    cnt++;
                } else {
                    cnt = 1;
                    LastType = cdsTemp.ID;
                }
                if ("G".equals(cdsTemp.ID)) {
                    if (setupParameters.riRiGoodRcpts.intValue() > 0 && setupParameters.riRiGoodRcpts.intValue() == cnt) {
                        ChangeEvent = dateUtils.getCurrentUTCDate();
                        this.updateCachedRiSampLevel(
                                TDirection.diRelax,
                                null,
                                partNumber,
                                partRevision,
                                supplier,
                                siteCode,
                                manufacturer,
                                partFamily,
                                null,
                                ChangeEvent,
                                dto.riMasterPk,
                                dto.planCode,
                                setupParameters.businessUnit,
                                setupParameters.autoLevelList,
                                riSampLevelCache,
                                modifiedRiSampLevels,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo
                        );
                        break;
                    }
                } else {
                    if (setupParameters.riNcBadQty.intValue() > 0 && setupParameters.riNcBadQty.intValue() == cnt) {
                        ChangeEvent = dateUtils.getCurrentUTCDate();
                        this.updateCachedRiSampLevel(
                                TDirection.diTighten,
                                null,
                                partNumber,
                                partRevision,
                                supplier,
                                siteCode,
                                manufacturer,
                                partFamily,
                                null,
                                ChangeEvent,
                                dto.riMasterPk,
                                dto.planCode,
                                setupParameters.businessUnit,
                                setupParameters.autoLevelList,
                                riSampLevelCache,
                                modifiedRiSampLevels,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo
                        );
                        break;
                    }
                }
            }
            if (ChangeEvent != null) {
                for (BuildRIQueryDTO cdsTemp : cdsCloneList) {
                    if ("RI".equals(cdsTemp.ModLinkFrom) && (cdsTemp.SN != null) && cdsTemp.DC != null
                            && cdsTemp.DC.compareTo(ChangeEvent) <= 0 && "AUTO".equals(dto.planCode)) {
                        updatesPerBusinessUnit.computeIfAbsent(cdsTemp.businessUnit, k -> new ArrayList<>())
                                .add(cdsTemp.SN);
                    }
                }
            }

        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error: While RIMovement --AutoSamplingDAO.processSingleRiMovement Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
        }

        return updatesPerBusinessUnit;
    }

    private List<BuildProcessIPQueryDTO> getNonconformForZ14Or1916(String aSampleType, SetupParameters setupParameters) {
        // in the s/w requirement there was a variable stmpUsedInSamp which was used, but no value assigned to it in earlier
        // assigning some possible string to the variable
        String stmpUsedInSamp;
        if("Z14".equals(aSampleType)) {
            stmpUsedInSamp = "AND ipr.USED_IN_Z14_SAMP = 'F' ";
        } else if("1916".equals(aSampleType)) {
            stmpUsedInSamp = "AND ipr.USED_IN_1916_SAMP = 'F' ";
        } else {
            stmpUsedInSamp = "AND 1=1 ";
        }

        SelectQuery<BuildProcessIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT nc.MOD_LINK_SN AS SN, nc.NC_PN AS PART_NUMBER, nc.OPERATION_CODE, nc.NC_DATE_CREAT AS DATE_COMPLETED, ")
                .append("'N' as ID, IPS.CURR_LEVEL, nc.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM NONCONFORM nc ")
                .append("INNER JOIN IP_MASTER IPM ON nc.NC_PN = IPM.PART_NUMBER ")
                .append("AND nc.OPERATION_CODE = IPM.OPERATION_CODE AND nc.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("INNER JOIN IP_RECORD ipr ON nc.MOD_LINK_SN = ipr.IPSN ")
                .append("AND ipr.BUSINESS_UNIT = nc.BUSINESS_UNIT AND ipr.REINSPECT = 'F' ")
                .append(stmpUsedInSamp)
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND nc.NC_DATE_CREAT >= IPS.CHANGE_EVENT ")
                .append("WHERE nc.NC_STATUS <> 'VD' AND nc.MOD_LINK_FROM = 'IP' ")
                .append("AND IPS.R_STATUS = 'A' AND IPS.DISCONTINUE = 'F' ")
                .append("AND IPS.USE_AS_SAMP = 'T' AND IPS.BUSINESS_UNIT = :BU ")
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "nc.", false,
                    true, null, setupParameters.mbu));
        } else {
            query.append(" AND (ips.BUSINESS_UNIT = nc.BUSINESS_UNIT) ");
        }

        if("Z14".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = 'Z14' ");
        } else if("1916".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = '1916' ");
        }

        query.fetchTypedResultList(BuildProcessIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildProcessIPQueryDTO> getGoodIpForZ14Or1916(String aSampleType, SetupParameters setupParameters) {
        SelectQuery<BuildProcessIPQueryDTO> query = new SelectQuery<>();
        query.append("SELECT ip.IPSN as SN, ip.PART_NUMBER, ip.OPERATION_CODE, ip.DATE_COMPLETED, 'G' as ID, ")
                .append("ips.CURR_LEVEL, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM IP_RECORD ip ")
                .append("INNER JOIN IP_MASTER IPM ON ip.PART_NUMBER = IPM.PART_NUMBER ")
                .append("AND ip.OPERATION_CODE = IPM.OPERATION_CODE AND ip.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND ip.DATE_COMPLETED >= IPS.CHANGE_EVENT ")
                .append("WHERE (ip.QTY_SCRAP = 0 OR ip.QTY_SCRAP IS NULL) ")
                .append("AND ip.REINSPECT = 'F' AND IPS.R_STATUS = 'A' ")
                .append("AND IPS.USE_AS_SAMP = 'T' AND IPS.DISCONTINUE = 'F'")
                .append(" AND (IPS.BUSINESS_UNIT = :BU) ")
                .addParameter("BU", setupParameters.businessUnit);

        if("Z14".equals(aSampleType)) {
            query.append("AND ip.USED_IN_Z14_SAMP = 'F' ");
        } else if("1916".equals(aSampleType)) {
            query.append("AND ip.USED_IN_1916_SAMP = 'F' ");
        }

        if("Z14".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = 'Z14' ");
        } else if("1916".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = '1916' ");
        }

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "ip.",
                    false, true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }

        query.fetchTypedResultList(BuildProcessIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildProcessIPQueryDTO> getScrapIpForZ14Or1916(String aSampleType, SetupParameters setupParameters) {
        SelectQuery<BuildProcessIPQueryDTO> query = new SelectQuery<>();

        query.append("SELECT ip.IPSN as SN, ip.part_number, ip.operation_code, ip.date_completed, 'B' as id, ")
                .append("ips.CURR_LEVEL, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ")
                .append("FROM IP_RECORD ip ")
                .append("INNER JOIN IP_MASTER IPM ON ip.PART_NUMBER = IPM.PART_NUMBER ")
                .append("AND ip.OPERATION_CODE = IPM.OPERATION_CODE AND ip.BUSINESS_UNIT = IPM.BUSINESS_UNIT ")
                .append("INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ")
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND ip.DATE_COMPLETED >= IPS.CHANGE_EVENT ")
                .append("WHERE ip.QTY_SCRAP > 0 AND ip.REINSPECT = 'F' ")
                .append("AND IPS.R_STATUS = 'A' AND IPS.USE_AS_SAMP = 'T' ")
                .append("AND IPS.DISCONTINUE = 'F' AND IPS.BUSINESS_UNIT = :BU ")
                .addParameter("BU", setupParameters.businessUnit);

        if("Z14".equals(aSampleType)) {
            query.append("AND ip.USED_IN_Z14_SAMP = 'F' ");
        } else if("1916".equals(aSampleType)) {
            query.append("AND ip.USED_IN_1916_SAMP = 'F' ");
        }

        if("Z14".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = 'Z14' ");
        } else if("1916".equals(aSampleType)) {
            query.append("AND IPS.PLAN_CODE = '1916' ");
        }

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "ip.",
                    false, true, null, setupParameters.mbu));
        } else {
            query.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }

        query.fetchTypedResultList(BuildProcessIPQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildProcessIPQueryDTO> fetchBuildProcessIPQueryDTOList(String aSampleType, SetupParameters setupParameters) {
        List<BuildProcessIPQueryDTO> resultList = new ArrayList<>();

        resultList.addAll(this.getNonconformForZ14Or1916(aSampleType, setupParameters));
        resultList.addAll(this.getGoodIpForZ14Or1916(aSampleType, setupParameters));
        resultList.addAll(this.getScrapIpForZ14Or1916(aSampleType, setupParameters));

        return resultList;
    }

    /**
     * Filters out records that share the same SN as any "N" type record to prevent double-dipping.
     * Returns a new list excluding all records with SNs that match "N" type records.
     */
    private List<BuildProcessRIQueryDTO> trimDoubleDippingForRIProcessQuery(List<BuildProcessRIQueryDTO> list) {
        Set<Long> excludedSns = list.stream()
                .filter(record -> "N".equals(record.ID) && record.SN != null && record.SN != 0L)
                .map(record -> record.SN)
                .collect(Collectors.toSet());

        return list.stream()
                .filter(record -> !"N".equals(record.ID) || !excludedSns.contains(record.SN))
                .collect(Collectors.toList());
    }

    /**
     * Filters out records that share the same SN as any "N" type record to prevent double-dipping.
     * Returns a new list excluding all records with SNs that match "N" type records.
     */
    private List<BuildRIQueryDTO> trimDoubleDippingForRIQuery(List<BuildRIQueryDTO> list) {
        Set<Long> excludedSns = list.stream()
                .filter(record -> "N".equals(record.ID) && record.SN != null && record.SN != 0L)
                .map(record -> record.SN)
                .collect(Collectors.toSet());

        return list.stream()
                .filter(record -> !"N".equals(record.ID) || !excludedSns.contains(record.SN))
                .collect(Collectors.toList());
    }

    /**
     * Removes duplicate records with ID="N" that have the same SN, keeping only the first occurrence.
     * This prevents "double-dipping" in sampling calculations by ensuring each SN is processed once.
     */
    private List<BuildProcessIPQueryDTO> trimDoubleDippingForIPQuery(List<BuildProcessIPQueryDTO> list) {
        if (list == null || list.isEmpty()) {
            return new ArrayList<>();
        }

        // Collect SNs that appear multiple times
        Set<Long> duplicateSNs = list.stream()
                .filter(record -> "N".equals(record.ID) && record.SN != null && record.SN != 0L)
                .collect(Collectors.groupingBy(record -> record.SN, Collectors.counting()))
                .entrySet().stream()
                .filter(entry -> entry.getValue() > 1)
                .map(Map.Entry::getKey)
                .collect(Collectors.toSet());

        // Filter out duplicates, keeping first occurrence of each SN
        Set<Long> processedSNs = new HashSet<>();
        return list.stream().filter(record -> {
            if ("N".equals(record.ID) && record.SN != null && record.SN != 0L) {
                if (duplicateSNs.contains(record.SN)) {
                    // This SN has duplicates - only keep first occurrence
                    return processedSNs.add(record.SN);
                }
                return true; // Keep unique N records
            }
            return true; // Keep all non-N records
        }).collect(Collectors.toList());
    }

    /**
     * Updates sampling level start dates (NC, IP, or SCR) using cached IpSampLevel records.
     * Eliminates individual database UPDATE by modifying in-memory cache for batch persistence.
     */
    private void updateCachedIpSampLevelStartDate(IP_UPDATE_SAMP_DATE src, Date date, Long ipMasterPk, String planCode,
                                                  String businessUnit, Map<String, IpSampLevel> cache, List<IpSampLevel> modified) {
        String cacheKey = ipMasterPk + "|" + planCode + "|" + businessUnit;
        IpSampLevel ipSampLevel = cache.get(cacheKey);

        if(ipSampLevel != null) {
            switch(src) {
                case sNC:
                    ipSampLevel.setNcStartDate(date);
                    break;
                case sGood:
                    ipSampLevel.setIpStartDate(date);
                    break;
                case sSCR:
                    ipSampLevel.setScrStartDate(date);
                    break;
                default:
                    break;
            }
            modified.add(ipSampLevel);
        }
    }

    /**
     * Updates IpSampLevel objects using cached data and batch persistence for optimal performance.
     * Supports both direct level assignment and hierarchical level navigation based on auto level lists.
     * Collects changes in memory for batch database operations rather than individual updates.
     */
    private void updateCachedIpSampLevel(TDirection changeDir,
                                         String currentLevel,
                                         Long ipMasterPk,
                                         Long ipsn,
                                         String partNumber,
                                         String operationCode,
                                         Date currentUtcDate,
                                         Date changeEvent,
                                         Date ipStartDate,
                                         Date scrStartDate,
                                         Date ncStartDate,
                                         String planCode,
                                         String businessUnit,
                                         List<String> autoLevelList,
                                         Map<String, IpSampLevel> cachedSampLevel,
                                         List<IpSampLevel> modifiedSampLevel,
                                         List<IpSampLevelHist> histSampLevel,
                                         Long logId,
                                         List<AgentLogDTO> logs,
                                         boolean saveLog,
                                         AgentInfoDTO agentInfo,
                                         boolean stop) {
        String logMessage = String.format("Changing Current Level for PN: %s, Operation Code: %s. Last IPSN: %s", partNumber, operationCode, ipsn);
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, logMessage, logs, saveLog);

        StringBuilder recDetailStr = new StringBuilder(500)
                .append("Business Unit: ").append(businessUnit)
                .append(" Record Key: Part Number = ").append(partNumber)
                .append(" Operation Code = ").append(operationCode)
                .append(" PlanCode = ").append(planCode);
        if(currentLevel != null) {
            recDetailStr.append(" CURR LEVEL = ").append(currentLevel);
        }

        try {
            String cacheKey = ipMasterPk + "|" + planCode + "|" + businessUnit;
            IpSampLevel ipSampLevel = cachedSampLevel.get(cacheKey);

            if(ipSampLevel == null) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Fail, updateCachedIpSampLevel(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr,
                        logs, saveLog);
                return;
            }

            if(ipSampLevel.getCurrLevel() == null || ipSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error: "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL Is Null for " + recDetailStr,
                        logs, saveLog);
                return;
            }

            if(isNull(currentUtcDate)) {
                currentUtcDate = dateUtils.getCurrentUTCDate();
            }

            ipSampLevel.setChangeId("system");
            ipSampLevel.setChangeDate(currentUtcDate);
            ipSampLevel.setPrevLevel(ipSampLevel.getCurrLevel());
            ipSampLevel.setCurrLvlRev(ipSampLevel.getCurrLvlRev() + 1);
            ipSampLevel.setChangeDirection(changeDir.getValue());

            if (stop) {
                ipSampLevel.setDiscontinue("T");
            } else {
                ipSampLevel.setDiscontinue("F");
            }

            if(changeEvent != null) {
                ipSampLevel.setChangeEvent(changeEvent);
            }
            if(ipStartDate != null) {
                ipSampLevel.setIpStartDate(ipStartDate);
            }
            if(scrStartDate != null) {
                ipSampLevel.setScrStartDate(scrStartDate);
            }
            if(ncStartDate != null) {
                ipSampLevel.setNcStartDate(ncStartDate);
            }
            if(currentLevel != null) {
                ipSampLevel.setCurrLevel(currentLevel);
            }

            if(changeDir == TDirection.diRelax) {
                ipSampLevel.setChangeSource(TChangeSource.IP_CHANGE_SRC.getValue());
                ipSampLevel.setChangeReason(TChangeReason.IP_GOOD_CHANGE.getValue());
            } else {
                ipSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                ipSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
            }

            if(autoLevelList != null && !autoLevelList.isEmpty()) {
                int index = autoLevelList.indexOf(ipSampLevel.getCurrLevel());
                if(index == -1) {
                    addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Error: CURRENT LEVEL Information not found in Table G_AUTO_LEVEL -- " + recDetailStr,
                            logs, saveLog);
                    return;
                }

                if(changeDir == TDirection.diRelax) {
                    if(index > 0) {
                        ipSampLevel.setCurrLevel(autoLevelList.get(index - 1));
                    }
                } else {
                    if(index < (autoLevelList.size() - 1)) {
                        ipSampLevel.setCurrLevel(autoLevelList.get(index + 1));
                    }
                }
            }

            modifiedSampLevel.add(ipSampLevel);
            IpSampLevelHist hist = new IpSampLevelHist();
            BeanUtils.copyProperties(ipSampLevel, hist);
            hist.setIpsn(ipsn);
            histSampLevel.add(hist);

        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateCachedIpSampLevel Exception: " + ex.getMessage() + " -- " + recDetailStr,
                    logs, saveLog);
        }
    }

    /**
     * Builds in-memory cache of critical quantities from RI_RESULT/IP_RESULT table to eliminate repeated database queries.
     * Processes SNs in chunks to avoid large IN clauses and optimize performance during calcCritQty operations.
     */
    private Map<String, Map<Long, BigDecimal>> buildCritQtyCache(Set<Long> uniqueSns, Set<String> uniqueBusinessUnits, String moduleType) {
        Map<String, Map<Long, BigDecimal>> cache = new HashMap<>();

        if(uniqueSns.isEmpty()) {
            return cache;
        }

        String tableName = moduleType + "_RESULT";  // "RI_RESULT", "IP_RESULT"
        String columnName = moduleType + "SN";      // "RISN", "IPSN"
        List<String> businessUnitList = new ArrayList<>(uniqueBusinessUnits); // to avoid any issue with using Set

        // Convert to list for chunking
        List<Long> snList = new ArrayList<>(uniqueSns);

        // Process SNs in chunks to avoid large IN clauses
        for(int i = 0; i < snList.size(); i += CHUNK_SIZE) {
            List<Long> snChunk = snList.subList(i, Math.min(i + CHUNK_SIZE, snList.size()));

            // Execute query for this chunk
            SelectQuery<Object[]> query = new SelectQuery<>();
            query.append("SELECT ").append(columnName).append(", PLAN_CODE, BUSINESS_UNIT, MIN(PASS_QTY + FAIL_QTY) AS CRIT_QTY ")
                    .append("FROM ").append(tableName)
                    .append(" WHERE ").append(columnName).append(" IN (:snChunk) ")
                    .append("AND BUSINESS_UNIT IN (:businessUnits) ")
                    .append("GROUP BY ").append(columnName).append(", PLAN_CODE, BUSINESS_UNIT")
                    .addParameter("snChunk", snChunk)
                    .addParameter("businessUnits", businessUnitList);
            query.fetchRawResultList();

            // Populate cache with results from this chunk
            for(Object[] row : query.getRawResultList()) {
                Long sn = ((BigDecimal) row[0]).longValue();
                String planCode = (String) row[1];
                String businessUnit = (String) row[2];
                BigDecimal critQty = (BigDecimal) row[3];

                String cacheKey = moduleType + "|" + planCode + "|" + businessUnit;
                cache.computeIfAbsent(cacheKey, k -> new HashMap<>())
                        .put(sn, critQty);
            }
        }

        return cache;
    }

    /**
     * Fast in-memory calculation using pre-built cache to eliminate database queries.
     * Returns sum of critical quantities for the given SNs from the cache instead of querying database.
     */
    private BigDecimal calcCritQtyFromCache(Map<String, Map<Long, BigDecimal>> cache, List<Long> goodSns,
                                            String moduleType, String planCode, String businessUnit) {
        if(goodSns == null || goodSns.isEmpty() || cache == null) {
            return BigDecimal.ZERO;
        }
        
        String cacheKey = moduleType + "|" + planCode + "|" + businessUnit; // key is same as in buildCritQtyCache()
        Map<Long, BigDecimal> snToQtyMap = cache.get(cacheKey);
        
        if(snToQtyMap == null) {
            return BigDecimal.ZERO; // No data for this combination
        }
        
        // Sum critical quantities: filter null SNs, lookup each SN in cache, sum all values
        return goodSns.stream()
                .filter(Objects::nonNull)
                .map(sn -> snToQtyMap.getOrDefault(sn, BigDecimal.ZERO))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    /**
     * Builds in-memory cache of IpSampLevel records to eliminate repeated database queries.
     * Processes cache keys in chunks to avoid large IN clauses and optimize performance.
     */
    private Map<String, IpSampLevel> buildIpSampLevelCache(Set<String> cacheKeys) {
        Map<String, IpSampLevel> cache = new HashMap<>();
        
        if(cacheKeys == null || cacheKeys.isEmpty()) {
            return cache;
        }
        
        List<String> keyList = new ArrayList<>(cacheKeys);
        
        // Process keys in chunks to avoid large IN clauses
        for(int i = 0; i < keyList.size(); i += CHUNK_SIZE) {
            List<String> keyChunk = keyList.subList(i, Math.min(i + CHUNK_SIZE, keyList.size()));
            
            // Parse keys to get individual components for query
            Set<Long> ipMasterPks = new HashSet<>();
            Set<String> planCodes = new HashSet<>();
            Set<String> businessUnits = new HashSet<>();
            
            for(String key : keyChunk) {
                String[] parts = key.split("\\|");
                if(parts.length == 3) {
                    ipMasterPks.add(Long.parseLong(parts[0]));
                    planCodes.add(parts[1]);
                    businessUnits.add(parts[2]);
                }
            }
            
            SelectQuery<?> query = new SelectQuery<>();
            query.append("SELECT IP_MASTER_PK, PLAN_CODE, BUSINESS_UNIT, CURR_LEVEL, PREV_LEVEL, ")
                    .append("CHANGE_DIRECTION, CHANGE_ID, CHANGE_DATE, CHANGE_SOURCE, CHANGE_REASON, ")
                    .append("CURR_LVL_REV, USE_AS_SAMP, R_STATUS, NC_START_DATE, IP_START_DATE, ")
                    .append("SCR_START_DATE, DISCONTINUE, CHANGE_EVENT ")
                    .append("FROM IP_SAMP_LEVEL WHERE ")
                    .append("IP_MASTER_PK IN :ipMasterPks ")
                    .append("AND PLAN_CODE IN :planCodes ")  
                    .append("AND BUSINESS_UNIT IN :businessUnits")
                    .addParameter("ipMasterPks", new ArrayList<>(ipMasterPks))
                    .addParameter("planCodes", new ArrayList<>(planCodes))
                    .addParameter("businessUnits", new ArrayList<>(businessUnits));
            query.fetchRawResultList();
            
            // Process raw results and create IpSampLevel objects manually
            for(Object[] row : query.getRawResultList()) {
                if(row != null && row.length >= 18) {
                    IpSampLevel ipSampLevel = getIpSampLevel(row);

                    // Create composite key and add to cache
                    String cacheKey = ipSampLevel.getIpMasterPk() + "|" +
                                    ipSampLevel.getPlanCode() + "|" +
                                    ipSampLevel.getBusinessUnit();
                    cache.put(cacheKey, ipSampLevel);
                }
            }
        }
        
        return cache;
    }

    private static IpSampLevel getIpSampLevel(Object[] row) {
        IpSampLevel ipSampLevel = new IpSampLevel();

        // Map raw data to IpSampLevel properties with null-safe conversions using incremental indexing
        int idx = 0;
        ipSampLevel.setIpMasterPk(row[idx] != null ? ((BigDecimal) row[idx]).longValue() : 0L);
        idx++;
        ipSampLevel.setPlanCode(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setBusinessUnit(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setCurrLevel(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setPrevLevel(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setChangeDirection(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setChangeId(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setChangeDate(row[idx] != null ? (Date) row[idx] : null);
        idx++;
        ipSampLevel.setChangeSource(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setChangeReason(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setCurrLvlRev(row[idx] != null ? ((BigDecimal) row[idx]).longValue() : 0L);
        idx++;
        ipSampLevel.setUseAsSamp(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setrStatus(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setNcStartDate(row[idx] != null ? (Date) row[idx] : null);
        idx++;
        ipSampLevel.setIpStartDate(row[idx] != null ? (Date) row[idx] : null);
        idx++;
        ipSampLevel.setScrStartDate(row[idx] != null ? (Date) row[idx] : null);
        idx++;
        ipSampLevel.setDiscontinue(row[idx] != null ? (String) row[idx] : null);
        idx++;
        ipSampLevel.setChangeEvent(row[idx] != null ? (Date) row[idx] : null);
        return ipSampLevel;
    }

    private List<BuildProcessRIQueryDTO> getNonconformanceForRiZ14And1916Sampling(String sampleType, SetupParameters setupParameters, String commonSubSql) {
        String planCodeFilter = "";
        if("Z14".equals(sampleType)) {
            planCodeFilter = "AND RIS.PLAN_CODE = 'Z14' ";
        } else if("1916".equals(sampleType)) {
            planCodeFilter = "AND RIS.PLAN_CODE = '1916' ";
        }

        String businessUnitFilter;
        if(setupParameters.inMBU) {
            businessUnitFilter = this.addBusinessUnit("AND", setupParameters.businessUnit, "NC.", false, true, null, setupParameters.mbu);
        } else {
            businessUnitFilter = " AND (NC.BUSINESS_UNIT = RM.BUSINESS_UNIT) ";
        }

        String riSampleTypeFilter = "";
        if("Z14".equals(sampleType)) {
            riSampleTypeFilter = "AND RI.USED_IN_Z14_SAMP  = 'F' ";
        } else if("1916".equals(sampleType)) {
            riSampleTypeFilter = "AND RI.USED_IN_1916_SAMP  = 'F' ";
        }

        String riRecordModLinkSnFilter;
        if(setupParameters.riAllowAllNcSamp) {
            riRecordModLinkSnFilter = "AND (RI.RISN IS NOT NULL OR NC.MOD_LINK_SN = 0 OR NC.MOD_LINK_SN IS NULL OR NC.MOD_LINK_FROM <> 'RI') ";
        } else {
            riRecordModLinkSnFilter = "AND RI.RISN IS NOT NULL ";
        }

        SelectQuery<BuildProcessRIQueryDTO> ncQuery = new SelectQuery<>();
        ncQuery.append("SELECT NC.MOD_LINK_SN AS SN, NC.NC_PN AS PART_NUMBER, NC.NC_SUPPLIER AS SUPPLIER, NC.SITE_CODE, NC.MANUFACTURER, NC.PART_FAMILY, ")
                .append("NC.").append(this.getNcDateField(setupParameters.srNcStatusRate)).append(" AS SOURCE_DATE, ")
                .append("'N' AS ID, NC.BUSINESS_UNIT, RIS.DISCONTINUE, RIS.USE_AS_SAMP, RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE , RM.RI_MASTER_PK ")
                .append("FROM NONCONFORM NC ")
                .append("INNER JOIN RI_MASTER RM ON ").append(this.wcNcKeyRelSql(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append("INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append("AND NC.").append(this.getNcDateField(setupParameters.srNcStatusRate)).append(" > RIS.CHANGE_EVENT ")
                .append(planCodeFilter)
                .append(businessUnitFilter)
                .append("INNER JOIN NC_TYPE nt ON NC.NC_TYPE = nt.TYPE_CODE ")
                .append("AND NC.BUSINESS_UNIT = nt.BUSINESS_UNIT AND nt.APPLIES_TO_SAMPLING = 'T' ")
                .append("INNER JOIN NCLINE_D nld ON NC.NCSN = nld.NCSN AND NC.BUSINESS_UNIT = nld.BUSINESS_UNIT ")
                .append("INNER JOIN G_CAUSE_CODES gcc ON nld.CAUSE_CODE = gcc.CAUSE_CODE ")
                .append("AND (gcc.BUSINESS_UNIT = NC.BUSINESS_UNIT OR gcc.BUSINESS_UNIT = :MBU) AND gcc.APPLIES_TO_SAMPLING = 'T' ")
                .append("LEFT JOIN RI_RECORD RI ON NC.MOD_LINK_SN = RI.RISN ")
                .append("AND NC.BUSINESS_UNIT = RI.BUSINESS_UNIT AND RI.INSP_ORIGIN = 'R' ")
                .append("AND RI.REINSPECT = 'F' ")
                .append(riSampleTypeFilter)
                .append("WHERE (RIS.USE_AS_SAMP = 'T') AND (RIS.DISCONTINUE = 'F') ")
                .append("AND NC.").append(this.buildNcStatusClause(setupParameters.srNcStatusRate))
                .append(commonSubSql)
                .append(riRecordModLinkSnFilter)
                .addParameter("BU", setupParameters.businessUnit)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("DFLT_PR", setupParameters.riSubstPartRev);

        ncQuery.fetchTypedResultList(BuildProcessRIQueryDTO::new);
        return ncQuery.getTypedResultList();
    }

    private List<BuildProcessRIQueryDTO> getBadRiRecordsForZ14And1916Sampling(String sampleType, SetupParameters setupParameters, String commonSubSql) {
        String businessUnitFilter;
        if(setupParameters.inMBU) {
            businessUnitFilter = addBusinessUnit("AND", setupParameters.businessUnit, "RI.", false, true, null, setupParameters.mbu);
        } else {
            businessUnitFilter = "AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ";
        }

        String planCodeFilter = "";
        if("Z14".equals(sampleType)) {
            planCodeFilter = "AND (RIS.PLAN_CODE = 'Z14') ";
        } else if("1916".equals(sampleType)) {
            planCodeFilter = "AND (RIS.PLAN_CODE = '1916') ";
        }

        String sampleTypeFilter = "";
        if("Z14".equals(sampleType)) {
            sampleTypeFilter = "AND (RI.USED_IN_Z14_SAMP  = 'F') ";
        } else if("1916".equals(sampleType)) {
            sampleTypeFilter = "AND (RI.USED_IN_1916_SAMP  = 'F') ";
        }

        SelectQuery<BuildProcessRIQueryDTO> badRiQuery = new SelectQuery<>();
        badRiQuery.append("SELECT RI.RISN AS SN, RI.PART_NUMBER, RI.SUPPLIER, RI.SITE_CODE, RI.MANUFACTURER, RI.PART_FAMILY, RI.DATE_COMPLETED AS SOURCE_DATE, ")
                .append("'B' AS ID, RI.BUSINESS_UNIT, RIS.DISCONTINUE, RIS.USE_AS_SAMP,  RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE, RM.RI_MASTER_PK ")
                .append("FROM RI_RECORD RI ")
                .append("INNER JOIN RI_MASTER RM ON ").append(this.wcRiKeyRelSql(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append(businessUnitFilter)
                .append("INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append("AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT AND RI.DATE_COMPLETED > RIS.CHANGE_EVENT ");
        if(setupParameters.riAutoSampKeyRel.equals(RI_AUTO_SAMP_RELATION.krMANOnly)) {
            badRiQuery.append(" AND (RI.PART_NUMBER NOT LIKE :EXPN) ")
                    .addParameter("EXPN", "%"+setupParameters.riAutoSampExcludePn);
        }

        badRiQuery.append("WHERE RI.R_STATUS = 'A' AND RI.REINSPECT = 'F' ")
                .append("AND RI.QTY_REJECTED <> 0 AND RI.INSP_ORIGIN = 'R' ")
                .append("AND RIS.USE_AS_SAMP = 'T' AND RIS.DISCONTINUE = 'F' ")
                .append(planCodeFilter)
                .append(sampleTypeFilter)
                .append(commonSubSql)
                .addParameter("BU", setupParameters.businessUnit)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("DFLT_PR", setupParameters.riSubstPartRev);

        badRiQuery.fetchTypedResultList(BuildProcessRIQueryDTO::new);
        return badRiQuery.getTypedResultList();
    }

    private List<BuildProcessRIQueryDTO> getGoodRiRecordsForZ14And1916Sampling(String sampleType, SetupParameters setupParameters, String commonSubSql) {
        String riMasterBuFilter;
        if(setupParameters.inMBU) {
            riMasterBuFilter = this.addBusinessUnit("AND", setupParameters.businessUnit, "RI.", false, true, null, setupParameters.mbu);
        } else {
            riMasterBuFilter = " AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ";
        }

        String planCodeFilter = "";
        if("Z14".equals(sampleType)) {
            planCodeFilter = "AND (RIS.PLAN_CODE = 'Z14') ";
        } else if("1916".equals(sampleType)) {
            planCodeFilter = "AND (RIS.PLAN_CODE = '1916') ";
        }

        String sampleTypeFilter = "";
        if("Z14".equals(sampleType)) {
            sampleTypeFilter = " AND (RI.USED_IN_Z14_SAMP  = 'F') ";
        } else if("1916".equals(sampleType)) {
            sampleTypeFilter = " AND (RI.USED_IN_1916_SAMP  = 'F') ";
        }

        SelectQuery<BuildProcessRIQueryDTO> goodRiQuery = new SelectQuery<>();
        goodRiQuery.append("SELECT RI.RISN AS SN, RI.PART_NUMBER, RI.SUPPLIER, RI.SITE_CODE, RI.MANUFACTURER, RI.PART_FAMILY, ")
                .append("RI.DATE_COMPLETED AS SOURCE_DATE, 'G' AS ID, RI.BUSINESS_UNIT, RIS.DISCONTINUE, RIS.USE_AS_SAMP,")
                .append("RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE, RM.RI_MASTER_PK ")
                .append("FROM RI_RECORD RI ")
                .append("INNER JOIN RI_MASTER RM ON ").append(this.wcRiKeyRelSql(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append(riMasterBuFilter)
                .append("INNER JOIN RI_SAMP_LEVEL RIS  ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append("AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT AND RI.DATE_COMPLETED > RIS.CHANGE_EVENT ");
        if(setupParameters.riAutoSampKeyRel.equals(RI_AUTO_SAMP_RELATION.krMANOnly)) {
            goodRiQuery.append("AND (RI.PART_NUMBER NOT LIKE :EXPN) ")
                    .addParameter("EXPN", "%"+setupParameters.riAutoSampExcludePn);
        }
        goodRiQuery.append("WHERE RI.R_STATUS = 'A' AND RIS.USE_AS_SAMP = 'T' AND RIS.DISCONTINUE = 'F' ")
                .append("AND RI.QTY_REJECTED = 0 AND RI.INSP_ORIGIN = 'R' AND RI.REINSPECT = 'F' ")
                .append(planCodeFilter)
                .append(sampleTypeFilter)
                .append(commonSubSql)
                .addParameter("BU", setupParameters.businessUnit)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("DFLT_PR", setupParameters.riSubstPartRev);

        goodRiQuery.fetchTypedResultList(BuildProcessRIQueryDTO::new);
        return goodRiQuery.getTypedResultList();
    }

    private List<BuildProcessRIQueryDTO> getRiQueryResultForZ14And1916(String sampleType, SetupParameters setupParameters) {
        StringBuilder commonSubSql = new StringBuilder();
        if("T".equals(setupParameters.riIgnorePartRev)) {
            commonSubSql.append(" AND (RM.PART_REVISION = :DFLT_PR) ");
        }
        commonSubSql.append(" AND (RM.R_STATUS = 'A') AND (RM.BUSINESS_UNIT = :BU) ");

        List<BuildProcessRIQueryDTO> resultList = new ArrayList<>();
        resultList.addAll(this.getNonconformanceForRiZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));
        resultList.addAll(this.getBadRiRecordsForZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));
        resultList.addAll(this.getGoodRiRecordsForZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));

        resultList.forEach((element) -> {
            if(element.partNumber == null || element.partNumber.equalsIgnoreCase("null") || element.partNumber.isEmpty()) {
                element.partNumber = setupParameters.riDfltKeyRelVal;
            }
            if(element.manufacturer == null || element.manufacturer.equalsIgnoreCase("null") || element.manufacturer.isEmpty()) {
                element.manufacturer = setupParameters.riDfltKeyRelVal;
            }
            if(element.supplier == null || element.supplier.equalsIgnoreCase("null") || element.supplier.isEmpty()) {
                element.supplier = setupParameters.riDfltKeyRelVal;
            }
            if(element.siteCode == null || element.siteCode.equalsIgnoreCase("null") || element.siteCode.isEmpty()) {
                element.siteCode = setupParameters.riDfltKeyRelVal;
            }
            if(element.partFamily == null || element.partFamily.equalsIgnoreCase("null") || element.partFamily.isEmpty()) {
                element.partFamily = setupParameters.riDfltKeyRelVal;
            }
        });

        return resultList;
    }

    /**
     * Updates RiSampLevel records using in-memory cache to eliminate N+1 database queries.
     * Collects changes in memory for batch database operations rather than individual updates.
     */
    private void updateCachedRiSampLevel(TDirection changeDir,
                                         String currentLevel,
                                         String partNumber,
                                         String partRev,
                                         String supplier,
                                         String siteCode,
                                         String manufacturer,
                                         String partFamily,
                                         Date changeEvent,
                                         Date changeDate,
                                         Long riMasterPk,
                                         String planCode,
                                         String businessUnit,
                                         List<String> autoLevelList,
                                         Map<String, RiSampLevel> cachedRiSampLevel,
                                         List<RiSampLevel> modifiedRiSampLevel,
                                         boolean stop,
                                         Long logId,
                                         List<AgentLogDTO> logs,
                                         boolean saveLog,
                                         AgentInfoDTO agentInfo) {
        
        StringBuilder message = new StringBuilder();
        if(currentLevel != null) {
            message.append("Changing");
        } else {
            if (changeDir == TDirection.diRelax) {
                message.append("Reducing");
            } else {
                message.append("Tightening");
            }
        }
        message.append(" Current Level for PN: ").append(partNumber)
                .append(", Supplier:").append(supplier)
                .append(", Site Code:").append(siteCode)
                .append(", Manufacturer:").append(manufacturer)
                .append(", Part Family:").append(partFamily);
        if(isNull(currentLevel)) {
            message.append(" to ").append(currentLevel);
        }
        if(stop) {
            message.append(" Discontinued");
        }
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message.toString(), logs, saveLog);

        StringBuilder recDetailStr = new StringBuilder(500);
        recDetailStr.append("Changing Current Level for Part Number = ").append(partNumber);
        if(!StringHelper.isNullorEmpty(partRev)) {
            recDetailStr.append(" Part Revision = ").append(partRev);
        }
        recDetailStr.append(" Supplier = ").append(supplier)
                .append(" Site Code = ").append(siteCode)
                .append(" Manufacturer = ").append(manufacturer)
                .append(" Part Family = ").append(partFamily)
                .append(" BusinessUnit = ").append(businessUnit);
        if(isNull(currentLevel)) {
            recDetailStr.append(" to ").append(currentLevel);
        }

        try {
            String cacheKey = riMasterPk + "|" + planCode + "|" + businessUnit;
            RiSampLevel riSampLevel = cachedRiSampLevel.get(cacheKey);

            if(riSampLevel == null) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Fail, updateCachedRiSampLevel(): Selecting Current Level RI_SAMP_LEVEL " + recDetailStr,
                        logs, saveLog);
                return;
            }

            if(riSampLevel.getCurrLevel() == null || riSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error: "+ planCode +" CURRENT LEVEL in RI_SAMP_LEVEL Is Null for " + recDetailStr,
                        logs, saveLog);
                return;
            }

            // For updateRI logic - check rStatus when using autoLevelList
            if(autoLevelList != null && !"A".equals(riSampLevel.getrStatus())) {
                return;
            }

            riSampLevel.setChangeId("system");
            riSampLevel.setPrevLevel(riSampLevel.getCurrLevel());
            riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev() + 1);
            riSampLevel.setChangeDirection(changeDir.getValue());
            riSampLevel.setChangeDate(changeDate);

            if(stop) {
                riSampLevel.setDiscontinue("T");
            } else {
                riSampLevel.setDiscontinue("F");
            }
            if(changeEvent != null) {
                riSampLevel.setChangeEvent(changeEvent);
            }
            if(currentLevel != null) {
                riSampLevel.setCurrLevel(currentLevel);
            } else if(autoLevelList != null && !autoLevelList.isEmpty()) {
                int index = autoLevelList.indexOf(riSampLevel.getCurrLevel());
                if(index == -1) {
                    addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Error: CURRENT LEVEL Information not found in Table G_AUTO_LEVEL -- " + recDetailStr,
                            logs, saveLog);
                    return;
                }

                if(changeDir == TDirection.diRelax) {
                    if(index > 0) {
                        riSampLevel.setCurrLevel(autoLevelList.get(index - 1));
                    }
                } else {
                    if(index < (autoLevelList.size() - 1)) {
                        riSampLevel.setCurrLevel(autoLevelList.get(index + 1));
                    }
                }
            }

            if(changeDir == TDirection.diRelax) {
                riSampLevel.setChangeSource(TChangeSource.RI_CHANGE_SRC.getValue());
                riSampLevel.setChangeReason(TChangeReason.RI_GOOD_CHANGE.getValue());
            } else {
                riSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                riSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
            }

            modifiedRiSampLevel.add(riSampLevel);

        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateCachedRiSampLevel Exception: " + ex.getMessage() + " -- " + recDetailStr,
                    logs, saveLog);
        }
    }

    private List<BuildRIQueryDTO> getRiListForMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                       Date GDate, Date BDate, SetupParameters setupParameters) {
        List<BuildRIQueryDTO> resultList = new ArrayList<>();

        resultList.addAll(this.getNcListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));
        resultList.addAll(this.getGoodRiListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));
        resultList.addAll(this.getBadRiListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));

        return resultList;
    }

    private List<BuildRIQueryDTO> getNcListForRiMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                         Date GDate, Date BDate, SetupParameters setupParameters) {
        String businessUnitFilter;
        if(setupParameters.inMBU) {
            businessUnitFilter = this.addBusinessUnit("AND", setupParameters.businessUnit, "NC.", false, true, null, setupParameters.mbu);
        } else {
            businessUnitFilter = " AND (NC.BUSINESS_UNIT = :BU) ";
        }

        String riRecordJoinCondition;
        if(setupParameters.riAllowAllNcSamp) {
            riRecordJoinCondition = "AND (RIR.RISN IS NOT NULL OR NC.MOD_LINK_SN = 0 OR NC.MOD_LINK_SN IS NULL OR NC.MOD_LINK_FROM <> 'RI') ";
        } else {
            riRecordJoinCondition = "AND RIR.RISN IS NOT NULL ";
        }

        SelectQuery<BuildRIQueryDTO> query = new SelectQuery<>();
        query.append("SELECT NC.").append(this.getNcDateField(setupParameters.srNcStatusRate)).append("as DC, ")
                .append("NC.MOD_LINK_SN as SN, NC.MOD_LINK_FROM, 'N' as ID, NC.BUSINESS_UNIT ")
                .append("FROM NONCONFORM NC ")
                .append("INNER JOIN NC_TYPE NCT ON NCT.TYPE_CODE = NC.NC_TYPE ")
                .append("AND NCT.BUSINESS_UNIT = NC.BUSINESS_UNIT AND NCT.APPLIES_TO_SAMPLING = 'T' ")
                .append("INNER JOIN NCLINE_D NLD ON NLD.NCSN = NC.NCSN AND NLD.BUSINESS_UNIT = NC.BUSINESS_UNIT ")
                .append("INNER JOIN G_CAUSE_CODES GCC ON GCC.CAUSE_CODE = NLD.CAUSE_CODE ")
                .append("AND GCC.BUSINESS_UNIT IN (NC.BUSINESS_UNIT, :MBU) AND GCC.APPLIES_TO_SAMPLING = 'T' ")
                .append("LEFT JOIN RI_RECORD RIR ON RIR.RISN = NC.MOD_LINK_SN AND RIR.INSP_ORIGIN = 'R' ")
                .append("AND RIR.USED_IN_AUTO_SAMP = 'F' AND RIR.BUSINESS_UNIT = NC.BUSINESS_UNIT ")
                .append("AND NC.MOD_LINK_FROM = 'RI'")
                .append("WHERE ").append(this.wcNcKeyRel(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append("AND NC.").append(this.buildNcStatusClause(setupParameters.srNcStatusRate))
                .append(businessUnitFilter)
                .append(riRecordJoinCondition);
        if(BDate != null) {
            query.append("AND NC.").append(this.getNcDateField(setupParameters.srNcStatusRate)).append(" > :BDate ");
        }
        query.addParameter("SC", SC)
                .addParameter("PN", PN)
                .addParameter("SN", SN)
                .addParameter("MAN", MAN)
                .addParameter("PFAM", PFAM)
                .addParameter("GDate", GDate)
                .addParameter("BDate", BDate)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("BU", setupParameters.businessUnit);
        query.fetchTypedResultList(BuildRIQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildRIQueryDTO> getBadRiListForRiMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                             Date GDate, Date BDate, SetupParameters setupParameters) {
        SelectQuery<BuildRIQueryDTO> query = new SelectQuery<>();
        query.append("SELECT DATE_COMPLETED as DC, RISN as SN, 'RI' as MOD_LINK_FROM, 'B' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append("WHERE ").append(this.wcRiKeyRel(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append(" AND (QTY_REJECTED <> 0) AND (INSP_ORIGIN = 'R') ")
                .append(" AND (USED_IN_AUTO_SAMP = 'F') ")
                .addParameter("SC", SC)
                .addParameter("PN", PN)
                .addParameter("SN", SN)
                .addParameter("MAN", MAN)
                .addParameter("PFAM", PFAM)
                .addParameter("BDate", BDate)
                .addParameter("GDate", GDate)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.riAutoSampKeyRel.equals(RI_AUTO_SAMP_RELATION.krMANOnly) && setupParameters.riAutoSampExcludePn != null && !setupParameters.riAutoSampExcludePn.isEmpty()) {
            query.append(" AND (PART_NUMBER NOT LIKE :EXPN) ");
            query.addParameter("EXPN", "%"+setupParameters.riAutoSampExcludePn);
        }

        if(BDate != null) {
            query.append(" AND DATE_COMPLETED > :BDate ");
        }

        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "", false, true, null, setupParameters.mbu));
        } else {
            query.append(" AND (BUSINESS_UNIT = :BU) ");
        }

        query.fetchTypedResultList(BuildRIQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildRIQueryDTO> getGoodRiListForRiMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                            Date GDate, Date BDate, SetupParameters setupParameters) {
        SelectQuery<BuildRIQueryDTO> query = new SelectQuery<>();
        query.append("SELECT DATE_COMPLETED as DC, RISN as SN, 'RI' as MOD_LINK_FROM, 'G' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append("WHERE ").append(this.wcRiKeyRel(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append(" AND (QTY_REJECTED = 0) AND (INSP_ORIGIN = 'R') ")
                .append(" AND (USED_IN_AUTO_SAMP = 'F') ")
                .addParameter("SC", SC)
                .addParameter("PN", PN)
                .addParameter("SN", SN)
                .addParameter("MAN", MAN)
                .addParameter("PFAM", PFAM)
                .addParameter("BDate", BDate)
                .addParameter("GDate", GDate)
                .addParameter("MBU", setupParameters.mbu)
                .addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.riAutoSampKeyRel.equals(RI_AUTO_SAMP_RELATION.krMANOnly) && setupParameters.riAutoSampExcludePn != null && !setupParameters.riAutoSampExcludePn.isEmpty()) {
            query.append(" AND (PART_NUMBER NOT LIKE :EXPN) ")
                    .addParameter("EXPN", "%"+setupParameters.riAutoSampExcludePn);
        }
        if(GDate != null) {
            query.append(" AND DATE_COMPLETED > :GDate ");
        }
        if(setupParameters.inMBU) {
            query.append(this.addBusinessUnit("AND", setupParameters.businessUnit, "", false, true, null, setupParameters.mbu));
        } else {
            query.append(" AND (BUSINESS_UNIT = :BU) ");
        }

        query.fetchTypedResultList(BuildRIQueryDTO::new);
        return query.getTypedResultList();
    }

    private String addBusinessUnit(String operand, String businessUnit, String tablePrefix, boolean useMaster, boolean includeChildBU, String fieldName, String mbu){
        String result = "";
        if(fieldName == null) {
            fieldName = "BUSINESS_UNIT";
        }
        if(includeChildBU) {
            result = this.getPbuBusinessUnitInClause(businessUnit,
                    operand,
                    tablePrefix+fieldName,
                    useMaster,
                    mbu);
        } else {
            List<String> inList = new ArrayList<>();
            inList.add("'"+businessUnit+"'");
            if(useMaster && mbu != null) {
                inList.add("'"+mbu+"'");
            }
            result = operand + " ( " + tablePrefix+fieldName + " IN ( "+ String.join(" , ", inList) +" ) ) ";
        }
        return result;
    }

    private String wcNcKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
            strSiteCode = "AND NC.SITE_CODE = :SC ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "NC.NC_PN = :PN AND NC.NC_SUPPLIER = :SN " + strSiteCode;
                break;
            case krPNtoMAN:
                result = "NC.NC_PN = :PN AND NC.MANUFACTURER = :MAN ";
                break;
            case krPNtoSNtoMAN:
                result = "NC.NC_PN = :PN AND NC.NC_SUPPLIER = :SN AND NC.MANUFACTURER = :MAN " + strSiteCode;
                break;
            case krMANOnly:
                result = "NC.MANUFACTURER = :MAN ";
                break;
            case krPFAMtoSN:
                result = "NC.PART_FAMILY = :PFAM AND NC.NC_SUPPLIER = :SN " + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    private String wcNcKeyRelSql(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
            strSiteCode = "AND (NC.SITE_CODE = RM.SITE_CODE) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.NC_SUPPLIER = RM.SUPPLIER) " + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.MANUFACTURER = RM.MANUFACTURER) ";
                break;
            case krPNtoSNtoMAN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.NC_SUPPLIER = RM.SUPPLIER) AND (NC.MANUFACTURER = RM.MANUFACTURER) " + strSiteCode;
                break;
            case krMANOnly:
                result = "(NC.MANUFACTURER = RM.MANUFACTURER) ";
                break;
            case krPFAMtoSN:
                result = "(NC.PART_FAMILY = RM.PART_FAMILY) AND (NC.NC_SUPPLIER = RM.SUPPLIER) " + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    private String wcRiKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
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

    private String wcRiKeyRelSql(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
            strSiteCode = "AND (RI.SITE_CODE = RM.SITE_CODE) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.SUPPLIER = RM.SUPPLIER) " + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.MANUFACTURER = RM.MANUFACTURER) ";
                break;
            case krPNtoSNtoMAN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.SUPPLIER = RM.SUPPLIER) AND (RI.MANUFACTURER = RM.MANUFACTURER) " + strSiteCode;
                break;
            case krMANOnly:
                result = "(RI.MANUFACTURER = RM.MANUFACTURER) ";
                break;
            case krPFAMtoSN:
                result = "(RI.PART_FAMILY = RM.PART_FAMILY) AND (RI.SUPPLIER = RM.SUPPLIER) " + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    private String getNcDateField(String status) {
        if (status == null) {
            status = "";
        }
        return switch (status) {
            case "WA" -> "NC_DATE_DIS ";
            case "WCL" -> "NC_DATE_APPR ";
            default -> "NC_DATE_CLS ";
        };
    }

    private String buildNcStatusClause(String status) {
        if (status == null) {
            status = "";
        }
        return switch (status) {
            case "WA" -> "NC_STATUS in ('WA', 'WCL', 'CLS') ";
            case "WCL" -> "NC_STATUS in ('WCL', 'CLS') ";
            default -> "NC_STATUS in ('CLS') ";
        };
    }

    private List<String> getChildBusinessUnits(String businessUnit) {
        SelectQuery<String> query = new SelectQuery<>();
        query.append("select BUSINESS_UNIT from G_BUSINESS_UNIT ")
                .append("where (R_STATUS = 'A') ")
                .append("  and (PARENT_BU = :businessUnit) ")
                .append("  and (BUSINESS_UNIT <> PARENT_BU) ")
                .addParameter("businessUnit", businessUnit);
        query.fetchTypedResultList(row -> String.valueOf(row[0]));
        return query.getTypedResultList();
    }

    private String getPbuBusinessUnitInClause(String businessUnit, String sqlOperator, String busiessUnitColumnName, boolean useMaster, String mbu) {
        String result = "";
        List<String> inList = new ArrayList<>();
        inList.add("'"+businessUnit+"'");
        if(mbu != null && mbu.equals(businessUnit)) {
            List<String> childs = getChildBusinessUnits(businessUnit);
            childs.forEach(bu -> inList.add("'"+bu+"'"));
        }
        if(useMaster && mbu != null) {
            inList.add("'"+mbu+"'");
        }
        if(!inList.isEmpty()) {
            result = sqlOperator + " ( " + busiessUnitColumnName + " IN ( "+ String.join(" , ", inList) +" ) ) ";
        }
        return result;
    }

    /**
     * Builds cache of G_MIN_SAMPLE records per business unit.
     * Pre-loads sample ranges for Z14N/Z1.4 parameters, keyed by business unit for fast runtime lookups.
     */
    private Map<String, List<GMinSample>> buildMaxFailQtyCache(Set<String> businessUnits) {
        Map<String, List<GMinSample>> cache = new HashMap<>();

        if (businessUnits == null || businessUnits.isEmpty()) {
            return cache;
        }

        Session session = sessionFactory.getCurrentSession();

        // Step 1: Get unique AQL values for the fixed currentLevel and sampleType
        String aqlSql = """
            SELECT DISTINCT AQL, BUSINESS_UNIT FROM G_AUTO_LEVEL
            WHERE PLAN_CODE = :currentLevel AND SAMPLE_TYPE = :sampleType
            AND BUSINESS_UNIT IN (:businessUnits)
        """;
        NativeQuery<Object[]> aqlQuery = session.createNativeQuery(aqlSql, Object[].class);
        aqlQuery.setParameter("currentLevel", "Z14N");
        aqlQuery.setParameter("sampleType", "Z1.4");
        aqlQuery.setParameter("businessUnits", businessUnits);

        List<Object[]> aqlResults = aqlQuery.getResultList();
        if (aqlResults.isEmpty()) {
            return cache;
        }

        // Collect unique AQLs (filter out nulls)
        List<BigDecimal> uniqueAqlList = aqlResults.stream()
                .filter(row -> row[0] != null)
                .map(row -> (BigDecimal) row[0])
                .distinct()
                .toList();

        if (uniqueAqlList.isEmpty()) {
            return cache;
        }

        // Step 2: For each business unit, get its specific AQL values and corresponding G_MIN_SAMPLE records
        for (String businessUnit : businessUnits) {
            // Get AQLs specific to this business unit (filter out nulls)
            List<BigDecimal> businessUnitAqlList = aqlResults.stream()
                    .filter(row -> businessUnit.equals(row[1]))
                    .filter(row -> row[0] != null)
                    .map(row -> (BigDecimal) row[0])
                    .distinct()
                    .toList();

            if (!businessUnitAqlList.isEmpty()) {
                // Get G_MIN_SAMPLE records for this business unit's AQLs
                List<QueryCondition> conditions = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.IN, "aql", businessUnitAqlList));
                List<GMinSample> gMinSampleList = queryList(GMinSample.class, conditions, session);
                cache.put(businessUnit, gMinSampleList);
            }
        }

        return cache;
    }

    /**
     * Builds in-memory cache of RiSampLevel records to eliminate repeated database queries.
     * Processes cache keys in chunks to avoid large IN clauses and optimize performance.
     */
    private Map<String, RiSampLevel> buildRiSampLevelCache(Set<String> cacheKeys) {
        Map<String, RiSampLevel> cache = new HashMap<>();

        if(cacheKeys == null || cacheKeys.isEmpty()) {
            return cache;
        }

        List<String> keyList = new ArrayList<>(cacheKeys);

        // Process keys in chunks to avoid large IN clauses
        for(int i = 0; i < keyList.size(); i += CHUNK_SIZE) {
            List<String> keyChunk = keyList.subList(i, Math.min(i + CHUNK_SIZE, keyList.size()));

            // Parse keys to get individual components for query
            Set<Long> riMasterPks = new HashSet<>();
            Set<String> planCodes = new HashSet<>();
            Set<String> businessUnits = new HashSet<>();

            for(String key : keyChunk) {
                String[] parts = key.split("\\|");
                if(parts.length == 3) {
                    riMasterPks.add(Long.parseLong(parts[0]));
                    planCodes.add(parts[1]);
                    businessUnits.add(parts[2]);
                }
            }

            SelectQuery<?> query = new SelectQuery<>();
            query.append("SELECT RI_MASTER_PK, PLAN_CODE, BUSINESS_UNIT, CURR_LEVEL, PREV_LEVEL, ")
                    .append("CHANGE_DIRECTION, CHANGE_ID, CHANGE_DATE, CHANGE_SOURCE, CHANGE_REASON, ")
                    .append("CURR_LVL_REV, USE_AS_SAMP, R_STATUS, DISCONTINUE, CHANGE_EVENT ")
                    .append("FROM RI_SAMP_LEVEL WHERE ")
                    .append("RI_MASTER_PK IN (:riMasterPks) ")
                    .append("AND PLAN_CODE IN (:planCodes) ")
                    .append("AND BUSINESS_UNIT IN (:businessUnits)")
                    .addParameter("riMasterPks", new ArrayList<>(riMasterPks))
                    .addParameter("planCodes", new ArrayList<>(planCodes))
                    .addParameter("businessUnits", new ArrayList<>(businessUnits));
            query.fetchRawResultList();

            // Process raw results and create RiSampLevel objects manually
            for(Object[] row : query.getRawResultList()) {
                if(row != null && row.length >= 15) {
                    RiSampLevel riSampLevel = getRiSampLevel(row);

                    // Create composite key and add to cache
                    String cacheKey = riSampLevel.getRiMasterPk() + "|" +
                            riSampLevel.getPlanCode() + "|" +
                            riSampLevel.getBusinessUnit();
                    cache.put(cacheKey, riSampLevel);
                }
            }
        }

        return cache;
    }

    private static RiSampLevel getRiSampLevel(Object[] row) {
        RiSampLevel riSampLevel = new RiSampLevel();
        int idx = 0;
        riSampLevel.setRiMasterPk(row[idx] != null ? ((BigDecimal) row[idx]).longValue() : 0L);
        idx++;
        riSampLevel.setPlanCode(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setBusinessUnit(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setCurrLevel(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setPrevLevel(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setChangeDirection(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setChangeId(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setChangeDate(row[idx] != null ? (Date) row[idx] : null);
        idx++;
        riSampLevel.setChangeSource(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setChangeReason(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setCurrLvlRev(row[idx] != null ? ((BigDecimal) row[idx]).longValue() : 0L);
        idx++;
        riSampLevel.setUseAsSamp(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setrStatus(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setDiscontinue(row[idx] != null ? (String) row[idx] : null);
        idx++;
        riSampLevel.setChangeEvent(row[idx] != null ? (Date) row[idx] : null);
        return riSampLevel;
    }

    /**
     * Validates whether a critical quantity falls within acceptable failure thresholds.
     * Returns true if a matching sample range is found where MAX_FAIL_QTY is not null and less than 999.
     */
    private boolean isMaxFailQtyValid(BigDecimal critQty, String businessUnit, Map<String, List<GMinSample>> cache) {
        if (critQty == null || businessUnit == null || cache == null) {
            return false;
        }

        List<GMinSample> ranges = cache.get(businessUnit);
        if (ranges == null || ranges.isEmpty()) {
            return false;
        }

        // Find the range that contains critQty and check if maxFailQty < 999
        return ranges.stream()
                .filter(range -> {
                    BigDecimal lowSample = BigDecimal.valueOf(range.getLowSampleQty());
                    BigDecimal highSample = BigDecimal.valueOf(range.getHighSampleQty());
                    return critQty.compareTo(lowSample) >= 0 && critQty.compareTo(highSample) <= 0;
                })
                .map(GMinSample::getMaxFailQty)
                .anyMatch(maxFailQty -> maxFailQty != null && maxFailQty.intValue() < 999);
    }

    /**
     * Checks if 2 or more bad results occurred within the last 5 consecutive inspections (sliding window rule).
     * Returns true when sampling level should be tightened according to Z1.4 statistical process control standards.
     */
    private boolean check2outof5(Integer idx, List<Boolean> sw) {
        // Early return if not enough data points
        if (idx < 2) {
            return false;
        }

        // Determine window size (max 5, or current index if less)
        int windowSize = Math.min(idx, 5);

        // Count bad results (TRUE values) in the sliding window
        int badCount = 0;
        for (int i = 0; i < windowSize; i++) {
            // Use modulo to get chronological order (newest to oldest), not storage order
            if (sw.get((idx - 1 - i) % 5) == Boolean.FALSE) {
                badCount++;
            }
        }

        return (badCount >= 2);
    }
}
