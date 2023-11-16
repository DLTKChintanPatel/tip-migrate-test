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
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import jakarta.persistence.TemporalType;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import com.tiptech.tipqadatamodel.util.StringHelper;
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

    @Autowired
    private AgentLog agentLog;

    private final Long DFLT_DAYS = 730L;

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
    public void addAgentLogDetails(AgentInfoDTO agentInfo, long logId,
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

    public void setParamter(NativeQuery query, String sql, String parameterName, Object parameterValue) {
        if (sql.contains(":"+parameterName)) {
            query.setParameter(parameterName, parameterValue);
        }
    }

    public void setDateParameter(NativeQuery query, String sql, String parameterName, Date parameterValue) {
        if (sql.contains(":"+parameterName)) {
            query.setParameter(parameterName, parameterValue, TemporalType.DATE);
        }
    }

    public Long convertToLong(Object object) {
        return convertToLong(object, null);
    }

    public Long convertToLong(Object object, Long defaultValue) {
        if(object == null) {
            return defaultValue;
        }
        Long result = null;
        try {
            result = Long.valueOf(String.valueOf(object));
        } catch (Exception ex) {
            if(defaultValue != null) {
                result = defaultValue;
            } else {
                throw ex;
            }
        }
        return result;
    }

    public BigDecimal convertToBigDecimal(Object object) {
        return convertToBigDecimal(object, null);
    }

    public BigDecimal convertToBigDecimal(Object object, BigDecimal defaultValue) {
        if(object == null) {
            return defaultValue;
        }
        BigDecimal result = null;
        try {
            result = new BigDecimal(String.valueOf(object));
        } catch (Exception ex) {
            if(defaultValue != null) {
                result = defaultValue;
            } else {
                throw ex;
            }
        }
        return result;
    }

    public QueryClass PopulateTmpTable(QueryClass queryClass) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(queryClass.SQL.toString());
        queryClass.setQueryParameter(query);
        queryClass.result = query.list();
        return queryClass;
    }

    public void QueryClassExecuteUpdate(QueryClass queryClass) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(queryClass.SQL.toString());
        queryClass.setQueryParameter(query);
        query.executeUpdate();
    }

    class Pair<K,V>
    {
        private K key;
        private V value;

        public Pair() {

        }

        public Pair(K a, V b) {
            key = a;
            value = b;
        }

        public K getKey(){
            return key;
        }

        public V getValue(){
            return value;
        }
    }

    /* Query Class */

    public class QueryClass {
        public StringBuilder SQL;
        public List<Pair<String, Object>> parameters;
        public List<Pair<String, Date>> dateParameters;
        public List<Object[]> result;

        QueryClass() {
            SQL = new StringBuilder();
            parameters = new ArrayList<>();
            dateParameters = new ArrayList<>();
            result = new ArrayList<>();
        }

        public int findIndexOfParams(String name) {
            int index = -1;
            for(int i=0;i<parameters.size();i++) {
                if(parameters.get(i).getKey() == null ? name == null : parameters.get(i).getKey().equals(name)) {
                    index = i;
                }
            }
            return index;
        }

        public int findIndexOfDateParams(String name) {
            int index = -1;
            for(int i=0;i<dateParameters.size();i++) {
                if(dateParameters.get(i).getKey() == null ? name == null : dateParameters.get(i).getKey().equals(name)) {
                    index = i;
                }
            }
            return index;
        }

        public QueryClass addParameter(String name, Object value) {
            int index = findIndexOfParams(name);
            if(index == -1){
                parameters.add(new Pair<>(name, value));
            } else {
                parameters.set(index, new Pair<>(name, value));
            }
            return this;
        }

        public QueryClass addDateParameter(String name, Date value) {
            int index = findIndexOfDateParams(name);
            if(index == -1){
                dateParameters.add(new Pair<>(name, value));
            } else {
                dateParameters.set(index, new Pair<>(name, value));
            }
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

        public void clear(){
            SQL = new StringBuilder();
            parameters = new ArrayList<>();
            dateParameters = new ArrayList<>();
            result = new ArrayList<>();
        }
    }

    /* Global Parameters */
    // make sure no long value of this class is null
    public class SetupParameters {
        public String riDfltKeyRelVal;
        public String riSubstPartRev;
        private String riIgnorePartRev;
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

        public RI_AUTO_SAMP_RELATION riAutoSampKeyRel;

        public List<String> autoLevelList;
        public long logId;
        public boolean saveLog;
        public List<AgentLogDTO> logs;

        public String businessUnit;
        public String mbu;
        public boolean siteIsManaged;
        public boolean inMBU;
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
        ExecuteSamplingProcess(setupParameters, agentInfo);
    }
    /**
     * Process sampling
     * can be invoked from outside of background process scope
     * no log will be saved in DB but will be shown in logger
     * @param businessUnit logged in user's current business unit
     */
    public void processAutoSampling(String businessUnit) {
        SetupParameters setupParameters = new SetupParameters();
        setupParameters.businessUnit = businessUnit;
        setupParameters.saveLog = false;
        setupParameters.logId = 0L;
        setupParameters.logs = new ArrayList<>();
        ExecuteSamplingProcess(setupParameters, null);
    }

    public void ExecuteSamplingProcess(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        IpSetup ipSetup = new IpSetup();
        RiSetup riSetup = new RiSetup();
        try {
            ipSetup = GetSetUpParametersIP(setupParameters);
        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.GetSetUpParametersIP Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }
        try {
            riSetup = GetSetUpParametersRI(setupParameters);
        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.GetSetUpParametersRI Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }
        GBusinessUnit gBusinessUnit = null;
        try {
            gBusinessUnit = getGBusinessUnit(setupParameters.businessUnit);
        } catch (Exception ex) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.getGBusinessUnit Exception: " + ex.getMessage(),
                    setupParameters.logs, setupParameters.saveLog);
            throw ex;
        }
        if(gBusinessUnit == null) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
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

        ExecuteAutoSamp(setupParameters, agentInfo);
        ExecuteZ14Samp(setupParameters, agentInfo);
        Execute1916Samp(setupParameters, agentInfo);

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

    public GBusinessUnit getGBusinessUnit(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GBusinessUnit> criteria = builder.createQuery(GBusinessUnit.class);
        Root<GBusinessUnit> root = criteria.from(GBusinessUnit.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])
                        )
                );
        List<GBusinessUnit> gBusinessUnitList = session.createQuery(criteria).list();
        GBusinessUnit gBusinessUnit = null;
        if(gBusinessUnitList != null && !gBusinessUnitList.isEmpty()) {
            gBusinessUnit = gBusinessUnitList.get(0);
        }
        return gBusinessUnit;
    }

    /* Level 1 methods */
    public IpSetup GetSetUpParametersIP(SetupParameters setupParameters){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM IP_SETUP A" );
        sb.append( " WHERE A.IPSETUP_SN = " );
        sb.append( " (SELECT MAX(B.IPSETUP_SN) " );
        sb.append( "  FROM IP_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( IpSetup.class );
        query.setParameter( "BUSINESS_UNIT", setupParameters.businessUnit );

        IpSetup ipSetup = (IpSetup) query.uniqueResult();
        if(ipSetup != null) {
            setupParameters.ipIpSetupSn = ipSetup.getIpsetupSn();
            setupParameters.ipDayOverrideTight = convertToLong(ipSetup.getDayOverrideTight(), 0L);
            setupParameters.ipIpGoodDays = convertToLong(ipSetup.getIpGoodDays(), 0L);
            if(setupParameters.ipIpGoodDays < 1) {
                setupParameters.ipIpGoodDays = DFLT_DAYS;
            }
            setupParameters.ipIpGoodRcpts = convertToLong(ipSetup.getIpGoodRcpts(), 0L);
            setupParameters.ipScrBadDays = convertToLong(ipSetup.getIpScrapDays(), 0L);
            if(setupParameters.ipScrBadDays < 1) {
                setupParameters.ipScrBadDays = DFLT_DAYS;
            }
            setupParameters.ipScrBadQty = convertToLong(ipSetup.getIpScrapRcpts(), 0L);
            setupParameters.ipNcBadDays = convertToLong(ipSetup.getNcBadDays(), 0L);
            if(setupParameters.ipNcBadDays < 1) {
                setupParameters.ipNcBadDays = DFLT_DAYS;
            }
            setupParameters.ip1916GoodDays = convertToLong(ipSetup.getIpGoodDays1916(), 0L);
            if(setupParameters.ip1916GoodDays < 1) {
                setupParameters.ip1916GoodDays = DFLT_DAYS;
            }
            setupParameters.ip1916BadDays = convertToLong(ipSetup.getIpBadDays1916(), 0L);
            if(setupParameters.ip1916BadDays < 1) {
                setupParameters.ip1916BadDays = DFLT_DAYS;
            }
            setupParameters.ipNcBadQty = convertToLong(ipSetup.getNcBadQty(), 0L);
            setupParameters.z14NumStopSamp = convertToLong(ipSetup.getZ14NumStopSamp(), 0L);
            setupParameters.z14StopSamp = ipSetup.getZ14StopSampling();
        }
        return ipSetup;
    }

    public RiSetup GetSetUpParametersRI(SetupParameters setupParameters){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM RI_SETUP A" );
        sb.append( " WHERE A.RISETUP_SN = " );
        sb.append( " (SELECT MAX(B.RISETUP_SN) " );
        sb.append( "  FROM RI_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiSetup.class );
        query.setParameter( "BUSINESS_UNIT", setupParameters.businessUnit );

        RiSetup riSetup = (RiSetup) query.uniqueResult();
        if(riSetup != null) {
            setupParameters.riRiSetupSn = convertToLong(riSetup.getRisetupSn(), 0L);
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
            setupParameters.riZ14NumStopSamp = convertToLong(riSetup.getZ14NumStopSamp(), 0L);
            setupParameters.riAutoSampExcludePn = riSetup.getExcludePn();
            setupParameters.riSubstPartRev = riSetup.getSubstPartRev();
            setupParameters.riIgnorePartRev = riSetup.getIgnorePartRev();
            setupParameters.riDfltKeyRelVal = riSetup.getDfltKeyRelVal();
            setupParameters.riAllowAllNcSamp = "T".equals(riSetup.getAllowAllNcSamp());

            setupParameters.riRiGoodDays = convertToLong(riSetup.getRiGoodDays(), 0L);
            setupParameters.ri1916GoodDays = convertToLong(riSetup.getRiGoodDays1916(), 0L);
            if(setupParameters.ri1916GoodDays < 1) {
                setupParameters.ri1916GoodDays = DFLT_DAYS;
            }
            setupParameters.ri1916BadDays = convertToLong(riSetup.getRiBadDays1916(), 0L);
            if(setupParameters.ri1916BadDays < 1) {
                setupParameters.ri1916BadDays = DFLT_DAYS;
            }
            setupParameters.riNcBadDays = convertToLong(riSetup.getNcBadDays(), 0L);
            if(setupParameters.riNcBadDays < 1) {
                setupParameters.riNcBadDays = DFLT_DAYS;
            }

            setupParameters.riDayOverrideTight = convertToLong(riSetup.getDayOverrideTight(), 0L);
            setupParameters.riRiGoodRcpts = convertToLong(riSetup.getRiGoodRcpts(), 0L);
            setupParameters.riNcBadQty = convertToLong(riSetup.getNcBadQty(), 0L);
        }
        return riSetup;
    }

    public List<String> getAutoLevelStringList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT AUTO_LEVEL, AUTO_LEVEL_ORDER FROM G_AUTO_LEVEL"
                + " WHERE (AUTO_LEVEL IS NOT NULL)"
                + " AND (TIP_DEFAULT = 'F')"
                + " AND (BUSINESS_UNIT =:BU)"
                + " ORDER BY AUTO_LEVEL_ORDER DESC ");
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameter( "BU", businessUnit );
        List<Object[]> list = query.list();
        List<String> result = new ArrayList<>();
        if(list != null) {
            for(Object[] element: list) {
                if(element != null) {
                    result.add(String.valueOf(element[0]));
                }
            }
        }
        return result;
    }

    public void ExecuteAutoSamp(SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            setupParameters.autoLevelList = getAutoLevelStringList(setupParameters.businessUnit);
            QueryClass slNonConform = new QueryClass();
            QueryClass slGoodIP = new QueryClass();
            QueryClass slGoodIPwTight = new QueryClass();
            QueryClass slScrapIP = new QueryClass();
            BuildIPQuery(slNonConform, slGoodIP, slGoodIPwTight, slScrapIP, setupParameters);
            try {
                IPAdjustments(setupParameters, slNonConform, slGoodIP, slGoodIPwTight, slScrapIP, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.IPAdjustments Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                RIMovement(setupParameters, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.RIMovement Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ExecuteAutoSamp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    public void ExecuteZ14Samp (SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            try {
                ProcessIPZ14(setupParameters, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ProcessIPZ14 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                ProcessRIZ14(setupParameters, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ProcessRIZ14 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ExecuteZ14Samp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    public void Execute1916Samp (SetupParameters setupParameters, AgentInfoDTO agentInfo) {
        try {
            try {
                ProcessIP1916(setupParameters, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ProcessIP1916 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
            try {
                ProcessRI1916(setupParameters, agentInfo);
            } catch (Exception ex) {
                addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.ProcessRI1916 Exception: " + ex.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
            }
        } catch (Exception e) {
            addAgentLogDetails(agentInfo, setupParameters.logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "AutoSamplingDAO.Execute1916Samp Exception: " + e.getMessage(),
                            setupParameters.logs, setupParameters.saveLog);
        }
    }

    /* All Auxilary DTO For Level 2*/
    public class RIMovementResultDTO {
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
        RIMovementResultDTO() {}
        RIMovementResultDTO(Object[] element) {
            partNumber = String.valueOf(element[0]);
            supplier = String.valueOf(element[1]);
            siteCode = String.valueOf(element[2]);
            manufacturer = String.valueOf(element[3]);
            partFamily = String.valueOf(element[4]);
            riMasterPk = convertToLong(element[5]);
            useAsSamp = String.valueOf(element[6]);
            planCode = String.valueOf(element[7]);
            changeDate = (Date) (element[8]);
            changeDirection = String.valueOf(element[9]);
        }
    }

    public class BuildRIQueryDTO {
        public Date DC;
        public Long SN;
        public String ModLinkFrom;
        public String ID;
        public String businessUnit;
        BuildRIQueryDTO(){}
        BuildRIQueryDTO(Object[] element) {
            DC = element[0] == null ? null : (Date) element[0];
            SN = convertToLong(element[1]);
            ModLinkFrom = String.valueOf(element[2]);
            ID = String.valueOf(element[3]);
            businessUnit = String.valueOf(element[4]);
        }
    }

    public class BuildIPQueryDTO {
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
        BuildIPQueryDTO(){}
        BuildIPQueryDTO(Object[] element) {
            ipsn = convertToLong(element[0]);
            partNumber = String.valueOf(element[1]);
            operationCode = String.valueOf(element[2]);
            qtyScrap = convertToBigDecimal(element[3]);
            dateCompleted = element[4] == null ? null : (Date) element[4];
            ID = String.valueOf(element[5]);
            ipStartDate = element[6] == null ? null : (Date) element[6];
            ncStartDate = element[7] == null ? null : (Date) element[7];
            scrStartDate = element[8] == null ? null : (Date) element[8];
            businessUnit = String.valueOf(element[9]);
            planCode = String.valueOf(element[10]);
            ipMasterPk = convertToLong(element[11]);
        }
    }

    public class BuildProcessIPQueryDTO {
        public Long SN;
        public String partNumber;
        public String operationCode;
        public Date dateCompleted;
        public String ID;
        public String currLevel;
        public String businessUnit;
        public String planCode;
        public long ipMasterPk;

        BuildProcessIPQueryDTO(){}
        BuildProcessIPQueryDTO(Object[] element) {
            SN = convertToLong(element[0]);
            partNumber = String.valueOf(element[1]);
            operationCode = String.valueOf(element[2]);
            dateCompleted = element[3] == null ? null : (Date) element[3];
            ID = String.valueOf(element[4]);
            currLevel = String.valueOf(element[5]);
            businessUnit = String.valueOf(element[6]);
            planCode = String.valueOf(element[7]);
            ipMasterPk = convertToLong(element[8]);
        }
    }

    public class BuildProcessRIQueryDTO {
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

        BuildProcessRIQueryDTO(){}
        BuildProcessRIQueryDTO(Object[] element) {
            SN = convertToLong(element[0]);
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
            riMasterPk = convertToLong(element[14]);
        }
    }

    /* Level 2 Methods */
    public void BuildIPQuery(QueryClass slNonConform,
            QueryClass slGoodIP,
            QueryClass slGoodIPwTight,
            QueryClass slScrapIP,
            SetupParameters setupParameters) {
        // parameters: BU, TightDate
        slNonConform.append(" SELECT nc.MOD_LINK_SN AS IPSN, nc.NC_PN AS PART_NUMBER, nc.OPERATION_CODE, '1' AS QTY_SCRAP, nc.NC_DATE_CREAT AS DATE_COMPLETED, 'N' as ID,");
        slNonConform.append(" IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, nc.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK");
        slNonConform.append(" FROM NONCONFORM nc INNER JOIN IP_MASTER IPM ON  ");

        slNonConform.append(" (nc.NC_PN = IPM.PART_NUMBER) AND (nc.OPERATION_CODE = IPM.OPERATION_CODE) ");
        slNonConform.append(" AND (nc.MOD_LINK_SN NOT IN (SELECT IPSN FROM IP_SAMP_LEVEL_HIST WHERE (IPSN = nc.MOD_LINK_SN) ");
        slNonConform.append(" AND (USE_AS_SAMP ='T') AND BUSINESS_UNIT = NC.BUSINESS_UNIT)) ");  //JPC ATS#5426 //JPC 3/23/06 ATS#13610 BU = NC.BU
        slNonConform.append("  INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK ");
        slNonConform.append("  AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT)");
        slNonConform.append(" AND (nc.NC_DATE_CREAT >= IPS.NC_START_DATE) ");
        slNonConform.append(" AND (nc.NC_STATUS <> 'VD') AND (nc.MOD_LINK_FROM = 'IP') ");
        slNonConform.append(" AND (IPM.R_STATUS = 'A') ");
        slNonConform.append(" AND (IPS.BUSINESS_UNIT =:BU) ");

        if(setupParameters.inMBU) {
            slNonConform.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "nc.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slNonConform.append(" AND (IPS.BUSINESS_UNIT = nc.BUSINESS_UNIT) ");
        }
        slNonConform.append(" AND (IPS.USE_AS_SAMP = 'T') ");  //JPC ATS#5426
        slNonConform.append(" AND (IPS.PLAN_CODE = 'AUTO') ");


        slGoodIP.append(" SELECT ip.IPSN, ip.PART_NUMBER, ip.OPERATION_CODE, ip.QTY_SCRAP, ip.DATE_COMPLETED, 'I' as ID, ");
        slGoodIP.append(" IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK");
        slGoodIP.append(" FROM IP_RECORD ip INNER JOIN IP_MASTER IPM ON ");
        slGoodIP.append("  (ip.PART_NUMBER = IPM.PART_NUMBER) AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) AND  ");
        slGoodIP.append(" (ip.IPSN NOT IN (SELECT IPSN FROM IP_SAMP_LEVEL_HIST WHERE (IPSN = ip.ipsn)  ");
        slGoodIP.append(" AND (USE_AS_SAMP = 'T') AND BUSINESS_UNIT = IP.BUSINESS_UNIT)) ");   //JPC ATS#5426 //JPC 3/23/06 ATS#13610 BU = NC.BU
        slGoodIP.append("  INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK  ");
        slGoodIP.append(" AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT)");
        slGoodIP.append(" AND ((ip.QTY_SCRAP = 0) or (ip.QTY_SCRAP is null))  ");
        slGoodIP.append("  AND (ip.DATE_COMPLETED >= IP_START_DATE) ");
        slGoodIP.append("  AND (IPM.R_STATUS = 'A')");
        slGoodIP.append(" AND (IPS.USE_AS_SAMP = 'T')"); //JPC ATS#5426
        slGoodIP.append(" AND (IPS.PLAN_CODE = 'AUTO') ");
        slGoodIP.append(" AND (IPS.BUSINESS_UNIT =:BU) ");

        if(setupParameters.inMBU) {
            slGoodIP.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "ip.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slGoodIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }



        slGoodIPwTight.append(" SELECT ip.IPSN, ip.PART_NUMBER, ip.OPERATION_CODE, ip.QTY_SCRAP, ip.DATE_COMPLETED, 'I' as ID,  ");
        slGoodIPwTight.append(" IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK ");
        slGoodIPwTight.append(" FROM IP_RECORD ip INNER JOIN IP_MASTER IPM ON  ");
        slGoodIPwTight.append("  (ip.PART_NUMBER = IPM.PART_NUMBER) AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) AND   ");
        slGoodIPwTight.append(" (ip.IPSN NOT IN (SELECT IPSN FROM IP_SAMP_LEVEL_HIST WHERE (IPSN = ip.ipsn)   ");
        slGoodIPwTight.append(" AND (USE_AS_SAMP = 'T') AND BUSINESS_UNIT = IP.BUSINESS_UNIT))   ");
        slGoodIPwTight.append("  INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK   ");
        slGoodIPwTight.append(" AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT) ");
        slGoodIPwTight.append(" AND ((ip.QTY_SCRAP = 0) or (ip.QTY_SCRAP is null))   ");
        slGoodIPwTight.append("  WHERE (ip.DATE_COMPLETED > (SELECT MAX(CHANGE_DATE)  ");
        slGoodIPwTight.append(" FROM IP_SAMP_LEVEL_HIST ISH  ");
        slGoodIPwTight.append(" INNER JOIN IP_MASTER IM ON ISH.IP_MASTER_PK  = IM.IP_MASTER_PK  ");
        slGoodIPwTight.append(" WHERE (CHANGE_DIRECTION = 'T')   ");
        slGoodIPwTight.append(" AND (CHANGE_DATE IS NOT NULL)  ");
        slGoodIPwTight.append(" AND (IM.PART_NUMBER = ip.PART_NUMBER)  ");
        slGoodIPwTight.append(" AND (IM.OPERATION_CODE = ip.OPERATION_CODE)  ");
        slGoodIPwTight.append(" AND (ISH.USE_AS_SAMP = 'T')  ");
        slGoodIPwTight.append(" AND (ISH.PLAN_CODE = 'AUTO')  ");
        slGoodIPwTight.append(" HAVING MAX(ISH.CHANGE_DATE) < :TightDate))  ");
        slGoodIPwTight.append(" AND (IPS.R_STATUS = 'A')  ");
        slGoodIPwTight.append(" AND (IPS.USE_AS_SAMP = 'T')  "); //JPC ATS#5426
        slGoodIPwTight.append(" AND (IPS.PLAN_CODE = 'AUTO')  ");
        slGoodIPwTight.append(" AND (IPS.BUSINESS_UNIT =:BU)  ");

        if(setupParameters.inMBU) {
            slGoodIPwTight.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "ip.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slGoodIPwTight.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }



        slScrapIP.append(" SELECT ip.ipsn, ip.part_number, ip.operation_code, ip.qty_scrap, ip.date_completed, 'S' as id,");
        slScrapIP.append(" IPS.IP_START_DATE, IPS.NC_START_DATE, IPS.SCR_START_DATE, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK");
        slScrapIP.append(" FROM IP_RECORD ip INNER JOIN IP_MASTER IPM ON ");
        slScrapIP.append("  (ip.PART_NUMBER = IPM.PART_NUMBER) AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) AND  ");
        slScrapIP.append(" (ip.IPSN NOT IN (SELECT IPSN FROM IP_SAMP_LEVEL_HIST WHERE (IPSN = ip.ipsn)  ");
        slScrapIP.append(" AND (USE_AS_SAMP = 'T') AND BUSINESS_UNIT = IP.BUSINESS_UNIT))  ");
        slScrapIP.append("  INNER JOIN IP_SAMP_LEVEL IPS ON IPM.IP_MASTER_PK = IPS.IP_MASTER_PK  ");
        slScrapIP.append(" AND (IPM.BUSINESS_UNIT = IPS.BUSINESS_UNIT)");
        slScrapIP.append(" AND (ip.QTY_SCRAP > 0)  ");
        slScrapIP.append(" AND (ip.date_completed >= ips.scr_start_date)");
        slScrapIP.append(" AND (IPS.r_status = 'A') ");
        slScrapIP.append(" AND (IPS.USE_AS_SAMP = 'T') ");//JPC ATS#5426
        slScrapIP.append(" AND (IPS.PLAN_CODE = 'AUTO') ");
        slScrapIP.append(" AND (IPS.Business_Unit =:BU) ");

        if(setupParameters.inMBU) {
            slScrapIP.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "ip.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slScrapIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }
    }

    public void IPAdjustments(SetupParameters setupParameters,
            QueryClass slNonConform,
            QueryClass slGoodIP,
            QueryClass slGoodIPwTight,
            QueryClass slScrapIP, AgentInfoDTO agentInfo) throws SQLException {
        Date now = dateUtils.getCurrentUTCDate();
        GetIPNCRecords(slNonConform, setupParameters.businessUnit);
        GetIPRecords(setupParameters.ipDayOverrideTight,
                setupParameters.businessUnit,
                slGoodIPwTight,
                slGoodIP,
                slScrapIP);
        List<BuildIPQueryDTO> ipQueryList = new ArrayList<>();
        slNonConform.result.forEach(element -> {
            ipQueryList.add(new BuildIPQueryDTO(element));
        });
        slGoodIPwTight.result.forEach(element -> {
            ipQueryList.add(new BuildIPQueryDTO(element));
        });
        slGoodIP.result.forEach(element -> {
            ipQueryList.add(new BuildIPQueryDTO(element));
        });
        slScrapIP.result.forEach(element -> {
            ipQueryList.add(new BuildIPQueryDTO(element));
        });

        int recordIdx;
        for(recordIdx = 0; recordIdx < ipQueryList.size(); recordIdx++) {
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

            for(; recordIdx < ipQueryList.size(); recordIdx++) {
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
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sGood,
                                        nextIPDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpIPStartDate = nextIPDate;
                                nextIPDate = null;
                            } else {
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sGood,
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
                            UpdateIP(TDirection.diRelax,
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
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sSCR,
                                        nextScrDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpSCRStartDate = nextScrDate;
                                nextScrDate = null;
                            } else {
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sSCR,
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
                            UpdateIP(TDirection.diTighten,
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
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sNC,
                                        nextNCDate,
                                        ipMasterPk,
                                        planCode,
                                        setupParameters.businessUnit);
                                tmpNCStartDate = nextNCDate;
                                nextNCDate = null;
                            } else {
                                IPUpdateStartDate(IP_UPDATE_SAMP_DATE.sNC,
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
                            UpdateIP(TDirection.diTighten,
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
                    String recDetail = "BusinessUnit: " + setupParameters.businessUnit
                            + " Record Key: Part Number = " + tmpPartNum
                            + " Operation Code = " + tmpOpCode;
                    addAgentLogDetails(agentInfo, setupParameters.logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "AutoSamplingDAO.IPAdjustment Exception: " + e.getMessage() + recDetail,
                        setupParameters.logs, setupParameters.saveLog);
                }
            }
        }
    }

    private BigDecimal getMaxFailQty(BigDecimal critQty,
            String currentLevel,
            String sampleType,
            String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        String sql = "SELECT MAX_FAIL_QTY FROM G_MIN_SAMPLE WHERE LOW_SAMPLE_QTY <= "
                + ":critQty AND HIGH_SAMPLE_QTY >= :critQty "
                + " AND AQL = (SELECT AQL FROM G_AUTO_LEVEL "
                + " WHERE PLAN_CODE = :currentLevel AND SAMPLE_TYPE = :sampleType "
                + " AND BUSINESS_UNIT = :businessUnit ) ";
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("critQty", critQty);
        query.setParameter("currentLevel", currentLevel);
        query.setParameter("sampleType", sampleType);
        query.setParameter("businessUnit", businessUnit);
        BigDecimal value = (BigDecimal) query.uniqueResult();
        return value;
    }

    public void ProcessRIZ14(SetupParameters setupParameters, AgentInfoDTO agentInfo) throws SQLException {

        QueryClass qTemp = new QueryClass();
        BuildProcessRIQuery("Z14",
                qTemp,
                setupParameters.srNcStatusRate,
                setupParameters.riAutoSampKeyRel,
                setupParameters.riAllowAllNcSamp,
                setupParameters.riAutoSampExcludePn,
                setupParameters.siteIsManaged,
                setupParameters);
        if("T".equals(setupParameters.riIgnorePartRev)) {
            qTemp.addParameter("DFLT_PR", setupParameters.riSubstPartRev);
        }

        qTemp.addParameter("BU", setupParameters.businessUnit);
        qTemp.addParameter("MBU", setupParameters.mbu);

        PopulateTmpTable(qTemp);

        List<BuildProcessRIQueryDTO> riQueryResultList = new ArrayList<>();

        qTemp.result.forEach((element) -> {
            BuildProcessRIQueryDTO dto = new BuildProcessRIQueryDTO(element);
            if(dto.partNumber == null || dto.partNumber.isEmpty()) {
                dto.partNumber = setupParameters.riDfltKeyRelVal;
            }
            if(dto.manufacturer == null || dto.manufacturer.isEmpty()) {
                dto.manufacturer = setupParameters.riDfltKeyRelVal;
            }
            if(dto.supplier == null || dto.supplier.isEmpty()) {
                dto.supplier = setupParameters.riDfltKeyRelVal;
            }
            if(dto.siteCode == null || dto.siteCode.isEmpty()) {
                dto.siteCode = setupParameters.riDfltKeyRelVal;
            }
            if(dto.partFamily == null || dto.partFamily.isEmpty()) {
                dto.partFamily = setupParameters.riDfltKeyRelVal;
            }
            riQueryResultList.add(dto);
        });
        List<BuildProcessRIQueryDTO> riQueryResultCloneList = TrimDoubleDippingForRIProcessQuery(riQueryResultList);

        int recordIdx;
        for(recordIdx = 0; recordIdx<riQueryResultList.size(); recordIdx++){
            Date ChangeEvent = null;
            String tmpPartNum = "";
            String tmpSupplier = "";
            String tmpSiteCode = "";
            String tmpMan = "";
            String tmpPFAM = "";
            Long RiMasterPk = null;
            String PlanCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodRISNs = "";
            List<Long> GoodRISNList = new ArrayList<>();
            tmpPartNum = riQueryResultList.get(recordIdx).partNumber;
            tmpSupplier = riQueryResultList.get(recordIdx).supplier;
            tmpSiteCode = riQueryResultList.get(recordIdx).siteCode;
            tmpMan = riQueryResultList.get(recordIdx).manufacturer;
            tmpPFAM = riQueryResultList.get(recordIdx).partFamily;

            List<Boolean> slidingWindow = new ArrayList<>();
            for(int i=0;i<riQueryResultList.size()+6;i++) {
                slidingWindow.add(Boolean.FALSE);
            }

            for(; recordIdx<riQueryResultList.size(); recordIdx++) {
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
                        UpdateProcessRI(TDirection.diTighten,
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
                                critQty = critQty.add(CalcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                GoodRISNList.clear();
                                GoodRISNs = String.valueOf(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10) {
                                critQty = critQty.add(CalcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                BigDecimal maxFailQty = getMaxFailQty(critQty,
                                        "Z14N", "Z1.4", setupParameters.businessUnit);
                                if(maxFailQty != null && maxFailQty.intValue() < 999) {
                                    ChangeEvent = tblResults.sourceDate;
                                    CurrentLevel = "Z14R";
                                    UpdateProcessRI(TDirection.diRelax,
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
                                    bad = 0;
                                }
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodRISNs = "";
                            GoodRISNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(Check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "Z14T";
                                UpdateProcessRI(TDirection.diTighten,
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
                                for(int i=0;i<slidingWindow.size();i++) {
                                    slidingWindow.set(i, Boolean.FALSE);
                                }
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
                            UpdateProcessRI(TDirection.diRelax,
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
                                UpdateProcessRI(TDirection.diTighten,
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
                    String recDetail = "BusinessUnit: " + setupParameters.businessUnit
                            + " Record Key: Part Number = " + tmpPartNum
                            + " Supplier = " + tmpSupplier
                            + " Site Code = " + tmpSiteCode
                            + " MANUFACTURER = " + tmpMan
                            + " Part Family = " + tmpPFAM;
                    addAgentLogDetails(agentInfo, setupParameters.logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "AutoSamplingDAO.Process1916RI Exception: " + ex.getMessage() + recDetail,
                        setupParameters.logs, setupParameters.saveLog);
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
                    if(tblResults.sourceDate != null
                            && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {
                        QueryClass qVariant = new QueryClass();
                        qVariant.append(" UPDATE RI_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                                .append(" WHERE RISN =:SN AND BUSINESS_UNIT = :BU ");
                        qVariant.addParameter("SN", tblResults.SN);
                        qVariant.addParameter("BU", tblResults.businessUnit);
                        QueryClassExecuteUpdate(qVariant);
                    }
                }
            }
        }
    }

    public void ProcessRI1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) throws SQLException {
        Date now = dateUtils.getCurrentUTCDate();

        QueryClass qTemp = new QueryClass();
        BuildProcessRIQuery("1916",
                qTemp,
                setupParameters.srNcStatusRate,
                setupParameters.riAutoSampKeyRel,
                setupParameters.riAllowAllNcSamp,
                setupParameters.riAutoSampExcludePn,
                setupParameters.siteIsManaged,
                setupParameters);

        if("T".equals(setupParameters.riIgnorePartRev)) {
            qTemp.addParameter("DFLT_PR", setupParameters.riSubstPartRev);
        }


        qTemp.addParameter("BU", setupParameters.businessUnit);
        qTemp.addParameter("MBU", setupParameters.mbu);

        PopulateTmpTable(qTemp);

        List<BuildProcessRIQueryDTO> riQueryResultList = new ArrayList<>();

        qTemp.result.forEach((element) -> {
            BuildProcessRIQueryDTO dto = new BuildProcessRIQueryDTO(element);
            if(dto.partNumber == null || dto.partNumber.isEmpty()) {
                dto.partNumber = setupParameters.riDfltKeyRelVal;
            }
            if(dto.manufacturer == null || dto.manufacturer.isEmpty()) {
                dto.manufacturer = setupParameters.riDfltKeyRelVal;
            }
            if(dto.supplier == null || dto.supplier.isEmpty()) {
                dto.supplier = setupParameters.riDfltKeyRelVal;
            }
            if(dto.siteCode == null || dto.siteCode.isEmpty()) {
                dto.siteCode = setupParameters.riDfltKeyRelVal;
            }
            if(dto.partFamily == null || dto.partFamily.isEmpty()) {
                dto.partFamily = setupParameters.riDfltKeyRelVal;
            }
            riQueryResultList.add(dto);
        });

        List<BuildProcessRIQueryDTO> riQueryResultCloneList = TrimDoubleDippingForRIProcessQuery(riQueryResultList);

        int recordIdx;
        for(recordIdx = 0; recordIdx<riQueryResultList.size(); recordIdx++){
            Date ChangeEvent = null;
            String tmpPartNum = "";
            String tmpSupplier = "";
            String tmpSiteCode = "";
            String tmpMan = "";
            String tmpPFAM = "";
            Long RiMasterPk = null;
            String PlanCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodRISNs = "";
            List<Long> GoodRISNList = new ArrayList<>();
            tmpPartNum = riQueryResultList.get(recordIdx).partNumber;
            tmpSupplier = riQueryResultList.get(recordIdx).supplier;
            tmpSiteCode = riQueryResultList.get(recordIdx).siteCode;
            tmpMan = riQueryResultList.get(recordIdx).manufacturer;
            tmpPFAM = riQueryResultList.get(recordIdx).partFamily;

            List<Boolean> slidingWindow = new ArrayList<>();
            for(int i=0;i<riQueryResultList.size()+6;i++) {
                slidingWindow.add(Boolean.FALSE);
            }

            for(; recordIdx<riQueryResultList.size(); recordIdx++) {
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
                                && tblResults.sourceDate
                                    .compareTo(dateUtils.addDay(now,
                                            0 - setupParameters.ri1916BadDays.intValue())) > 0))) {
                        ChangeEvent = tblResults.sourceDate;
                        CurrentLevel = "1916N";
                        UpdateProcessRI(TDirection.diTighten,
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
                        bad++;
                        if(good >= 5) {
                            ChangeEvent = tblResults.sourceDate;
                            CurrentLevel = "1916N";
                            UpdateProcessRI(TDirection.diRelax,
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
                                critQty = critQty.add(CalcCritQty(GoodRISNList, "RI", PlanCode, CurrentBU));
                                GoodRISNList.clear();
                                GoodRISNs = String.valueOf(tblResults.SN);
                                GoodRISNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10 && tblResults.sourceDate != null
                                && tblResults.sourceDate
                                    .compareTo(dateUtils.addDay(now,
                                            0 - setupParameters.ri1916GoodDays.intValue())) > 0) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "1916R";
                                UpdateProcessRI(TDirection.diRelax,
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
                                bad = 0;
                            }
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodRISNs = "";
                            GoodRISNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(Check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.sourceDate;
                                CurrentLevel = "1916T";
                                UpdateProcessRI(TDirection.diTighten,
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
                                for(int i=0;i<slidingWindow.size();i++) {
                                    slidingWindow.set(i, Boolean.FALSE);
                                }
                            }
                        }
                    }
                } catch (Exception ex) {
                    String recDetail = "BusinessUnit: " + setupParameters.businessUnit
                            + " Record Key: Part Number = " + tmpPartNum
                            + " Supplier = " + tmpSupplier
                            + " Site Code = " + tmpSiteCode
                            + " MANUFACTURER = " + tmpMan
                            + " Part Family = " + tmpPFAM;
                    addAgentLogDetails(agentInfo, setupParameters.logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "AutoSamplingDAO.Process1916RI Exception: " + ex.getMessage() + recDetail,
                        setupParameters.logs, setupParameters.saveLog);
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
                    if(tblResults.sourceDate != null
                            && tblResults.sourceDate.compareTo(ChangeEvent) <= 0) {
                        QueryClass qVariant = new QueryClass();
                        qVariant.append(" UPDATE RI_RECORD SET USED_IN_1916_SAMP = 'T' ")
                                .append(" WHERE RISN =:RISN AND BUSINESS_UNIT = :BU ");
                        qVariant.addParameter("RISN", tblResults.SN);
                        qVariant.addParameter("BU", tblResults.businessUnit);
                        QueryClassExecuteUpdate(qVariant);
                    }
                }
            }
            bad = bad; // this is to avoid lint issue, though bad is not used but it may be needed in future
        }
    }

    public void ProcessIPZ14  (SetupParameters setupParameters, AgentInfoDTO agentInfo) throws SQLException {

        QueryClass slNonConform = new QueryClass();
        QueryClass slGoodIP = new QueryClass();
        QueryClass slScrapIP = new QueryClass();

        BuildProcessIPQuery(slNonConform, slGoodIP, slScrapIP, "Z14", setupParameters);
        slNonConform.addParameter("BU", setupParameters.businessUnit);
        slGoodIP.addParameter("BU", setupParameters.businessUnit);
        slScrapIP.addParameter("BU", setupParameters.businessUnit);

        PopulateTmpTable(slNonConform);
        PopulateTmpTable(slGoodIP);
        PopulateTmpTable(slScrapIP);

        List<BuildProcessIPQueryDTO> ipQueryResultList = new ArrayList<>();

        slNonConform.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });
        slGoodIP.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });
        slScrapIP.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });

        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = TrimDoubleDippingForIPQuery(ipQueryResultList);
        int recordIdx;
        for(recordIdx = 0; recordIdx<ipQueryResultList.size(); recordIdx++){
            Date ChangeEvent = null;
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodIPSNs = "";
            List<Long> GoodIPSNList = new ArrayList<>();
            List<Boolean> slidingWindow = new ArrayList<>();
            for(int i=0;i<ipQueryResultList.size()+6;i++) {
                slidingWindow.add(Boolean.FALSE);
            }

            String tmpPartNum = "";
            String tmpOpCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            String PlanCode = "";
            if(!ipQueryResultList.isEmpty()) {
                tmpPartNum = ipQueryResultList.get(recordIdx).partNumber;
                tmpOpCode = ipQueryResultList.get(recordIdx).operationCode;
            }

            for(; recordIdx<ipQueryResultList.size(); recordIdx++) {
                BuildProcessIPQueryDTO tblResults = ipQueryResultList.get(recordIdx);
                if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                    recordIdx--;
                    break;
                }
                try {
                    tmpPartNum = tblResults.partNumber;
                    tmpOpCode = tblResults.operationCode;
                    CurrentLevel = tblResults.currLevel;
                    CurrentBU = tblResults.businessUnit;
                    PlanCode = tblResults.planCode;
                    if ("Z14R".equals(CurrentLevel)
                            && "NB".contains(tblResults.ID)) {
                        ChangeEvent = tblResults.dateCompleted;
                        CurrentLevel = "Z14N";
                        UpdateProcessIP(TDirection.diTighten,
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
                                critQty = critQty.add(CalcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10) {
                                critQty = critQty.add(CalcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                BigDecimal maxFailQty = getMaxFailQty(critQty,
                                        "Z14N", "Z1.4", setupParameters.businessUnit);
                                if(maxFailQty != null && maxFailQty.intValue() < 999) {
                                    ChangeEvent = tblResults.dateCompleted;
                                    CurrentLevel = "Z14R";
                                    UpdateProcessIP(TDirection.diRelax,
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
                            if(Check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "Z14T";
                                UpdateProcessIP(TDirection.diTighten,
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
                                for(int i=0;i<slidingWindow.size();i++) {
                                    slidingWindow.set(i, Boolean.FALSE);
                                }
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
                            UpdateProcessIP(TDirection.diRelax,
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
                            if("T".equals(setupParameters.z14StopSamp)
                                    && bad >= setupParameters.z14NumStopSamp.intValue()) {
                                bad = 0;
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "Z14T";
                                UpdateProcessIP(TDirection.diTighten,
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
                    String recDetail = "BusinessUnit: " + setupParameters.businessUnit
                            + " Record Key: Part Number = " + tmpPartNum
                            + " Operation Code = " + tmpOpCode + "Z14 CURR LEVEL= " + CurrentLevel;
                    addAgentLogDetails(agentInfo, setupParameters.logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "AutoSamplingDAO.ProcessIPZ14 Exception: " + ex.getMessage() + recDetail,
                        setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                    if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                        continue;
                    }
                    if(tblResults.dateCompleted != null
                            && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                        QueryClass qVariant = new QueryClass();
                        qVariant.append(" UPDATE IP_RECORD SET USED_IN_Z14_SAMP = 'T' ")
                                .append(" WHERE IPSN =:IPSN AND BUSINESS_UNIT = :BU ");
                        qVariant.addParameter("IPSN", tblResults.SN);
                        qVariant.addParameter("BU", tblResults.businessUnit);
                        QueryClassExecuteUpdate(qVariant);
                    }
                }
            }
        }

    }

    public void ProcessIP1916(SetupParameters setupParameters, AgentInfoDTO agentInfo) throws SQLException {
        Date ChangeEvent = null;
        Date now = dateUtils.getCurrentUTCDate();

        QueryClass slNonConform = new QueryClass();
        QueryClass slGoodIP = new QueryClass();
        QueryClass slScrapIP = new QueryClass();

        BuildProcessIPQuery(slNonConform, slGoodIP, slScrapIP, "1916", setupParameters);
        slNonConform.addParameter("BU", setupParameters.businessUnit);
        slGoodIP.addParameter("BU", setupParameters.businessUnit);
        slScrapIP.addParameter("BU", setupParameters.businessUnit);

        PopulateTmpTable(slNonConform);
        PopulateTmpTable(slGoodIP);
        PopulateTmpTable(slScrapIP);

        List<BuildProcessIPQueryDTO> ipQueryResultList = new ArrayList<>();

        slNonConform.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });
        slGoodIP.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });
        slScrapIP.result.forEach((element) -> {
            ipQueryResultList.add(new BuildProcessIPQueryDTO(element));
        });

        List<BuildProcessIPQueryDTO> ipQueryResultCloneList = TrimDoubleDippingForIPQuery(ipQueryResultList);
        int recordIdx = 0;
        for(recordIdx = 0; recordIdx<ipQueryResultList.size(); recordIdx++){
            int good = 0;
            int bad = 0;
            int swIdx = 0;
            ChangeEvent = null;
            BigDecimal critQty = BigDecimal.ZERO;
            String GoodIPSNs = "";
            List<Long> GoodIPSNList = new ArrayList<>();
            List<Boolean> slidingWindow = new ArrayList<>();
            for(int i=0;i<ipQueryResultList.size()+6;i++) {
                slidingWindow.add(Boolean.FALSE);
            }

            String tmpPartNum = "";
            String tmpOpCode = "";
            String CurrentLevel = "";
            String CurrentBU = "";
            String PlanCode = "";
            tmpPartNum = ipQueryResultList.get(recordIdx).partNumber;
            tmpOpCode = ipQueryResultList.get(recordIdx).operationCode;
            for(; recordIdx<ipQueryResultList.size(); recordIdx++) {
                BuildProcessIPQueryDTO tblResults = ipQueryResultList.get(recordIdx);
                if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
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
                                && tblResults.dateCompleted
                                    .compareTo(dateUtils.addDay(now,
                                            0 - setupParameters.ip1916BadDays.intValue())) > 0))) {
                        ChangeEvent = tblResults.dateCompleted;
                        CurrentLevel = "1916N";
                        UpdateProcessIP(TDirection.diTighten,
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
                        bad++;
                        if(good >= 5) {
                            ChangeEvent = tblResults.dateCompleted;
                            CurrentLevel = "1916N";
                            UpdateProcessIP(TDirection.diRelax,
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
                                critQty = critQty.add(CalcCritQty(GoodIPSNList, "IP", PlanCode, CurrentBU));
                                GoodIPSNList.clear();
                                GoodIPSNs = String.valueOf(tblResults.SN);
                                GoodIPSNList.add(tblResults.SN);
                                CurrentBU = tblResults.businessUnit;
                            }
                            if(good >= 10 && tblResults.dateCompleted != null
                                && tblResults.dateCompleted
                                    .compareTo(dateUtils.addDay(now,
                                            0 - setupParameters.ip1916GoodDays.intValue())) > 0) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "1916R";
                                UpdateProcessIP(TDirection.diRelax,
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
                        } else if ("BN".contains(tblResults.ID)) {
                            GoodIPSNs = "";
                            GoodIPSNList.clear();
                            good = 0;
                            slidingWindow.set(swIdx % 5, Boolean.FALSE);
                            swIdx++;
                            if(Check2outof5(swIdx, slidingWindow)) {
                                ChangeEvent = tblResults.dateCompleted;
                                CurrentLevel = "1916T";
                                UpdateProcessIP(TDirection.diTighten,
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
                                for(int i=0;i<slidingWindow.size();i++) {
                                    slidingWindow.set(i, Boolean.FALSE);
                                }
                            }
                        }
                    }
                } catch (Exception ex) {
                    String recDetail = "BusinessUnit: " + setupParameters.businessUnit
                            + " Record Key: Part Number = " + tmpPartNum
                            + " Operation Code = " + tmpOpCode + "1916 CURR LEVEL= " + CurrentLevel;
                    addAgentLogDetails(agentInfo, setupParameters.logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "AutoSamplingDAO.ProcessIP1916 Exception: " + ex.getMessage() + recDetail,
                        setupParameters.logs, setupParameters.saveLog);
                }
            }
            if(ChangeEvent != null) {
                for(BuildProcessIPQueryDTO tblResults: ipQueryResultCloneList) {
                    if(!tmpPartNum.equals(tblResults.partNumber)
                        || !tmpOpCode.equals(tblResults.operationCode)) {
                        continue;
                    }
                    if(tblResults.dateCompleted != null
                            && tblResults.dateCompleted.compareTo(ChangeEvent) <= 0) {
                        QueryClass qVariant = new QueryClass();
                        qVariant.append(" UPDATE IP_RECORD SET USED_IN_1916_SAMP = 'T' ")
                                .append(" WHERE IPSN =:IPSN AND BUSINESS_UNIT = :BU ");
                        qVariant.addParameter("IPSN", tblResults.SN);
                        qVariant.addParameter("BU", tblResults.businessUnit);
                        QueryClassExecuteUpdate(qVariant);
                    }
                }
            }
            bad = bad; // this is to avoid lint issue, though bad is not used but it may be needed in future
        }

    }

    private void RIMovementJoinSubFunction(QueryClass qtemp1,
            boolean addParam,
            String riDfltKeyRelVal){
        qtemp1.append(" INNER JOIN RI_SAMP_LEVEL RIS ON RIM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND (RIM.BUSINESS_UNIT = RIS.BUSINESS_UNIT) ");
        if(addParam) {
            qtemp1.addParameter("DFLT", riDfltKeyRelVal);
        }
    }

    public void RIMovement(SetupParameters setupParameters, AgentInfoDTO agentInfo) throws SQLException {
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

        String stmp = " RIM.RI_MASTER_PK, RIS.USE_AS_SAMP, RIS.PLAN_CODE,"
                + " RIS.CHANGE_DATE, RIS.CHANGE_DIRECTION"
                + " FROM RI_RECORD RIR INNER JOIN RI_MASTER RIM ON ";

        Date now = dateUtils.getCurrentUTCDate();

        QueryClass qTempl = new QueryClass();
        qTempl.append(" SELECT DISTINCT ");
        switch(setupParameters.riAutoSampKeyRel) {
            case krPNtoSN:
                qTempl.append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY, ");
                qTempl.append(stmp);
                qTempl.append(" RIR.SUPPLIER = RIM.SUPPLIER AND ((RIR.SITE_CODE = rim.SITE_CODE) OR (RIM.SITE_CODE =:DFLT)) ");
                qTempl.append(" AND (RIR.PART_NUMBER = rim.PART_NUMBER) ");
                qTempl.append(" AND (RIM.MANUFACTURER = :DFLT) ");
                qTempl.append(" AND (RIM.PART_FAMILY = :DFLT)");
                qTempl.append(" AND (RIR.BUSINESS_UNIT = RIM.BUSINESS_UNIT)");
                RIMovementJoinSubFunction(qTempl, true, setupParameters.riDfltKeyRelVal);
                break;
            case krPNtoMAN:
                qTempl.append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY, ");
                qTempl.append(stmp);
                qTempl.append(" (RIR.MANUFACTURER = RIM.MANUFACTURER)  ");
                qTempl.append(" AND (RIR.PART_NUMBER = RIM.PART_NUMBER)  ");
                qTempl.append(" AND (RIM.SUPPLIER = :DFLT)  ");
                qTempl.append(" AND (RIM.SITE_CODE = :DFLT)  ");
                qTempl.append(" AND (RIM.PART_FAMILY =:DFLT) ");
                RIMovementJoinSubFunction(qTempl, true, setupParameters.riDfltKeyRelVal);
                break;
            case krPNtoSNtoMAN:
                qTempl.append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY,  ");
                qTempl.append(stmp);
                qTempl.append(" (RIR.SUPPLIER = RIM.supplier)  ");
                qTempl.append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE =:DFLT))  ");
                qTempl.append(" AND (RIR.PART_NUMBER = RIM.PART_NUMBER)  ");
                qTempl.append(" AND (rir.MANUFACTURER = RIM.MANUFACTURER)  ");
                qTempl.append(" AND (RIM.PART_FAMILY =:DFLT) ");
                RIMovementJoinSubFunction(qTempl, true, setupParameters.riDfltKeyRelVal);
                break;
            case krMANOnly:
                qTempl.append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY, ");
                qTempl.append(stmp);
                qTempl.append(" (RIR.MANUFACTURER = RIM.MANUFACTURER) ");
                qTempl.append(" AND (RIM.PART_NUMBER = :DFLT) ");
                qTempl.append(" AND (RIM.SUPPLIER = :DFLT) ");
                qTempl.append(" AND (RIM.SITE_CODE = :DFLT) AND (RIM.PART_FAMILY =:DFLT)");
                qTempl.append(" AND (RIM.PART_FAMILY =:DFLT)");
                RIMovementJoinSubFunction(qTempl, true, setupParameters.riDfltKeyRelVal);
                break;
            case krPFAMtoSN:
                qTempl.append(" RIM.PART_NUMBER, RIM.SUPPLIER, RIM.SITE_CODE, RIM.MANUFACTURER, RIM.PART_FAMILY, ");
                qTempl.append(stmp);
                qTempl.append(" (RIR.SUPPLIER = RIM.SUPPLIER)  ");
                qTempl.append(" AND ((RIR.SITE_CODE = RIM.SITE_CODE) OR (RIM.SITE_CODE =:DFLT))  ");
                qTempl.append(" AND (RIR.PART_FAMILY = RIM.PART_FAMILY)  ");
                qTempl.append(" AND (RIM.MANUFACTURER = :DFLT) AND (RIM.PART_NUMBER =:DFLT) ");
                RIMovementJoinSubFunction(qTempl, true, setupParameters.riDfltKeyRelVal);
                break;
            default:
                break;
        }
        if("T".equals(setupParameters.riIgnorePartRev)) {
            qTempl.append(" AND (RIM.PART_REVISION = :DFLT_PR) ");
        }

        qTempl.append(" AND (RIR.DATE_COMPLETED > :RunRange) ");
        qTempl.append(" WHERE (RIM.r_status = 'A') ");
        qTempl.append(" AND (RIS.r_status = 'A') ");
        qTempl.append(" AND (RIS.USE_AS_SAMP = 'T') ");
        qTempl.append(" AND (RIR.INSP_ORIGIN = 'R') ");
        qTempl.append(" AND ((RIS.PLAN_CODE  = 'AUTO'))");
        qTempl.append(" AND (RIM.BUSINESS_UNIT =:BU) ");

        qTempl.addParameter("BU", setupParameters.businessUnit);

        if(setupParameters.inMBU) {
            qTempl.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "rir.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            qTempl.append(" AND (rir.BUSINESS_UNIT = rim.BUSINESS_UNIT) ");
        }
        if("T".equals(setupParameters.riIgnorePartRev)) {
            qTempl.addParameter("DFLT_PR", PR);
        }

        qTempl.addDateParameter("RunRange",
                dateUtils.addDay(now, 0 - ((Long)Long.max(
                        setupParameters.riRiGoodDays,
                        setupParameters.riNcBadDays)).intValue()
                )
        );
        addAgentLogDetails(agentInfo, setupParameters.logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Start: RI_RECORD MODIFY at" + now.toString(),
                setupParameters.logs,
                setupParameters.saveLog);
        List<Object[]> elementList = PopulateTmpTable(qTempl).result;
        for(Object[] element: elementList) {
            try {
                RIMovementResultDTO dto = new RIMovementResultDTO(element);
                PN = dto.partNumber == null ? setupParameters.riDfltKeyRelVal: dto.partNumber;
                SN = dto.supplier == null ? setupParameters.riDfltKeyRelVal: dto.supplier;
                SC = dto.siteCode == null ? setupParameters.riDfltKeyRelVal: dto.siteCode;
                MAN = dto.manufacturer == null ? setupParameters.riDfltKeyRelVal: dto.manufacturer;
                PFAM = dto.partFamily == null ? setupParameters.riDfltKeyRelVal: dto.partFamily;
                if("T".equals(dto.changeDirection)) {
                    GoodDate = GetGreaterDate(
                            dateUtils.addDay(dto.changeDate,
                                    0 - setupParameters.riDayOverrideTight.intValue()),
                            dateUtils.addDay(now,
                                    0 - setupParameters.riRiGoodDays.intValue()));
                } else {
                    GoodDate = GetGreaterDate(
                            dto.changeDate,
                            dateUtils.addDay(now,
                                    0 - setupParameters.riRiGoodDays.intValue()));
                }
                BadDate = GetGreaterDate(
                        dto.changeDate,
                        dateUtils.addDay(now,
                                0 - setupParameters.riNcBadDays.intValue()));
                QueryClass qUnion = new QueryClass();
                BuildRIQuery(qUnion,
                        PN, SN, SC, MAN, PFAM,
                        GoodDate, BadDate,
                        setupParameters.srNcStatusRate, setupParameters.riAutoSampKeyRel,
                        setupParameters.riAllowAllNcSamp, setupParameters.riAutoSampExcludePn,
                        setupParameters.siteIsManaged, setupParameters.mbu, setupParameters.businessUnit,
                        setupParameters);
                PopulateTmpTable(qUnion);
                List<Object[]> cdsElementList = qUnion.result;
                List<BuildRIQueryDTO> cdsTempList = new ArrayList<>();
                List<BuildRIQueryDTO> cdsCloneList = new ArrayList<>();

                cdsElementList.forEach((cdsTempElement) -> {
                    cdsTempList.add(new BuildRIQueryDTO(cdsTempElement));
                });

                cdsCloneList = TrimDoubleDippingForRIQuery(cdsTempList);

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
                            UpdateRI(TDirection.diRelax,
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
                            UpdateRI(TDirection.diTighten,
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
                            QueryClass qVariant = new QueryClass();
                            qVariant.append(" UPDATE RI_RECORD SET USED_IN_AUTO_SAMP = 'T' ")
                                    .append(" WHERE (RISN =:SN) AND (BUSINESS_UNIT = :BU) ");
                            qVariant.addParameter("SN", cdsTemp.SN);
                            qVariant.addParameter("BU", cdsTemp.businessUnit);
                            QueryClassExecuteUpdate(qVariant);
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

    public void GetIPNCRecords(QueryClass slNonConform, String businessUnit){
        slNonConform.addParameter("BU", businessUnit);
        PopulateTmpTable(slNonConform);
    }

    public void GetIPRecords(Long ipDayOverrideTight,
            String businessUnit,
            QueryClass slGoodIPwTight,
            QueryClass slGoodIP,
            QueryClass slScrapIP) throws SQLException{

        Date now = dateUtils.getCurrentUTCDate();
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
                slGoodIP.append(" AND (IPS.CHANGE_DIRECTION = 'R') ");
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
            boolean saveLog,
            AgentInfoDTO agentInfo) {
        String message;
        if(changeDir == TDirection.diRelax) {
            message = "Reducing";
        } else {
            message = "Tightening";
        }
        message = message + " Current Level for PN: " + partNumber
                + ", Operation Code: " + operCode
                + " . Last IPSN:  " + Long.toString(ipsn);
        addAgentLogDetails(agentInfo, logId,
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
            addAgentLogDetails(agentInfo, logId,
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
                    addAgentLogDetails(agentInfo, logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        " Error : "+ planCode +" CURRENT LEVEL in IP_CURR_AUTO_LEVEL  Is Null for --" + recDetailStr
                        , logs, saveLog);
                    continue;
                }
                int index = autoLevelList.indexOf(ipSampLevel.getCurrLevel());
                if(index == -1) {
                    addAgentLogDetails(agentInfo, logId,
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
                addAgentLogDetails(agentInfo, logId,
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
            String aSampleType,
            SetupParameters setupParameters) {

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

        if(setupParameters.inMBU) {
            slNonConform.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "nc.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slNonConform.append(" AND (ips.BUSINESS_UNIT = nc.BUSINESS_UNIT) ");
        }

        slNonConform.append(" AND (IPS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            slNonConform.append(" AND (IPS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            slNonConform.append(" AND (IPS.PLAN_CODE = '1916') ");
        }
        slNonConform.append(" AND (ips.DISCONTINUE = 'F') ");

        // in the s/w requirement there was a variable stmpUsedInSamp which was used
        // but no value assigned to it in earlier
        // assigning some possible string to the variable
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
            slGoodIP.append(" AND (ip.USED_IN_Z14_SAMP = 'F') ");
        } else if("1916".equals(aSampleType)) {
            slGoodIP.append(" AND (ip.USED_IN_1916_SAMP = 'F') ");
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

        if(setupParameters.inMBU) {
            slGoodIP.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "ip.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slGoodIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }



        slScrapIP.append(" SELECT ip.IPSN as SN, ip.part_number, ip.operation_code,"
                + " ip.date_completed, 'B' as id, ")
                .append(" ips.CURR_LEVEL, ip.BUSINESS_UNIT, IPS.PLAN_CODE, IPM.IP_MASTER_PK "
                        + " FROM IP_RECORD ip INNER JOIN IP_MASTER IPM ON ")
                .append(" (ip.PART_NUMBER = IPM.PART_NUMBER) AND (ip.OPERATION_CODE = IPM.OPERATION_CODE) ");
        if("Z14".equals(aSampleType)) {
            slScrapIP.append(" AND (ip.USED_IN_Z14_SAMP = 'F') ");
        } else if("1916".equals(aSampleType)) {
            slScrapIP.append(" AND (ip.USED_IN_1916_SAMP = 'F') ");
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

        if(setupParameters.inMBU) {
            slScrapIP.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "ip.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            slScrapIP.append(" AND (IPS.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        }
    }

    public List<BuildProcessRIQueryDTO> TrimDoubleDippingForRIProcessQuery(
            List<BuildProcessRIQueryDTO> list) {
        List<BuildProcessRIQueryDTO> clonedList = new ArrayList<>();

        for(BuildProcessRIQueryDTO record: list){
             clonedList.add(record);
        }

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

    public List<BuildRIQueryDTO> TrimDoubleDippingForRIQuery(
            List<BuildRIQueryDTO> list) {
        List<BuildRIQueryDTO> clonedList = new ArrayList<>();

        for(BuildRIQueryDTO record: list){
             clonedList.add(record);
        }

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

    public List<BuildProcessIPQueryDTO> TrimDoubleDippingForIPQuery(
            List<BuildProcessIPQueryDTO> list) {
        List<BuildProcessIPQueryDTO> clonedList = new ArrayList<>();

        for(BuildProcessIPQueryDTO record: list){
             clonedList.add(record);
        }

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
            boolean saveLog,
            AgentInfoDTO agentInfo) throws SQLException {
        String message = "Changing Current Level for PN: " + partNumber
                + ", Operation Code: " + operCode
                + " to " + currentLevel;
        if(stop) {
            message = message + " Discontinue";
        }
        message = message + " Last IPSN: " + Long.toString(ipsn);
        addAgentLogDetails(agentInfo, logId,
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
            addAgentLogDetails(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                " Fail, UpdateProcessIP(): Selecting Current Level IP_SAMPLE_LEVEL " + recDetailStr
                , logs, saveLog);
            return;
        }
        Date now = dateUtils.getCurrentUTCDate();
        for(IpSampLevel itrIpSampLevel: ipSampLevelList) {
            try {
                IpSampLevel ipSampLevel = new IpSampLevel();
                BeanUtils.copyProperties(itrIpSampLevel, ipSampLevel);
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
                addAgentLogDetails(agentInfo, logId,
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
        String tableName = moduleType+"_RESULT";
        String columnName = moduleType+"SN";
        String sql = " SELECT SUM(CRIT_QTY) AS CRIT_QTY FROM (SELECT MIN(PASS_QTY + FAIL_QTY) AS CRIT_QTY FROM "+tableName
                + " WHERE "+columnName+" IN ( :goodSns ) AND (PLAN_CODE = :planCode) "
                + " AND (BUSINESS_UNIT = :bu ) GROUP BY "+columnName+" ) A ";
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
            String riAutoSampExcludePn,
            boolean siteIsManaged,
            SetupParameters setupParameters
    ) {
        String templCommon = "";
        if("T".equals(setupParameters.riIgnorePartRev)) {
            templCommon = " AND (RM.PART_REVISION = :DFLT_PR) ";
        }
        templCommon += " AND (RM.R_STATUS = 'A') AND (RM.BUSINESS_UNIT =:BU) ";
        qTemp.append(" SELECT MOD_LINK_SN AS SN, NC.NC_PN AS PART_NUMBER, NC.NC_SUPPLIER AS SUPPLIER, NC.SITE_CODE, NC.MANUFACTURER, NC.PART_FAMILY, ")
                .append(NCDateFld(srNcStatusRate) + " AS SOURCE_DATE,'N' AS ID, NC.BUSINESS_UNIT , " )
                .append(" RIS.DISCONTINUE, RIS.USE_AS_SAMP, RIS.CHANGE_EVENT, RIS.CURR_LEVEL, RIS.PLAN_CODE , RM.RI_MASTER_PK ")
                .append(" FROM NONCONFORM NC INNER JOIN RI_MASTER RM ON ")
                .append(WCNCKeyRelSQL(relation, siteIsManaged))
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
        if(setupParameters.inMBU) {
            qTemp.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "NC.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            qTemp.append(" AND (NC.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        }
        qTemp.append(" AND (NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE WHERE ")
                .append(" (BUSINESS_UNIT = NC.BUSINESS_UNIT) AND (APPLIES_TO_SAMPLING= 'T'))) ")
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
                .append(WCRIKeyRelSQL(relation, siteIsManaged))
                .append(templCommon)
                .append(" INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append(" AND (RIS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = '1916') ");
        }
        qTemp.append(" AND (RIS.DISCONTINUE = 'F') ");
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly) {
            qTemp.append(" AND (RI.PART_NUMBER NOT LIKE :EXPN) ");
            qTemp.addParameter("EXPN", "%"+riAutoSampExcludePn);
        }
        qTemp.append(" AND DATE_COMPLETED > RIS.CHANGE_EVENT ")
                .append(" AND (RI.QTY_REJECTED <> 0) AND (RI.INSP_ORIGIN = 'R') ")
                .append(" AND (RI.R_STATUS = 'A') ");
        if(setupParameters.inMBU) {
            qTemp.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "RI.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            qTemp.append(" AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        }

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
                .append(WCRIKeyRelSQL(relation, siteIsManaged))
                .append(templCommon)
                .append(" INNER JOIN RI_SAMP_LEVEL RIS ON RM.RI_MASTER_PK = RIS.RI_MASTER_PK ")
                .append(" AND RM.BUSINESS_UNIT = RIS.BUSINESS_UNIT ")
                .append(" AND (RIS.USE_AS_SAMP = 'T') ");
        if("Z14".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = 'Z14') ");
        } else if("1916".equals(aSampleType)) {
            qTemp.append(" AND (RIS.PLAN_CODE = '1916') ");
        }
        qTemp.append(" AND (RIS.DISCONTINUE = 'F') ");
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly) {
            qTemp.append(" AND (RI.PART_NUMBER NOT LIKE :EXPN) ");
            qTemp.addParameter("EXPN", "%"+riAutoSampExcludePn);
        }
        qTemp.append(" AND RI.DATE_COMPLETED > RIS.CHANGE_EVENT ")
                .append(" AND (RI.QTY_REJECTED = 0) AND (RI.INSP_ORIGIN = 'R') ")
                .append(" AND (RI.R_STATUS = 'A') ");
        if(setupParameters.inMBU) {
            qTemp.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "RI.",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            qTemp.append(" AND (RI.BUSINESS_UNIT = RM.BUSINESS_UNIT) ");
        }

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
            boolean saveLog,
            AgentInfoDTO agentInfo) throws SQLException {
        String message = " Changing" + " Current Level for PN:" + partNumber
                + ", Supplier:" + supplier
                + ", Site Code:" + siteCode
                + ", Manuf.:" + manufacturer
                + ", Part Family:" + partFamily
                + " to "+ currentLevel;
        if(stop) {
          message = message + " Discontinued";
        }
        addAgentLogDetails(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);

        Session session = sessionFactory.getCurrentSession();
        String sqlText = "SELECT * FROM RI_SAMP_LEVEL WHERE (RI_MASTER_PK = :RI_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU)";
        NativeQuery sqlQuery = session.createNativeQuery(sqlText, RiSampLevel.class);
        setParamter(sqlQuery, sqlText, "RI_MASTER_PK", riMasterPk);
        setParamter(sqlQuery, sqlText, "PLAN_CODE", planCode);
        setParamter(sqlQuery, sqlText, "BU", businessUnit);
        List<RiSampLevel> riSampLevelList = sqlQuery.list();
        StringBuilder recDetailStrBuild = new StringBuilder(500);
        recDetailStrBuild.append("Changing Current Level for Part Number = ");
        recDetailStrBuild.append(partNumber);
        if(!StringHelper.isNullorEmpty(partRev)) {
            recDetailStrBuild.append(" Part Revision = " + partRev);
        }
        recDetailStrBuild.append(" Supplier = " + supplier);
        recDetailStrBuild.append(" Site Code = " + siteCode);
        recDetailStrBuild.append(" Manufacturer = " + manufacturer);
        recDetailStrBuild.append(" Part Family = " + partFamily);
        recDetailStrBuild.append(" BusinessUnit = " + businessUnit);
        recDetailStrBuild.append(" to " + currentLevel);

        if (riSampLevelList.isEmpty()) {
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Fail, UpdateProcessRI(): Selecting Current Level RI_SAMP_LEVEL at -- "
                            + recDetailStrBuild.toString(),
                    logs, saveLog);
            return;
        }
        Date changeDate = dateUtils.getCurrentUTCDate();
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
                    addAgentLogDetails(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- "
                                    + recDetailStrBuild.toString(),
                            logs, saveLog);
                    continue;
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
            if(sw.get((idx+i)%5) ) {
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
            boolean riAllowAllNcSamp, String riAutoSampExcludePn,
            boolean siteIsManaged, String MBU, String businessUnit,
            SetupParameters setupParameters
    ) {
        sb.append("SELECT ")
            .append(NCDateFld(srNcStatusRate))
            .append(" as DC, MOD_LINK_SN as SN,MOD_LINK_FROM, 'N' as ID, BUSINESS_UNIT ")
            .append(" FROM NONCONFORM ")
            .append(" WHERE " + WCNCKeyRel(relation, siteIsManaged));
        if(BDate != null) {
            sb.append(" AND " + NCDateFld(srNcStatusRate) + " > :BDate ");
        }
        sb.append(" AND " + BuildNCStatus(srNcStatusRate))
                .append(" AND (NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE WHERE (BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AND (APPLIES_TO_SAMPLING = 'T'))) ")
                .append(" AND (NCSN IN (SELECT NCSN FROM NCLINE_D WHERE ")
                .append(" (CAUSE_CODE IN (SELECT CAUSE_CODE FROM G_CAUSE_CODES WHERE ")
                .append(" (BUSINESS_UNIT in (NONCONFORM.BUSINESS_UNIT, :MBU)) AND (APPLIES_TO_SAMPLING = 'T'))) ")
                .append(" AND (BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT))) ");
        if(setupParameters.inMBU) {
            sb.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            sb.append(" AND (BUSINESS_UNIT =:BU) ");
        }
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
                .append(" WHERE "+ WCRIKeyRel(relation, siteIsManaged));
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly && riAutoSampExcludePn != null && !riAutoSampExcludePn.isEmpty()) {
            sb.append(" AND (PART_NUMBER NOT LIKE :EXPN) ");
            sb.addParameter("EXPN", "%"+riAutoSampExcludePn);
        }
        if(BDate != null) {
            sb.append(" AND DATE_COMPLETED > :BDate ");
        }
        sb.append(" AND (QTY_REJECTED <> 0) AND (INSP_ORIGIN = 'R') ");

        if(setupParameters.inMBU) {
            sb.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            sb.append(" AND (BUSINESS_UNIT =:BU) ");
        }

        sb.append(" AND (USED_IN_AUTO_SAMP = 'F') ");

        sb.append(" UNION ALL ")
                .append(" SELECT DATE_COMPLETED as DC, RISN as SN,'RI' as MOD_LINK_FROM , 'G' as ID, BUSINESS_UNIT FROM RI_RECORD ")
                .append(" WHERE "+ WCRIKeyRel(relation, siteIsManaged));
        if(relation == RI_AUTO_SAMP_RELATION.krMANOnly && riAutoSampExcludePn != null && !riAutoSampExcludePn.isEmpty()) {
            sb.append(" AND (PART_NUMBER NOT LIKE :EXPN) ");
            sb.addParameter("EXPN", "%"+riAutoSampExcludePn);
        }
        if(GDate != null) {
            sb.append(" AND DATE_COMPLETED > :GDate ");
        }
        sb.append(" AND (QTY_REJECTED = 0) AND (INSP_ORIGIN = 'R') ");

        if(setupParameters.inMBU) {
            sb.append(AddBusinessUnit("AND",
                    setupParameters.businessUnit,
                    "",
                    false,
                    true,
                    null,
                    setupParameters.mbu));
        } else {
            sb.append(" AND (BUSINESS_UNIT =:BU) ");
        }

        sb.append(" AND (USED_IN_AUTO_SAMP = 'F') ");
        sb.append(" ORDER BY 1 ASC ");

        sb.addParameter("SC", SC);
        sb.addParameter("PN", PN);
        sb.addParameter("SN", SN);
        sb.addParameter("MAN", MAN);
        sb.addParameter("PFAM", PFAM);
        sb.addDateParameter("BDate", BDate);
        sb.addDateParameter("GDate", GDate);
        sb.addParameter("MBU", MBU);
        sb.addParameter("BU", businessUnit);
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
            boolean saveLog,
            AgentInfoDTO agentInfo) {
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
        addAgentLogDetails(agentInfo, logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, message, logs, saveLog);

        Session session = sessionFactory.getCurrentSession();
        String sqlText = "SELECT * FROM RI_SAMP_LEVEL WHERE (RI_MASTER_PK = :RI_MASTER_PK) AND (PLAN_CODE = :PLAN_CODE) AND (BUSINESS_UNIT = :BU)";
        NativeQuery sqlQuery = session.createNativeQuery(sqlText, RiSampLevel.class);
        setParamter(sqlQuery, sqlText, "RI_MASTER_PK", riMasterPk);
        setParamter(sqlQuery, sqlText, "PLAN_CODE", planCode);
        setParamter(sqlQuery, sqlText, "BU", businessUnit);
        List<RiSampLevel> riSampLevelList = sqlQuery.list();

        StringBuilder recDetailStrBuild = new StringBuilder(500);
        recDetailStrBuild.append("Part Number = ");
        recDetailStrBuild.append(partNumber);
        if(!StringHelper.isNullorEmpty(partRev)) {
            recDetailStrBuild.append(" Part Revision = " + partRev);
        }
        recDetailStrBuild.append(" Supplier = " + supplier);
        recDetailStrBuild.append(" Site Code = " + siteCode);
        recDetailStrBuild.append(" Manufacturer = " + manufacturer);
        recDetailStrBuild.append(" Part Family = " + partFamily);
        recDetailStrBuild.append(" BusinessUnit = " + businessUnit);


        if (riSampLevelList.isEmpty()) {
            addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Fail, UpdateRI(): Selecting Current Level RI_SAMP_LEVEL at -- "
                            + recDetailStrBuild.toString(),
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
                    addAgentLogDetails(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Error : CURRENT LEVEL in RI_SAMP_LEVEL Is Null for -- "
                                    + recDetailStrBuild.toString(),
                            logs, saveLog);
                    continue;
                }
                int index = autoLevelList.indexOf(riSampLevel.getCurrLevel());
                if(index == -1) {
                    addAgentLogDetails(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Error : CURRENT LEVEL Information not found in Table G_AUTO_LEVEL -- "
                                    + recDetailStrBuild.toString(),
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
                addAgentLogDetails(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "AutoSamplingDAO.UpdateRI : " + ex.getMessage(),
                    logs, saveLog);
            }
        }
    }

    public String AddBusinessUnit(String operand,
            String businessUnit,
            String tablePrefix,
            boolean useMaster,
            boolean includeChildBU,
            String fieldName,
            String mbu
            ){
        String result = "";
        if(fieldName == null) {
            fieldName = "BUSINESS_UNIT";
        }
        if(includeChildBU) {
            result = GetPBUBusinessUnitINClause(businessUnit,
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
    public String WCNCKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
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

    public String WCNCKeyRelSQL(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
            strSiteCode = " AND (NC.SITE_CODE = RM.SITE_CODE) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.NC_SUPPLIER = RM.SUPPLIER)" + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.MANUFACTURER = RM.MANUFACTURER)";
                break;
            case krPNtoSNtoMAN:
                result = "(NC.NC_PN = RM.PART_NUMBER) AND (NC.NC_SUPPLIER = RM.SUPPLIER) AND (NC.MANUFACTURER = RM.MANUFACTURER)"
                        + strSiteCode;
                break;
            case krMANOnly:
                result = "(NC.MANUFACTURER = RM.MANUFACTURER)";
                break;
            case krPFAMtoSN:
                result = "(NC.PART_FAMILY = RM.PART_FAMILY) AND (NC.NC_SUPPLIER = RM.SUPPLIER)" + strSiteCode;
                break;
            default:
                break;
        }
        return result;
    }

    public String WCRIKeyRel(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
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

    public String WCRIKeyRelSQL(RI_AUTO_SAMP_RELATION relation, boolean isSiteManaged) {
        String result = "";
        String strSiteCode = "";
        if (isSiteManaged) {
            strSiteCode = " AND (RI.SITE_CODE = RM.SITE_CODE) ";
        }
        switch (relation) {
            case krPNtoSN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.SUPPLIER = RM.SUPPLIER)" + strSiteCode;
                break;
            case krPNtoMAN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.MANUFACTURER = RM.MANUFACTURER)";
                break;
            case krPNtoSNtoMAN:
                result = "(RI.PART_NUMBER = RM.PART_NUMBER) AND (RI.SUPPLIER = RM.SUPPLIER) AND (RI.MANUFACTURER = RM.MANUFACTURER)"
                        + strSiteCode;
                break;
            case krMANOnly:
                result = "(RI.MANUFACTURER = RM.MANUFACTURER)";
                break;
            case krPFAMtoSN:
                result = "(RI.PART_FAMILY = RM.PART_FAMILY) AND (RI.SUPPLIER = RM.SUPPLIER)" + strSiteCode;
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

    public List<String> getChildBusinessUnits(String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select BUSINESS_UNIT from G_BUSINESS_UNIT ");
        sql.append("where (R_STATUS = 'A') ");
        sql.append("  and (PARENT_BU = :businessUnit) ");
        sql.append("  and (BUSINESS_UNIT <> PARENT_BU) ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<String> response = query.list();
        return response;
    }

    public String GetPBUBusinessUnitINClause(String businessUnit,
            String sqlOperator,
            String busiessUnitColumnName,
            boolean useMaster,
            String mbu
            ) {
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
