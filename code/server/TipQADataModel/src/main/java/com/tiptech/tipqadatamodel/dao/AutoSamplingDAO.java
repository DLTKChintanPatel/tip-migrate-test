// LINT_TAG 84FC64E1C9337E7456EDAE66232AD694190980BEAC9F3D9BFE40F2668F67351
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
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
import java.util.List;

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

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private IpSetupDAO ipSetupDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private ReceivingDAO receivingDAO;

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

    /* Common Methods */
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

    /* Global Parameters */
    // make sure no long value of this class is null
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

    /* Root Methods */

    /**
     * Process sampling
     * can be invoked from background process scope
     * logs will be saved in DB
     * @param agentInfo agent info
     * @param logId
     * @param logs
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

    private void executeSamplingProcess(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        IpSetup ipSetup;
        try {
            ipSetup = this.getSetUpParametersFromIpSetup(setupParameters);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.GetSetUpParametersIP Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }

        RiSetup riSetup;
        try {
            riSetup = this.getSetUpParametersFromRiSetup(setupParameters);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.GetSetUpParametersRI Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }

        GBusinessUnit gBusinessUnit;
        try {
            gBusinessUnit = businessUnitDAO.getGBusinessUnit(setupParameters.businessUnit);
        } catch (Exception ex) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.getGBusinessUnit Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }
        if(gBusinessUnit == null) {
            this.addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "AutoSamplingDAO.ExecuteSamplingProcess Business Unit not found for businessUnit = " + setupParameters.businessUnit,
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

    /* Level 1 methods */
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
                .append(" AND (BUSINESS_UNIT =:BU)")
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

    /* All Auxilary DTO For Level 2*/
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

    /* Level 2 Methods */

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
                .append("AND (IPS.BUSINESS_UNIT =:BU) ")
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
                .append("AND IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT AND ip.DATE_COMPLETED >= IPS.SCR_START_DATE")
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

        int ipQueryListRecordCount = ipQueryList.size();
        for(int recordIdx = 0; recordIdx < ipQueryListRecordCount; recordIdx++) {
            BuildIPQueryDTO mainTblResults = ipQueryList.get(recordIdx);
            int IPCount = 0;
            int NCCount = 0;
            int ScrCount = 0;
            Date nextIPDate = null;
            Date nextNCDate = null;
            Date nextScrDate = null;
            Date tmpIPStartDate = mainTblResults.ipStartDate;
            Date tmpSCRStartDate = mainTblResults.scrStartDate;
            Date tmpNCStartDate = mainTblResults.ncStartDate;
            Long ipMasterPk = mainTblResults.ipMasterPk;
            String planCode = mainTblResults.planCode;
            String tmpPartNum = mainTblResults.partNumber;
            String tmpOpCode = mainTblResults.operationCode;

            for(; recordIdx < ipQueryListRecordCount; recordIdx++) {
                BuildIPQueryDTO tblResults = ipQueryList.get(recordIdx);
                if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                    recordIdx--;
                    break;
                }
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
                                DateUtils.differenceInDays(tmpIPStartDate, tblResults.dateCompleted)
                                 > setupParameters.ipIpGoodDays) {
                            if(nextIPDate != null) {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sGood,
                                        nextIPDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpIPStartDate = nextIPDate;
                                nextIPDate = null;
                            } else {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sGood,
                                        tblResults.dateCompleted,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpIPStartDate = tblResults.dateCompleted;
                            }
                            if(IPCount > 0) {
                                IPCount--;
                            }
                        } else if (setupParameters.ipIpGoodRcpts > 0L
                                && IPCount >= setupParameters.ipIpGoodRcpts) {
                            if(tmpNCStartDate == null) {
                                tmpNCStartDate = tblResults.ncStartDate;
                            }
                            if(tmpSCRStartDate == null) {
                                tmpSCRStartDate = tblResults.scrStartDate;
                            }
                            this.updateIP(TDirection.diRelax,
                                    tblResults.ipsn,
                                    tmpPartNum,
                                    tmpOpCode,
                                    now,
                                    tblResults.dateCompleted,
                                    tmpSCRStartDate,
                                    tmpNCStartDate,
                                    TChangeSource.RI_CHANGE_SRC,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    setupParameters.autoLevelList,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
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
                                DateUtils.differenceInDays(tmpSCRStartDate, tblResults.scrStartDate)
                                 > setupParameters.ipScrBadDays) {
                            if(nextScrDate != null) {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sSCR,
                                        nextScrDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpSCRStartDate = nextScrDate;
                                nextScrDate = null;
                            } else {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sSCR,
                                        tblResults.dateCompleted,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpSCRStartDate = tblResults.dateCompleted;
                            }
                            if(ScrCount > 0) {
                                ScrCount--;
                            }
                        } else if (setupParameters.ipScrBadQty > 0L
                                && ScrCount >= setupParameters.ipScrBadQty) {
                            if(tmpIPStartDate == null) {
                                tmpIPStartDate = tblResults.ipStartDate;
                            }
                            if(tmpNCStartDate == null) {
                                tmpNCStartDate = tblResults.ncStartDate;
                            }
                            this.updateIP(TDirection.diTighten,
                                    tblResults.ipsn,
                                    tmpPartNum,
                                    tmpOpCode,
                                    now,
                                    tblResults.dateCompleted,
                                    tblResults.dateCompleted,
                                    tmpNCStartDate,
                                    TChangeSource.NC_CHANGE_SRC,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    setupParameters.autoLevelList,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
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
                                DateUtils.differenceInDays(tmpNCStartDate, tblResults.dateCompleted)
                                 > setupParameters.ipNcBadDays) {
                            if(nextNCDate != null) {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sNC,
                                        nextNCDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpNCStartDate = nextNCDate;
                                nextNCDate = null;
                            } else {
                                this.ipUpdateStartDate(IP_UPDATE_SAMP_DATE.sNC,
                                        tblResults.dateCompleted,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpNCStartDate = tblResults.dateCompleted;
                            }
                            if(NCCount > 0) {
                                NCCount--;
                            }
                        } else if (setupParameters.ipNcBadQty > 0L
                                && NCCount >= setupParameters.ipNcBadQty) {
                            if(tmpIPStartDate == null) {
                                tmpIPStartDate = tblResults.ipStartDate;
                            }
                            if(tmpSCRStartDate == null) {
                                tmpSCRStartDate = tblResults.scrStartDate;
                            }
                            this.updateIP(TDirection.diTighten,
                                    tblResults.ipsn,
                                    tmpPartNum,
                                    tmpOpCode,
                                    now,
                                    tblResults.dateCompleted,
                                    tmpSCRStartDate,
                                    tblResults.dateCompleted,
                                    TChangeSource.NC_CHANGE_SRC,
                                    ipMasterPk,
                                    planCode,
                                    setupParameters.businessUnit,
                                    setupParameters.autoLevelList,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                            NCCount = 0;
                        }
                    }
                } catch (Exception e) {
                    StringBuilder logTrace = new StringBuilder()
                            .append("AutoSamplingDAO.IPAdjustment Exception: ").append(e.getMessage())
                            .append(" BusinessUnit: ").append(setupParameters.businessUnit)
                            .append(" Record Key: Part Number = ").append(tmpPartNum)
                            .append(" Operation Code = ").append(tmpOpCode);
                    addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            logTrace.toString(), setupParameters.logs, setupParameters.saveLog);
                }
            }
        }
    }

    private BigDecimal getMaxFailQty(BigDecimal critQty, String currentLevel, String sampleType, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String sql = """
            SELECT MAX_FAIL_QTY FROM G_MIN_SAMPLE
            WHERE LOW_SAMPLE_QTY <= :critQty AND HIGH_SAMPLE_QTY >= :critQty
                AND AQL = (
                    SELECT AQL FROM G_AUTO_LEVEL  WHERE PLAN_CODE = :currentLevel AND SAMPLE_TYPE = :sampleType AND BUSINESS_UNIT = :businessUnit
                )
        """;
        NativeQuery<BigDecimal> query = session.createNativeQuery(sql, BigDecimal.class);
        query.setParameter("critQty", critQty);
        query.setParameter("currentLevel", currentLevel);
        query.setParameter("sampleType", sampleType);
        query.setParameter("businessUnit", businessUnit);
        return query.uniqueResult();
    }

    private void processRIZ14(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(5);
        List<BuildProcessRIQueryDTO> riQueryResultList = this.getRiQueryResultForZ14And1916("Z14", setupParameters);
        List<BuildProcessRIQueryDTO> riQueryResultCloneList = this.trimDoubleDippingForRIProcessQuery(riQueryResultList);
        int riQueryListRecordCount = riQueryResultList.size();

        for(int recordIdx = 0; recordIdx < riQueryListRecordCount; recordIdx++){
            Date ChangeEvent = null;
            String tmpPartNum = riQueryResultList.get(recordIdx).partNumber;
            String tmpSupplier = riQueryResultList.get(recordIdx).supplier;
            String tmpSiteCode = riQueryResultList.get(recordIdx).siteCode;
            String tmpMan = riQueryResultList.get(recordIdx).manufacturer;
            String tmpPFAM = riQueryResultList.get(recordIdx).partFamily;
            Long RiMasterPk = null;
            String PlanCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            StringBuilder GoodRISNs = new StringBuilder();
            List<Long> GoodRISNList = new ArrayList<>();
            Collections.fill(slidingWindow, Boolean.FALSE);

            for(; recordIdx < riQueryListRecordCount; recordIdx++) {
                // Following code is replacing KeyEval
                BuildProcessRIQueryDTO tblResults = riQueryResultList.get(recordIdx);
                if (!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpSupplier.equals(tblResults.supplier)
                        || !tmpSiteCode.equals(tblResults.siteCode)
                        || !tmpMan.equals(tblResults.manufacturer)
                        || !tmpPFAM.equals(tblResults.partFamily)) {
                    recordIdx--;
                    break;
                }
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
                    if ("Z14R".equals(CurrentLevel) && "NB".contains(tblResults.ID)) {
                        ChangeEvent = tblResults.sourceDate;
                        CurrentLevel = "Z14N";
                        this.updateProcessRI(TDirection.diTighten,
                                CurrentLevel,
                                tmpPartNum,
                                ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                    } else if ("Z14N".equals(CurrentLevel)){
                        if("G".equals(tblResults.ID)) {
                            slidingWindow.set(swIdx%5, Boolean.TRUE);
                            swIdx++;
                            good++;
                            if(GoodRISNs.isEmpty()) {
                                GoodRISNList.clear();
                                GoodRISNs.append(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            } else {
                                GoodRISNs.append(",").append(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                            }
                            if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                                critQty = critQty.add(this.calcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                GoodRISNList.clear();
                                GoodRISNs.append(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10) {
                                critQty = critQty.add(this.calcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                BigDecimal maxFailQty = this.getMaxFailQty(critQty, "Z14N", "Z1.4", setupParameters.businessUnit);
                                if(maxFailQty != null && maxFailQty.intValue() < 999) {
                                    ChangeEvent = tblResults.sourceDate;
                                    CurrentLevel = "Z14R";
                                    this.updateProcessRI(TDirection.diRelax,
                                            CurrentLevel,
                                            tmpPartNum,
                                            ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                            tmpSupplier,
                                            tmpSiteCode,
                                            tmpMan,
                                            tmpPFAM,
                                            ChangeEvent,
                                            "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC : TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                            RiMasterPk,
                                            PlanCode,
                                            setupParameters.businessUnit,
                                            false,
                                            setupParameters.logId,
                                            setupParameters.logs,
                                            setupParameters.saveLog,
                                            agentInfo);
                                    GoodRISNs = new StringBuilder();
                                    GoodRISNList.clear();
                                    critQty = BigDecimal.ZERO;
                                    good = 0;
                                    bad = 0;
                                }
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodRISNs = new StringBuilder();
                            GoodRISNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(this.check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "Z14T";
                                this.updateProcessRI(TDirection.diTighten,
                                        CurrentLevel,
                                        tmpPartNum,
                                        ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                        tmpSupplier,
                                        tmpSiteCode,
                                        tmpMan,
                                        tmpPFAM,
                                        ChangeEvent,
                                        "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC : TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                        RiMasterPk,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        false,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo);
                                swIdx = 0;
                                Collections.fill(slidingWindow, Boolean.FALSE);
                            }
                        }
                    } else if ("Z14T".equals(CurrentLevel)) {
                        if("G".equals(tblResults.ID)) {
                            good++;
                        } else {
                            good = 0;
                        }
                        bad++;
                        if(good >= 5) {
                            ChangeEvent = tblResults.sourceDate;
                            CurrentLevel = "Z14N";
                            this.updateProcessRI(TDirection.diRelax,
                                CurrentLevel,
                                tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                            good = 0;
                            bad = 0;
                        } else {
                            if("T".equals(setupParameters.riZ14StopSamp)
                                    && bad >= setupParameters.riZ14NumStopSamp.intValue()) {
                                bad = 0;
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "Z14T";
                                this.updateProcessRI(TDirection.diTighten,
                                    CurrentLevel,
                                    tmpPartNum,
                                    ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                    tmpSupplier,
                                    tmpSiteCode,
                                    tmpMan,
                                    tmpPFAM,
                                    ChangeEvent,
                                    "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                    RiMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    true,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                            }
                        }
                    }
                } catch (Exception ex) {
                    StringBuilder logTrace = new StringBuilder()
                            .append("AutoSamplingDAO.Process1916RI Exception: ").append(ex.getMessage())
                            .append(" BusinessUnit: ").append(setupParameters.businessUnit)
                            .append(" Record Key: Part Number = ").append(tmpPartNum)
                            .append(" Supplier = ").append(tmpSupplier)
                            .append(" Site Code = ").append(tmpSiteCode)
                            .append(" MANUFACTURER = ").append(tmpMan)
                            .append(" Part Family = ").append(tmpPFAM);
                    addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            logTrace.toString(), setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessRIQueryDTO tblResults: riQueryResultCloneList) {
                    if (!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpSupplier.equals(tblResults.supplier)
                        || !tmpSiteCode.equals(tblResults.siteCode)
                        || !tmpMan.equals(tblResults.manufacturer)
                        || !tmpPFAM.equals(tblResults.partFamily)) {
                        continue;
                    }
                    if(tblResults.sourceDate != null && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {
                        UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                        qVariant.append(" UPDATE RI_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                                .append(" WHERE RISN =:SN AND BUSINESS_UNIT = :BU ")
                                .addParameter("SN", tblResults.SN)
                                .addParameter("BU", tblResults.businessUnit);
                        qVariant.executeStatement();
                    }
                }
            }
        }
    }

    private void processRi1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        Date now = dateUtils.getCurrentUTCDate();
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(5);
        List<BuildProcessRIQueryDTO> riQueryResultList = this.getRiQueryResultForZ14And1916("1916", setupParameters);
        List<BuildProcessRIQueryDTO> riQueryResultCloneList = this.trimDoubleDippingForRIProcessQuery(riQueryResultList);
        int riQueryListRecordCount = riQueryResultList.size();

        for(int recordIdx = 0; recordIdx < riQueryListRecordCount; recordIdx++){
            Date ChangeEvent = null;
            String tmpPartNum = riQueryResultList.get(recordIdx).partNumber;
            String tmpSupplier = riQueryResultList.get(recordIdx).supplier;
            String tmpSiteCode = riQueryResultList.get(recordIdx).siteCode;
            String tmpMan = riQueryResultList.get(recordIdx).manufacturer;
            String tmpPFAM = riQueryResultList.get(recordIdx).partFamily;
            Long RiMasterPk = null;
            String PlanCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            int good = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodRISNs = "";
            List<Long> GoodRISNList = new ArrayList<>();
            Collections.fill(slidingWindow, Boolean.FALSE);

            for(; recordIdx < riQueryListRecordCount; recordIdx++) {
                BuildProcessRIQueryDTO tblResults = riQueryResultList.get(recordIdx);
                // Following code is replacing KeyEval
                if (!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpSupplier.equals(tblResults.supplier)
                        || !tmpSiteCode.equals(tblResults.siteCode)
                        || !tmpMan.equals(tblResults.manufacturer)
                        || !tmpPFAM.equals(tblResults.partFamily)) {
                    recordIdx--;
                    break;
                }
                try {
                    RiMasterPk = tblResults.riMasterPk;
                    PlanCode = tblResults.planCode;
                    CurrentLevel = tblResults.currLevel;
                    CurrentBU = tblResults.businessUnit;
                    if ("1916R".equals(CurrentLevel) && ("NB".contains(tblResults.ID)
                            || (tblResults.sourceDate != null
                                && tblResults.sourceDate.compareTo(DateUtils.addDay(now, -(setupParameters.ri1916BadDays.intValue()))) > 0))) {
                        ChangeEvent = tblResults.sourceDate;
                        CurrentLevel = "1916N";
                        this.updateProcessRI(TDirection.diTighten,
                                CurrentLevel,
                                tmpPartNum,
                                ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                    } else if ("1916T".equals(CurrentLevel)) {
                        if("G".equals(tblResults.ID)) {
                            good++;
                        } else {
                            good = 0;
                        }
                        if(good >= 5) {
                            ChangeEvent = tblResults.sourceDate;
                            CurrentLevel = "1916N";
                            this.updateProcessRI(TDirection.diRelax,
                                CurrentLevel,
                                tmpPartNum,
                                ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                tmpSupplier,
                                tmpSiteCode,
                                tmpMan,
                                tmpPFAM,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                RiMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                            good = 0;
                        }
                    } else if ("1916N".equals(CurrentLevel)){
                        if("G".equals(tblResults.ID)) {
                            slidingWindow.set(swIdx%5, Boolean.TRUE);
                            swIdx++;
                            good++;
                            if(GoodRISNs == null || GoodRISNs.isEmpty()) {
                                GoodRISNList.clear();
                                GoodRISNs = String.valueOf(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            } else {
                                GoodRISNs += "," + String.valueOf(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                            }
                            if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                                critQty = critQty.add(this.calcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                GoodRISNList.clear();
                                GoodRISNs = String.valueOf(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10 && tblResults.sourceDate != null
                                && tblResults.sourceDate.compareTo(DateUtils.addDay(now, -(setupParameters.ri1916GoodDays.intValue()))) > 0) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "1916R";
                                this.updateProcessRI(TDirection.diRelax,
                                        CurrentLevel,
                                        tmpPartNum,
                                        ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                        tmpSupplier,
                                        tmpSiteCode,
                                        tmpMan,
                                        tmpPFAM,
                                        ChangeEvent,
                                        "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC : TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                        RiMasterPk,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        false,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo);
                                GoodRISNs = "";
                                GoodRISNList.clear();
                                critQty = BigDecimal.ZERO;
                                good = 0;
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodRISNs = "";
                            GoodRISNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(this.check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "1916T";
                                this.updateProcessRI(TDirection.diTighten,
                                        CurrentLevel,
                                        tmpPartNum,
                                        ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev : null),
                                        tmpSupplier,
                                        tmpSiteCode,
                                        tmpMan,
                                        tmpPFAM,
                                        ChangeEvent,
                                        "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC : TChangeSource.RI_CHANGE_SRC, // it does not matter,
                                        RiMasterPk,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        false,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo);
                                swIdx = 0;
                                Collections.fill(slidingWindow, Boolean.FALSE);
                            }
                        }
                    }
                } catch (Exception ex) {
                    StringBuilder logTrace = new  StringBuilder()
                            .append("AutoSamplingDAO.Process1916RI Exception: ")
                            .append(ex.getMessage())
                            .append(" BusinessUnit: ").append(setupParameters.businessUnit)
                            .append(" Record Key: Part Number = ").append(tmpPartNum)
                            .append(" Supplier = ").append(tmpSupplier)
                            .append(" Site Code = ").append(tmpSiteCode)
                            .append(" MANUFACTURER = ").append(tmpMan)
                            .append(" Part Family = ").append(tmpPFAM);
                    addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            logTrace.toString(), setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessRIQueryDTO tblResults: riQueryResultCloneList) {
                    if (!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpSupplier.equals(tblResults.supplier)
                        || !tmpSiteCode.equals(tblResults.siteCode)
                        || !tmpMan.equals(tblResults.manufacturer)
                        || !tmpPFAM.equals(tblResults.partFamily)) {
                        continue;
                    }
                    if(tblResults.sourceDate != null && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {
                        UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                        qVariant.append(" UPDATE RI_RECORD SET USED_IN_1916_SAMP = 'T' ")
                                .append(" WHERE RISN =:RISN AND BUSINESS_UNIT = :BU ")
                                .addParameter("RISN", tblResults.SN)
                                .addParameter("BU", tblResults.businessUnit);
                        qVariant.executeStatement();
                    }
                }
            }
        }
    }

    private void processIPZ14(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(5);
        List<BuildProcessIPQueryDTO> ipQueryResultList = this.fetchBuildProcessIPQueryDTOList("Z14", setupParameters);
        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = this.trimDoubleDippingForIPQuery(ipQueryResultList);
        int ipQueryListRecordCount = ipQueryResultList.size();

        for(int recordIdx = 0; recordIdx < ipQueryListRecordCount; recordIdx++){
            Date ChangeEvent = null;
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            String tmpPartNum = "";
            String tmpOpCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            String PlanCode = "";
            String GoodIPSNs = "";
            List<Long> GoodIPSNList = new ArrayList<>();
            Collections.fill(slidingWindow, Boolean.FALSE);

            if(!ipQueryResultList.isEmpty()) {
                tmpPartNum = ipQueryResultList.get(recordIdx).partNumber;
                tmpOpCode = ipQueryResultList.get(recordIdx).operationCode;
            }

            for(; recordIdx < ipQueryListRecordCount; recordIdx++) {
                BuildProcessIPQueryDTO tblResults = ipQueryResultList.get(recordIdx);
                if(!tmpPartNum.equals(tblResults.partNumber) || !tmpOpCode.equals(tblResults.operationCode)) {
                    recordIdx--;
                    break;
                }
                try {
                    tmpPartNum = tblResults.partNumber;
                    tmpOpCode = tblResults.operationCode;
                    CurrentLevel = tblResults.currLevel;
                    CurrentBU = tblResults.businessUnit;
                    PlanCode = tblResults.planCode;
                    if ("Z14R".equals(CurrentLevel) && "NB".contains(tblResults.ID)) {
                        ChangeEvent = tblResults.dateCompleted;
                        CurrentLevel = "Z14N";
                        this.updateProcessIP(TDirection.diTighten,
                                CurrentLevel,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                ChangeEvent,
                                TChangeSource.NC_CHANGE_SRC, // it does not matter
                                tblResults.ipMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                    } else if("Z14N".equals(CurrentLevel)) {
                        if("G".equals(tblResults.ID)) {
                            slidingWindow.set(swIdx%5, Boolean.TRUE);
                            swIdx++;
                            good++;
                            if(GoodIPSNs == null || GoodIPSNs.isEmpty()) {
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            } else {
                                GoodIPSNs += "," + String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                            }
                            if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                                critQty = critQty.add(this.calcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10) {
                                critQty = critQty.add(this.calcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                BigDecimal maxFailQty = getMaxFailQty(critQty, "Z14N", "Z1.4", setupParameters.businessUnit);
                                if(maxFailQty != null && maxFailQty.intValue() < 999) {
                                    ChangeEvent = tblResults.dateCompleted;
                                    CurrentLevel = "Z14R";
                                    this.updateProcessIP(TDirection.diRelax,
                                        CurrentLevel,
                                        tblResults.SN,
                                        tmpPartNum,
                                        tmpOpCode,
                                        ChangeEvent,
                                        "SN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                        tblResults.ipMasterPk,
                                        PlanCode,
                                        setupParameters.businessUnit,
                                        false,
                                        setupParameters.logId,
                                        setupParameters.logs,
                                        setupParameters.saveLog,
                                        agentInfo);
                                    GoodIPSNs = "";
                                    GoodIPSNList.clear();
                                    critQty = BigDecimal.ZERO;
                                    good = 0;
                                    bad = 0;
                                }
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodIPSNs = "";
                            GoodIPSNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(this.check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "Z14T";
                                this.updateProcessIP(TDirection.diTighten,
                                    CurrentLevel,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    ChangeEvent,
                                    "SN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                    tblResults.ipMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                                swIdx = 0;
                                Collections.fill(slidingWindow, Boolean.FALSE);
                            }
                        }
                    } else if("Z14T".equals(CurrentLevel)) {
                        if("G".equals(tblResults.ID)) {
                            good++;
                        } else {
                            good = 0;
                        }
                        bad++;
                        if(good >= 5) {
                            ChangeEvent = tblResults.dateCompleted;
                            CurrentLevel = "Z14N";
                            this.updateProcessIP(TDirection.diRelax,
                                CurrentLevel,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                tblResults.ipMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                            good = 0;
                            bad = 0;
                        } else {
                            if("T".equals(setupParameters.z14StopSamp) && bad >= setupParameters.z14NumStopSamp.intValue()) {
                                bad = 0;
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "Z14T";
                                this.updateProcessIP(TDirection.diTighten,
                                    CurrentLevel,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    ChangeEvent,
                                    "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                    tblResults.ipMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    true,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                            }
                        }
                    }
                } catch (Exception ex) {
                    StringBuilder logTrace = new StringBuilder()
                            .append("AutoSamplingDAO.processIPZ14 Exception:").append(ex.getMessage())
                            .append(" BusinessUnit: ").append(setupParameters.businessUnit)
                            .append(" Record Key: Part Number = ").append(tmpPartNum)
                            .append(" Operation Code = ").append(tmpOpCode)
                            .append("Z14 CURR LEVEL= ").append(CurrentLevel);
                    addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            logTrace.toString(), setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                    if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                        continue;
                    }
                    if(tblResults.dateCompleted != null && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                        UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                        qVariant.append(" UPDATE IP_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                                .append(" WHERE IPSN =:IPSN AND BUSINESS_UNIT = :BU ")
                                .addParameter("IPSN", tblResults.SN)
                                .addParameter("BU", tblResults.businessUnit);
                        qVariant.executeStatement();
                    }
                }
            }
        }
    }

    private void processIP1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        Date ChangeEvent = null;
        Date now = dateUtils.getCurrentUTCDate();
        List<BuildProcessIPQueryDTO> ipQueryResultList = this.fetchBuildProcessIPQueryDTOList("1916", setupParameters);
        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = this.trimDoubleDippingForIPQuery(ipQueryResultList);
        // Sliding window only needs 5 positions for "2 out of 5" rule
        List<Boolean> slidingWindow = new ArrayList<>(5);
        int ipQueryListRecordCount = ipQueryResultList.size();

        for(int recordIdx = 0; recordIdx < ipQueryListRecordCount; recordIdx++){
            int good = 0;
            int swIdx = 0;
            ChangeEvent = null;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodIPSNs = "";
            String tmpPartNum = ipQueryResultList.get(recordIdx).partNumber;
            String tmpOpCode = ipQueryResultList.get(recordIdx).operationCode;
            String CurrentLevel = "";
            String CurrentBU = "";
            String PlanCode = "";
            List<Long> GoodIPSNList = new ArrayList<>();
            Collections.fill(slidingWindow, Boolean.FALSE);

            for(; recordIdx < ipQueryListRecordCount; recordIdx++) {
                BuildProcessIPQueryDTO tblResults = ipQueryResultList.get(recordIdx);
                if(!tmpPartNum.equals(tblResults.partNumber) || !tmpOpCode.equals(tblResults.operationCode)) {
                    recordIdx--;
                    break;
                }
                try {
                    CurrentLevel = tblResults.currLevel;
                    CurrentBU = tblResults.businessUnit;
                    PlanCode = tblResults.planCode;
                    if ("1916R".equals(CurrentLevel)
                            && ("NB".contains(tblResults.ID)
                            || (tblResults.dateCompleted != null
                                && tblResults.dateCompleted.compareTo(DateUtils.addDay(now, -(setupParameters.ip1916BadDays.intValue()))) > 0))) {
                        ChangeEvent = tblResults.dateCompleted;
                        CurrentLevel = "1916N";
                        this.updateProcessIP(TDirection.diTighten,
                                CurrentLevel,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                ChangeEvent,
                                TChangeSource.NC_CHANGE_SRC, // it does not matter
                                tblResults.ipMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                    } else if("1916T".equals(CurrentLevel)) {
                        if("G".equals(tblResults.ID)) {
                            good++;
                        } else {
                            good = 0;
                        }
                        if(good >= 5) {
                            ChangeEvent = tblResults.dateCompleted;
                            CurrentLevel = "1916N";
                            this.updateProcessIP(TDirection.diRelax,
                                CurrentLevel,
                                tblResults.SN,
                                tmpPartNum,
                                tmpOpCode,
                                ChangeEvent,
                                "BN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                tblResults.ipMasterPk,
                                PlanCode,
                                setupParameters.businessUnit,
                                false,
                                setupParameters.logId,
                                setupParameters.logs,
                                setupParameters.saveLog,
                                agentInfo);
                            good = 0;
                        }
                    } else if ("1916N".equals(CurrentLevel)){
                        if("G".equals(tblResults.ID)) {
                            slidingWindow.set(swIdx%5, Boolean.TRUE);
                            swIdx++;
                            good++;
                            if(GoodIPSNs == null || GoodIPSNs.isEmpty()) {
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            } else {
                                GoodIPSNs += "," + String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                            }
                            if(CurrentBU == null ? tblResults.businessUnit != null : !CurrentBU.equals(tblResults.businessUnit)) {
                                critQty = critQty.add(this.calcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10 && tblResults.dateCompleted != null
                                && tblResults.dateCompleted.compareTo(DateUtils.addDay(now, -(setupParameters.ip1916GoodDays.intValue()))) > 0) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "1916R";
                                this.updateProcessIP(TDirection.diRelax,
                                    CurrentLevel,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    ChangeEvent,
                                    "SN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                    tblResults.ipMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                                GoodIPSNs = "";
                                GoodIPSNList.clear();
                                critQty = BigDecimal.ZERO;
                                good = 0;
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodIPSNs = "";
                            GoodIPSNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(this.check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "1916T";
                                this.updateProcessIP(TDirection.diTighten,
                                    CurrentLevel,
                                    tblResults.SN,
                                    tmpPartNum,
                                    tmpOpCode,
                                    ChangeEvent,
                                    "SN".contains(tblResults.ID) ? TChangeSource.NC_CHANGE_SRC: TChangeSource.IP_CHANGE_SRC, // it does not matter
                                    tblResults.ipMasterPk,
                                    PlanCode,
                                    setupParameters.businessUnit,
                                    false,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                                swIdx = 0;
                                Collections.fill(slidingWindow, Boolean.FALSE);
                            }
                        }
                    }
                } catch (Exception ex) {
                    StringBuilder recDetail = new StringBuilder()
                            .append("AutoSamplingDAO.processIP1916 Exception: ").append(ex.getMessage())
                            .append("BusinessUnit: ").append(setupParameters.businessUnit)
                            .append(" Record Key: Part Number = ").append(tmpPartNum)
                            .append(" Operation Code = ").append(tmpOpCode)
                            .append("1916 CURR LEVEL= ").append(CurrentLevel);
                    addAgentLogDetails(agentInfo, setupParameters.logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            recDetail.toString(), setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                    if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                        continue;
                    }
                    if(tblResults.dateCompleted != null && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                        UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                        qVariant.append(" UPDATE IP_RECORD SET USED_IN_1916_SAMP = 'T' ")
                                .append(" WHERE IPSN =:IPSN AND BUSINESS_UNIT = :BU ")
                                .addParameter("IPSN", tblResults.SN)
                                .addParameter("BU", tblResults.businessUnit);
                        qVariant.executeStatement();
                    }
                }
            }
        }
    }

    private void riMovement(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        String PN = "";
        String PR = ("T".equals(setupParameters.riIgnorePartRev) ? setupParameters.riSubstPartRev: "");
        String SN = "";
        String SC = "";
        String MAN = "";
        String PFAM = "";
        String LastType;
        int cnt;
        Date GoodDate;
        Date BadDate;
        Date ChangeEvent;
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
                qTempl.append(" RIR.SUPPLIER = RIM.SUPPLIER AND ((RIR.SITE_CODE = rim.SITE_CODE) OR (RIM.SITE_CODE =:DFLT)) ")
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
                        .append(" AND (RIM.PART_FAMILY =:DFLT) ");
                addRiSampLevelJoin = true;
                break;
            case krPNtoSNtoMAN:
                qTempl.append(" (RIR.SUPPLIER = RIM.supplier)  ")
                        .append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE =:DFLT))  ")
                        .append(" AND (RIR.PART_NUMBER = RIM.PART_NUMBER)  ")
                        .append(" AND (rir.MANUFACTURER = RIM.MANUFACTURER)  ")
                        .append(" AND (RIM.PART_FAMILY =:DFLT) ");
                addRiSampLevelJoin = true;
                break;
            case krMANOnly:
                qTempl.append(" (RIR.MANUFACTURER = RIM.MANUFACTURER) ")
                        .append(" AND (RIM.PART_NUMBER = :DFLT) ")
                        .append(" AND (RIM.SUPPLIER = :DFLT) ")
                        .append(" AND (RIM.SITE_CODE = :DFLT) AND (RIM.PART_FAMILY =:DFLT)")
                        .append(" AND (RIM.PART_FAMILY =:DFLT)");
                addRiSampLevelJoin = true;
                break;
            case krPFAMtoSN:
                qTempl.append(" (RIR.SUPPLIER = RIM.SUPPLIER)  ")
                        .append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE =:DFLT))  ")
                        .append(" AND (RIR.PART_FAMILY = RIM.PART_FAMILY)  ")
                        .append(" AND (RIM.MANUFACTURER = :DFLT) AND (RIM.PART_NUMBER =:DFLT) ");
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
                    .addParameter("DFLT_PR", PR);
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
        for(RIMovementResultDTO dto: qTempl.getTypedResultList()) {
            try {
                PN = dto.partNumber == null ? setupParameters.riDfltKeyRelVal: dto.partNumber;
                SN = dto.supplier == null ? setupParameters.riDfltKeyRelVal: dto.supplier;
                SC = dto.siteCode == null ? setupParameters.riDfltKeyRelVal: dto.siteCode;
                MAN = dto.manufacturer == null ? setupParameters.riDfltKeyRelVal: dto.manufacturer;
                PFAM = dto.partFamily == null ? setupParameters.riDfltKeyRelVal: dto.partFamily;
                if("T".equals(dto.changeDirection)) {
                    GoodDate = DateUtils.getGreaterDate(
                            DateUtils.addDay(dto.changeDate, -(setupParameters.riDayOverrideTight.intValue())),
                            DateUtils.addDay(now, -(setupParameters.riRiGoodDays.intValue())));
                } else {
                    GoodDate = DateUtils.getGreaterDate(
                            dto.changeDate,
                            DateUtils.addDay(now, -(setupParameters.riRiGoodDays.intValue())));
                }
                BadDate = DateUtils.getGreaterDate(
                        dto.changeDate,
                        DateUtils.addDay(now, -(setupParameters.riNcBadDays.intValue())));

                List<BuildRIQueryDTO> cdsTempList = this.getRiListForMovement(PN, SN, SC, MAN, PFAM, GoodDate, BadDate, setupParameters);
                List<BuildRIQueryDTO> cdsCloneList = this.trimDoubleDippingForRIQuery(cdsTempList);

                LastType = "";
                ChangeEvent = null;
                cnt = 0;
                for(BuildRIQueryDTO cdsTemp: cdsTempList) {
                    if(LastType.equals(cdsTemp.ID)) {
                        cnt++;
                    } else {
                        cnt = 1;
                        LastType = cdsTemp.ID;
                    }
                    if("G".equals(cdsTemp.ID)) {
                        if(setupParameters.riRiGoodRcpts.intValue()>0 && setupParameters.riRiGoodRcpts.intValue() == cnt) {
                            ChangeEvent = dateUtils.getCurrentUTCDate();
                            this.updateRI(TDirection.diRelax,
                                    PN,
                                    PR,
                                    SN,
                                    SC,
                                    MAN,
                                    PFAM,
                                    ChangeEvent,
                                    dto.riMasterPk,
                                    dto.planCode,
                                    setupParameters.businessUnit,
                                    setupParameters.autoLevelList,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                            break;
                        }
                    } else {
                        if(setupParameters.riNcBadQty.intValue()>0 && setupParameters.riNcBadQty.intValue() == cnt) {
                            ChangeEvent = dateUtils.getCurrentUTCDate();
                            this.updateRI(TDirection.diTighten,
                                    PN,
                                    PR,
                                    SN,
                                    SC,
                                    MAN,
                                    PFAM,
                                    ChangeEvent,
                                    dto.riMasterPk,
                                    dto.planCode,
                                    setupParameters.businessUnit,
                                    setupParameters.autoLevelList,
                                    setupParameters.logId,
                                    setupParameters.logs,
                                    setupParameters.saveLog,
                                    agentInfo);
                            break;
                        }
                    }
                }
                if(ChangeEvent != null) {
                    for(BuildRIQueryDTO cdsTemp: cdsCloneList) {
                        if ("RI".equals(cdsTemp.ModLinkFrom) && (cdsTemp.SN != null)
                                && ChangeEvent != null && cdsTemp.DC != null
                                && cdsTemp.DC.compareTo(ChangeEvent) <= 0
                                && "AUTO".equals(dto.planCode)) {
                            UpdateInsertDeleteQuery qVariant = new UpdateInsertDeleteQuery();
                            qVariant.append(" UPDATE RI_RECORD SET USED_IN_AUTO_SAMP = 'T' ")
                                    .append(" WHERE (RISN =:SN) AND (BUSINESS_UNIT = :BU) ")
                                    .addParameter("SN", cdsTemp.SN)
                                    .addParameter("BU", cdsTemp.businessUnit);
                            qVariant.executeStatement();
                        }
                    }
                }

            } catch (Exception ex) {
               addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Error: While RIMovement --AutoSamplingDAO.RIMovement Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            }
        }
    }

    /* Level 3 Methods */

    private void ipUpdateStartDate (IP_UPDATE_SAMP_DATE src, Date date, Long ipMasterPk, String planCode, String businessUnit) {
        UpdateInsertDeleteQuery updateQuery = new UpdateInsertDeleteQuery();
        updateQuery.append("UPDATE IP_SAMP_LEVEL set ");
        switch(src) {
            case sNC:
                updateQuery.append(" NC_START_DATE = :PDate ");
                break;
            case sGood:
                updateQuery.append(" IP_START_DATE = :PDate ");
                break;
            case sSCR:
                updateQuery.append(" SCR_START_DATE = :PDate ");
                break;
            default:
                break;
        }
        updateQuery.append(" WHERE (IP_MASTER_PK = :IP_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) ")
                .append(" AND (BUSINESS_UNIT =:BU) ")
                .addParameter("IP_MASTER_PK", ipMasterPk)
                .addParameter("PLAN_CODE", planCode)
                .addParameter("BU", businessUnit)
                .addParameter("PDate", date);
        updateQuery.executeStatement();
    }

    private void updateIP(TDirection changeDir,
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
            boolean saveLog,
            AgentInfoDTO agentInfo) {
        StringBuilder message = new StringBuilder();
        if(changeDir == TDirection.diRelax) {
            message.append("Reducing");
        } else {
            message.append("Tightening");
        }
        message.append(" Current Level for PN: ").append(partNumber)
                .append(", Operation Code: ").append(operCode)
                .append(". Last IPSN: ").append(ipsn);
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message.toString(), logs, saveLog);

        StringBuilder recDetailStr = new StringBuilder();
        recDetailStr.append("Business Unit: ").append(businessUnit)
                .append(" Record Key: Part Number = ").append(partNumber)
                .append(" Operation Code = ").append(operCode);

        try {
            IpSampLevel ipSampLevel = inspectionDAO.getIpSampLevel(ipMasterPk, planCode, businessUnit);
            if(isNull(ipSampLevel)) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Fail, updateIP(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr,
                        logs, saveLog);
                return;
            }

            ipSampLevel.setPrevLevel(ipSampLevel.getCurrLevel());
            ipSampLevel.setChangeId("system");
            ipSampLevel.setChangeDate(changeDate);
            ipSampLevel.setCurrLvlRev(ipSampLevel.getCurrLvlRev() + 1);
            ipSampLevel.setNcStartDate(NCStartDate);
            ipSampLevel.setIpStartDate(IPStartDate);
            ipSampLevel.setScrStartDate(IPScrStartDate);
            if(ipSampLevel.getCurrLevel() == null || ipSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error: "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL  Is Null for --" + recDetailStr,
                        logs, saveLog);
                return;
            }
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
            addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateIP Exception: " + ex.getMessage(),
                    logs, saveLog);
        }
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
                .append("FROM IP_RECORD ip")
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

    private List<BuildProcessRIQueryDTO> trimDoubleDippingForRIProcessQuery(List<BuildProcessRIQueryDTO> list) {
        List<BuildProcessRIQueryDTO> clonedList = new ArrayList<>(list);

        for(BuildProcessRIQueryDTO cdsSampData: list){
            if(!"N".equals(cdsSampData.ID)
                    || cdsSampData.SN == null
                    || cdsSampData.SN == 0L) {
                continue;
            }
            cdsSampData.ID = "O";
            List<BuildProcessRIQueryDTO> filtered = new ArrayList<>();
            for(BuildProcessRIQueryDTO entry : clonedList) {
                if("O".equals(entry.ID) || (entry.SN == null || !entry.SN.equals(cdsSampData.SN))) {
                    filtered.add(entry);
                }
            }
            clonedList = filtered;
        }
        for(BuildProcessRIQueryDTO record: list){
            if("O".equals(record.ID)) {
                record.ID = "N";
            }
        }
        return clonedList;
    }

    private List<BuildRIQueryDTO> trimDoubleDippingForRIQuery(List<BuildRIQueryDTO> list) {
        List<BuildRIQueryDTO> clonedList = new ArrayList<>(list);

        for(BuildRIQueryDTO cdsSampData: list){
            if(!"N".equals(cdsSampData.ID)
                    || cdsSampData.SN == null
                    || cdsSampData.SN == 0L) {
                continue;
            }
            cdsSampData.ID = "O";
            List<BuildRIQueryDTO> filtered = new ArrayList<>();
            for(BuildRIQueryDTO entry : clonedList) {
                if("O".equals(entry.ID) || (entry.SN == null || !entry.SN.equals(cdsSampData.SN))) {
                    filtered.add(entry);
                }
            }
            clonedList = filtered;
        }
        for(BuildRIQueryDTO record: list){
            if("O".equals(record.ID)) {
                record.ID = "N";
            }
        }
        return clonedList;
    }

    private List<BuildProcessIPQueryDTO> trimDoubleDippingForIPQuery(List<BuildProcessIPQueryDTO> list) {
        List<BuildProcessIPQueryDTO> clonedList = new ArrayList<>(list);

        for(BuildProcessIPQueryDTO cdsSampData: list){
            if(!"N".equals(cdsSampData.ID)
                    || cdsSampData.SN == null
                    || cdsSampData.SN == 0L) {
                continue;
            }
            cdsSampData.ID = "O";
            List<BuildProcessIPQueryDTO> filtered = new ArrayList<>();
            for(BuildProcessIPQueryDTO entry : clonedList) {
                if("O".equals(entry.ID) || (entry.SN == null || !entry.SN.equals(cdsSampData.SN))) {
                    filtered.add(entry);
                }
            }
            clonedList = filtered;
        }
        for(BuildProcessIPQueryDTO record: list){
            if("O".equals(record.ID)) {
                record.ID = "N";
            }
        }
        return clonedList;
    }

    private void updateProcessIP(TDirection changeDir,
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
                                 boolean saveLog,
                                 AgentInfoDTO agentInfo) {
        StringBuilder message = new StringBuilder()
                .append("Changing Current Level for PN: ").append(partNumber)
                .append(", Operation Code: ").append(operCode)
                .append(" to ").append(currentLevel);
        if(stop) {
            message.append(" Discontinue");
        }
        message.append(" Last IPSN: ").append(ipsn);
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message.toString(), logs, saveLog);

        StringBuilder recDetailStr = new StringBuilder()
                .append("Business Unit: ").append(businessUnit)
                .append(" Record Key: Part Number = ").append(partNumber)
                .append(" Operation Code =  ").append(operCode)
                .append(" CURR LEVEL = ").append(currentLevel)
                .append(" PlanCode = ").append(planCode);

        try {
            Date now = dateUtils.getCurrentUTCDate();
            IpSampLevel ipSampLevel = inspectionDAO.getIpSampLevel(ipMasterPk, planCode, businessUnit);
            if(isNull(ipSampLevel)) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Fail, updateProcessIP(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr,
                        logs, saveLog);
                return;
            }

            if(stop) {
                ipSampLevel.setDiscontinue("T");
            }
            ipSampLevel.setPrevLevel(ipSampLevel.getCurrLevel());
            ipSampLevel.setChangeId("system");
            ipSampLevel.setChangeDate(now);
            ipSampLevel.setChangeEvent(changeEvent);
            ipSampLevel.setCurrLvlRev(ipSampLevel.getCurrLvlRev() + 1);
            if(ipSampLevel.getCurrLevel() == null || ipSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        " Error : "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL  Is Null for " + recDetailStr,
                        logs, saveLog);
                return;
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
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateProcessIP Exception: " + ex.getMessage(),
                    logs, saveLog);
        }
    }

    private BigDecimal calcCritQty(List<Long> goodSns, String moduleType, String planCode, String businessUnit) {
        String tableName = moduleType+"_RESULT";
        String columnName = moduleType+"SN";
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SUM(CRIT_QTY) AS CRIT_QTY FROM (SELECT MIN(PASS_QTY + FAIL_QTY) AS CRIT_QTY FROM ")
                .append(tableName)
                .append(" WHERE ")
                .append(columnName)
                .append(" IN ( :goodSns ) AND (PLAN_CODE = :planCode) ")
                .append(" AND (BUSINESS_UNIT = :bu ) GROUP BY ")
                .append(columnName)
                .append(" ) A ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery<BigDecimal> query = session.createNativeQuery(sql.toString(), BigDecimal.class);
        query.setParameter("planCode", planCode);
        query.setParameter("bu", businessUnit);
        query.setParameter("goodSns", goodSns);
        BigDecimal value = query.uniqueResult();
        return value == null ? BigDecimal.ZERO : value;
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
        commonSubSql.append(" AND (RM.R_STATUS = 'A') AND (RM.BUSINESS_UNIT =:BU) ");

        List<BuildProcessRIQueryDTO> resultList = new ArrayList<>();
        resultList.addAll(this.getNonconformanceForRiZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));
        resultList.addAll(this.getBadRiRecordsForZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));
        resultList.addAll(this.getGoodRiRecordsForZ14And1916Sampling(sampleType, setupParameters, commonSubSql.toString()));

        resultList.forEach((element) -> {
            if(element.partNumber == null || element.partNumber.isEmpty()) {
                element.partNumber = setupParameters.riDfltKeyRelVal;
            }
            if(element.manufacturer == null || element.manufacturer.isEmpty()) {
                element.manufacturer = setupParameters.riDfltKeyRelVal;
            }
            if(element.supplier == null || element.supplier.isEmpty()) {
                element.supplier = setupParameters.riDfltKeyRelVal;
            }
            if(element.siteCode == null || element.siteCode.isEmpty()) {
                element.siteCode = setupParameters.riDfltKeyRelVal;
            }
            if(element.partFamily == null || element.partFamily.isEmpty()) {
                element.partFamily = setupParameters.riDfltKeyRelVal;
            }
        });

        return resultList;
    }

    private void updateProcessRI(TDirection changeDir,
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
            boolean saveLog,
            AgentInfoDTO agentInfo) {
        StringBuilder message = new StringBuilder()
                .append("Changing Current Level for PN: ").append(partNumber)
                .append(", Supplier:").append(supplier)
                .append(", Site Code:").append(siteCode)
                .append(", Manuf.:").append(manufacturer)
                .append(", Part Family:").append(partFamily)
                .append(" to ").append(currentLevel);
        if(stop) {
          message.append(" Discontinued");
        }
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message.toString(), logs, saveLog);

        StringBuilder recDetailStrBuild = new StringBuilder(500);
        recDetailStrBuild.append("Changing Current Level for Part Number = ").append(partNumber);
        if(!StringHelper.isNullorEmpty(partRev)) {
            recDetailStrBuild.append(" Part Revision = ").append(partRev);
        }
        recDetailStrBuild.append(" Supplier = ").append(supplier)
                .append(" Site Code = ").append(siteCode)
                .append(" Manufacturer = ").append(manufacturer)
                .append(" Part Family = ").append(partFamily)
                .append(" BusinessUnit = ").append(businessUnit)
                .append(" to ").append(currentLevel);

        try {
            Date changeDate = dateUtils.getCurrentUTCDate();
            RiSampLevel riSampLevel = receivingDAO.getRiSampLevel(riMasterPk, planCode, businessUnit);
            if(isNull(riSampLevel)) {
                addAgentLogDetails(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Fail, updateProcessRI(): Selecting Current Level RI_SAMP_LEVEL at -- " + recDetailStrBuild,
                        logs, saveLog);
                return;
            }
            if(stop) {
                riSampLevel.setDiscontinue("T");
            }
            riSampLevel.setPrevLevel(riSampLevel.getCurrLevel());
            riSampLevel.setChangeId("system");
            riSampLevel.setChangeDate(changeDate);
            riSampLevel.setChangeEvent(changeEvent);
            riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev() + 1);

            if(riSampLevel.getCurrLevel() == null || riSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- " + recDetailStrBuild,
                        logs, saveLog);
                return;
            }

            if(changeDir == TDirection.diRelax) {
                riSampLevel.setCurrLevel(currentLevel);
                riSampLevel.setChangeDirection(changeDir.getValue());
                riSampLevel.setChangeSource(TChangeSource.RI_CHANGE_SRC.getValue());
                riSampLevel.setChangeReason(TChangeReason.RI_GOOD_CHANGE.getValue());
            } else {
                riSampLevel.setCurrLevel(currentLevel);
                riSampLevel.setChangeDirection(changeDir.getValue());
                riSampLevel.setChangeSource(TChangeSource.NC_CHANGE_SRC.getValue());
                riSampLevel.setChangeReason(TChangeReason.NC_BAD_CHANGE.getValue());
            }

            saveOrUpdate(riSampLevel);
            RiSampLevelHist hist = new RiSampLevelHist();
            BeanUtils.copyProperties(riSampLevel, hist);
            saveOrUpdate(hist);

        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateProcessRI Exception: " + ex.getMessage(),
                    logs, saveLog);
        }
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
            if (sw.get((idx - 1 - i) % 5)) {
                badCount++;
            }
        }
        
        return (badCount >= 2);
    }

    private List<BuildRIQueryDTO> getNcListForRiMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                         Date GDate, Date BDate, SetupParameters setupParameters) {
        String businessUnitFilter;
        if(setupParameters.inMBU) {
            businessUnitFilter = this.addBusinessUnit("AND", setupParameters.businessUnit, "", false, true, null, setupParameters.mbu);
        } else {
            businessUnitFilter = " AND (BUSINESS_UNIT =:BU) ";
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
        query.append("SELECT DATE_COMPLETED as DC, RISN as SN,'RI' as MOD_LINK_FROM , 'B' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append("WHERE ").append(this.wcRiKeyRel(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append("AND (QTY_REJECTED <> 0) AND (INSP_ORIGIN = 'R') ")
                .append("AND (USED_IN_AUTO_SAMP = 'F') ")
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
            query.append(" AND (BUSINESS_UNIT =:BU) ");
        }

        query.fetchTypedResultList(BuildRIQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildRIQueryDTO> getGoodRiListForRiMovement(String PN, String SN, String SC, String MAN, String PFAM,
                                                            Date GDate, Date BDate, SetupParameters setupParameters) {
        SelectQuery<BuildRIQueryDTO> query = new SelectQuery<>();
        query.append("SELECT DATE_COMPLETED as DC, RISN as SN,'RI' as MOD_LINK_FROM , 'G' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append("WHERE ").append(this.wcRiKeyRel(setupParameters.riAutoSampKeyRel, setupParameters.siteIsManaged))
                .append("AND (QTY_REJECTED = 0) AND (INSP_ORIGIN = 'R') ")
                .append("AND (USED_IN_AUTO_SAMP = 'F') ")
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
            query.append(" AND (BUSINESS_UNIT =:BU) ");
        }

        query.fetchTypedResultList(BuildRIQueryDTO::new);
        return query.getTypedResultList();
    }

    private List<BuildRIQueryDTO> getRiListForMovement(String PN, String SN, String SC, String MAN, String PFAM,
            Date GDate, Date BDate, SetupParameters setupParameters) {
        List<BuildRIQueryDTO> resultList = new ArrayList<>();

        resultList.addAll(this.getNcListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));
        resultList.addAll(this.getGoodRiListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));
        resultList.addAll(this.getBadRiListForRiMovement(PN, SN, SC, MAN, PFAM, GDate, BDate, setupParameters));

        return resultList;
    }

    private void updateRI(TDirection changeDir, String partNumber, String partRev, String supplier, String siteCode, String manufacturer,
            String partFamily, Date changeDate, Long riMasterPk, String planCode, String businessUnit, List<String> autoLevelList,
            Long logId, List<AgentLogDTO> logs, boolean saveLog, AgentInfoDTO agentInfo) {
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
        addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);
        RiSampLevel sampLevel = receivingDAO.getRiSampLevel(riMasterPk, planCode, businessUnit);

        StringBuilder recDetailStrBuild = new StringBuilder(500);
        recDetailStrBuild.append("Part Number = ");
        recDetailStrBuild.append(partNumber);
        if(!StringHelper.isNullorEmpty(partRev)) {
            recDetailStrBuild.append(" Part Revision = ").append(partRev);
        }
        recDetailStrBuild.append(" Supplier = ").append(supplier)
                .append(" Site Code = ").append(siteCode)
                .append(" Manufacturer = ").append(manufacturer)
                .append(" Part Family = ").append(partFamily)
                .append(" BusinessUnit = ").append(businessUnit);

        if (isNull(sampLevel)) {
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Fail, updateRI(): Selecting Current Level RI_SAMP_LEVEL at -- " + recDetailStrBuild,
                    logs, saveLog);
            return;
        }

        try {
            RiSampLevel riSampLevel = new RiSampLevel();
            BeanUtils.copyProperties(sampLevel, riSampLevel);
            if(!"A".equals(riSampLevel.getrStatus())) {
                return;
            }
            riSampLevel.setPrevLevel(riSampLevel.getCurrLevel());
            riSampLevel.setChangeId("system");
            riSampLevel.setChangeDate(changeDate);
            riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev() + 1);

            if(riSampLevel.getCurrLevel() == null || riSampLevel.getCurrLevel().isEmpty()) {
                addAgentLogDetails(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- " + recDetailStrBuild,
                        logs, saveLog);
                return;
            }
            int index = autoLevelList.indexOf(riSampLevel.getCurrLevel());
            if(index == -1) {
                addAgentLogDetails(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error : CURRENT LEVEL Information not found in Table G_AUTO_LEVEL -- " + recDetailStrBuild,
                        logs, saveLog);
                return;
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
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.updateRI : " + ex.getMessage(),
                    logs, saveLog);
        }
    }

    private String addBusinessUnit(String operand,
                                   String businessUnit,
                                   String tablePrefix,
                                   boolean useMaster,
                                   boolean includeChildBU,
                                   String fieldName,
                                   String mbu){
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

    /* Level 4 Methods */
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
            childs.forEach(bu -> {
                inList.add("'"+bu+"'");
            });
        }
        if(useMaster && mbu != null) {
            inList.add("'"+mbu+"'");
        }
        if(!inList.isEmpty()) {
            result = sqlOperator + " ( " + busiessUnitColumnName + " IN ( "+ String.join(" , ", inList) +" ) ) ";
        }
        return result;
    }
}
