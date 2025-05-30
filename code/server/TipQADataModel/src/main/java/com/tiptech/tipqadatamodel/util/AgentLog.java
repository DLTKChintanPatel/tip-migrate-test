// LINT_TAG 4A27094CCC59B90196FA9D7E03A13338E5231485F83DE0F8AC5372E56F037FE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.AgentLogDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogListResponseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.BACKGROUND_AGENT_LOG_OPTION;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import jakarta.servlet.ServletContext;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.Callable;

/**
 *
 * @author mob
 */
@Component(value = "AgentLog")
@Scope("singleton")
public class AgentLog {

    final static Logger logger = LogManager.getLogger(AgentLog.class);
    final static int LOG_TRACE_SIZE_LIMIT = 255;

    @Autowired
    private AgentLogDAO agentLogDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private ServletContext context;

    public AgentLogListResponseDTO getAgentLog(String businessUnit, String serviceType, String processType, String agentType) throws SQLException, IOException {
        return getAgentLog(businessUnit, serviceType, processType, agentType, null, null, true);
    }

    public AgentLogListResponseDTO getAgentLog(String businessUnit, String serviceType, String processType, String agentType,
            Long skipRows, Long takeRows, Boolean requireTotalCount) throws SQLException, IOException {
        AgentLogListResponseDTO response = new AgentLogListResponseDTO();

        List<AgentLogDTO> agentLogs = agentLogDAO.getAgentLog(businessUnit, serviceType, processType, agentType, skipRows, takeRows);
        response.setAgentLogList(agentLogs);
        if(requireTotalCount != null && requireTotalCount) {
            response.setTotalCount(agentLogDAO.getAgentLogCount(businessUnit, serviceType, processType, agentType));
        }
        return response;
    }

    public long pushAgentLog(AgentLogDTO agentLogDTO, boolean notFirstLog) throws SQLException, IOException {
        //return interfaceDAO.pushAgentLog(agentLogDTO, insertOnlyDetail);

        writeAgentLog(agentLogDTO);
        return new Callable() {
            long response = 0L;
            public long callable() {
                try {
                    response = agentLogDAO.pushAgentLog(agentLogDTO, !notFirstLog);
                }
                catch (Exception e) {
                    logger.error("Exception Occured in pushAgentLog: " + e.getMessage(), e);
                    e.printStackTrace();
                }
                return response;
            }

            @Override
            public Object call() throws Exception {
                throw new Exception("Exception Occured in pushAgentLog");
            }
        }.callable();

    }

    public long pushAgentLog(List<AgentLogDTO> agentLogDTOs, boolean notFirstLog) throws SQLException, IOException {
        writeAgentLog(agentLogDTOs);
        return new Callable() {
            long response = 0L;
            public long callable() {
                try {
                    response = agentLogDAO.pushAgentLog(agentLogDTOs, !notFirstLog);
                }
                catch (Exception e) {
                    logger.error("Exception Occured in pushAgentLog: " + e.getMessage(), e);
                    e.printStackTrace();
                }
                return response;
            }

            @Override
            public Object call() throws Exception {
                throw new Exception("Exception Occured in pushAgentLog");
            }
        }.callable();

    }

    public long pushAgentLog(String serviceType, String processType, String businessUnit, String agentType, int logLevel, String logTrace) throws SQLException, IOException {
        AgentLogDTO agentLogDTO = new AgentLogDTO();
        agentLogDTO.setServiceType(serviceType);
        agentLogDTO.setProcessType(processType);
        agentLogDTO.setBusinessUnit(businessUnit);
        agentLogDTO.setAgentType(agentType);
        agentLogDTO.setLogLevel(logLevel);
        agentLogDTO.setLogTrace(logTrace);
        return pushAgentLog(agentLogDTO, false);
    }

    public long pushFirstAgentLog(AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {

        long response = 0L;

        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);


        //Ignore the incoming log trace if higher than asked by agent
        //Push the header log only if incoming log level is less than or equal to Agent Option's log setting
        if (logOption != null && ((logLevel.getValue() >= 0) && (logOption.getIntValue() >= 0)) && (logLevel.getValue() < logOption.getIntValue())) {

            AgentLogDTO agentLogDTO = new AgentLogDTO(agentInfo.getMrpType(),
                    agentInfo.getInterfaceType(), agentInfo.getAgentType(),
                    agentInfo.getBusinessUnit(), logLevel.getValue(), logTrace);

            if (!Objects.isNull(agentLogDTO)) {
                response = pushAgentLog(agentLogDTO, false);
            }
        }

        return response;
    }
    public long pushFirstAgentLog(AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, String stackTraceDetailed) throws SQLException, IOException {

        long response = 0L;

        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);


        //Ignore the incoming log trace if higher than asked by agent
        //Push the header log only if incoming log level is less than or equal to Agent Option's log setting
        if (logOption != null && ((logLevel.getValue() >= 0) && (logOption.getIntValue() >= 0)) && (logLevel.getValue() < logOption.getIntValue())) {

            AgentLogDTO agentLogDTO = new AgentLogDTO(agentInfo.getMrpType(),
                    agentInfo.getInterfaceType(), agentInfo.getAgentType(),
                    agentInfo.getBusinessUnit(), logLevel.getValue(), logTrace, stackTraceDetailed);

            if (!Objects.isNull(agentLogDTO)) {
                response = pushAgentLog(agentLogDTO, false);
            }
        }

        return response;
    }

    public long pushFirstAgentLog(AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, Boolean forceLog) throws SQLException, IOException {

        long response = 0L;

        if (logLevel.getValue() >= 0 && forceLog) {

            AgentLogDTO agentLogDTO = new AgentLogDTO(agentInfo.getMrpType(),
                    agentInfo.getInterfaceType(), agentInfo.getAgentType(),
                    agentInfo.getBusinessUnit(), logLevel.getValue(), logTrace);

            if (!Objects.isNull(agentLogDTO)) {
                response = pushAgentLog(agentLogDTO, false);
            }
        }

        return response;
    }



    private BACKGROUND_AGENT_LOG_OPTION getLogOption(AgentInfoDTO agentInfo) {
        BACKGROUND_AGENT_LOG_OPTION logOption = null;
        List<EnumTypes.MRP_TYPE> mrpTypesDefault = getInterfaceOptionMrpTypes();

        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.CRONS.getValue())) {
            switch (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType())) {
                case RI_ROUTINGS:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().riRoutingsOptions.errorLoggingName);
                    break;
                case ESCALATION:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().tEscalationOptions.errorLoggingName);
                    break;
                case PODETAIL:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().poDetailOptions.errorLoggingName);
                    break;
                case SR_MONTHLY_RESULT:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().gettSrMonthlyResultOptions().errorLoggingName);
                    break;
                case SR_LETTER_DISTRIBUTION:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().getSrLetterDistOptions().errorLoggingName);
                    break;
                case DPM_RESULTS:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().getDpmResultOptions().errorLoggingName);
                    break;
                case AUTOSAMP:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().autoSampOptions.errorLoggingName);
                    break;
                case LABOR_DATA_SYNC:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().laborDataSyncOptions.errorLoggingName);
                    break;
                default: break;
            }

        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.REPORTS.getValue())) {
            switch (EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType())) {
                case RIWARNING:
                    logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().tRIWarningOptions.errorLoggingName);
                    break;
                default: break;
            }
        } else if (ifDefaultErrorLogging(mrpTypesDefault, agentInfo.getMrpType())){
            logOption = BACKGROUND_AGENT_LOG_OPTION.getType(agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName);
        }

        return logOption;
    }

    public long pushNextAgentLog(InterfaceAgentLogDTO logs, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws Exception {
        return pushNextAgentLog(logs.getLogId(), logs.getAgentInfo(), logLevel, logTrace);
    }

    public long pushNextAgentLog(long logId, AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws SQLException, IOException {

        long response = 0L;

        //Push the detail log only if header exists
        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);
        if (logId > 0L && logOption != null && (logOption.getIntValue() > logLevel.getValue()) ) {
            AgentLogDTO agentLogDTO = new AgentLogDTO(logId, logLevel.getValue(), logTrace);
            agentLogDTO.setAgentInfo(agentInfo);
            if (!Objects.isNull(agentLogDTO)) {
                agentLogDTO.setLogIdForEachRun(logId);
                response = pushAgentLog(agentLogDTO, true);
            }
        }

        return response;
    }

    public long pushNextAgentLog(long logId, AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, String logTraceDetailed) throws SQLException, IOException {

        long response = 0L;

        //Push the detail log only if header exists
        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);
        if (logId > 0L && logOption != null && (logOption.getIntValue() > logLevel.getValue()) ) {
            AgentLogDTO agentLogDTO = new AgentLogDTO(logId, logLevel.getValue(), logTrace, logTraceDetailed);
            agentLogDTO.setAgentInfo(agentInfo);
            if (!Objects.isNull(agentLogDTO)) {
                agentLogDTO.setLogIdForEachRun(logId);
                response = pushAgentLog(agentLogDTO, true);
            }
        }

        return response;
    }

    public long pushNextAgentLog(long logId, AgentInfoDTO agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, Boolean forceLog) throws SQLException, IOException {

        long response = 0L;

        //Push the detail log only if header exists
        if(logId == 0 && forceLog) {
            pushFirstAgentLog(agentInfo, logLevel,logTrace,forceLog);
        }
        else if (logId > 0L && forceLog ) {
            AgentLogDTO agentLogDTO = new AgentLogDTO(logId, logLevel.getValue(), logTrace);
            agentLogDTO.setAgentInfo(agentInfo);
            if (!Objects.isNull(agentLogDTO)) {
                agentLogDTO.setLogIdForEachRun(logId);
                response = pushAgentLog(agentLogDTO, true);
            }
        }

        return response;
    }


    public Boolean addNextAgentLogForced(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs){
        Boolean response = true;
        try {
            AgentLogDTO agentLog = new AgentLogDTO(logId, logLevel.getValue(), logTrace, dateUtils.getCurrentUTCDate());
            agentLog.setAgentInfo(agentInfo);
            logs.add(agentLog);
            if(logs.size()>100){
               pushAgentLog(logs, true);
               logs.clear();
           }
        } catch (Exception ex) {
            response = false;
        }
        return response;
    }

    public Boolean addNextAgentLogSplittingLogTrace(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs){
        /// Updated AgentLogDetails for filtering according to log level.
        Boolean response = true;
        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);

        try {
            List<String> logTraceList = StringHelper.splitEquallyWithRegex(logTrace, "\n", LOG_TRACE_SIZE_LIMIT);
            Collections.reverse(logTraceList);// as we are showing logs in reverse order

            if (logOption != null && (logOption.getIntValue() > logLevel.getValue()) ) {
                Date currentDBDate =  dateUtils.getCurrentUTCDate();
                for(String subLogTrace: logTraceList) {
                    AgentLogDTO agentLog = new AgentLogDTO(logId, logLevel.getValue(), subLogTrace, currentDBDate);
                    agentLog.setAgentInfo(agentInfo);
                    logs.add(agentLog);
                }
            }
            if(logs.size()>100){
               pushAgentLog(logs, true);
               logs.clear();
           }
        } catch (Exception ex) {
            response = false;
        }
        return response;
    }

    public Boolean addNextAgentLog(InterfaceAgentLogDTO logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace) throws Exception {
        return addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), logLevel, logTrace, logDTO.getLogs());
    }

    // Overloaded method with groupingId for thread-safe logging
    public Boolean addNextAgentLog(InterfaceAgentLogDTO logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, Long groupingId) throws Exception {
        return addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), logLevel, logTrace, logDTO.getLogs(), groupingId);
    }

    public Boolean addNextAgentLog(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs){
        // Delegate to overloaded method with null groupingId for backward compatibility
        return addNextAgentLog(agentInfo, logId, logLevel, logTrace, logs, (Long)null);
    }

    // Overloaded method with groupingId for thread-safe logging
    public Boolean addNextAgentLog(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs, Long groupingId){
        /// Updated AgentLogDetails for filtering according to log level.
        Boolean response = true;
        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);

        try {
            if (logOption != null && (logOption.getIntValue() > logLevel.getValue()) ) {
                AgentLogDTO agentLog = new AgentLogDTO(logId, logLevel.getValue(), logTrace, dateUtils.getCurrentUTCDate());
                agentLog.setAgentInfo(agentInfo);
                // Set groupingId if provided for thread-based ordering
                if (groupingId != null) {
                    agentLog.setGroupingId(groupingId);
                }
                logs.add(agentLog);
            }
            if(logs.size()>100){
               pushAgentLog(logs, true);
               logs.clear();
           }
        } catch (Exception ex) {
            response = false;
        }
        return response;
    }

    public Boolean addNextAgentLog(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs, String logTraceDetailed){
        // Delegate to overloaded method with null groupingId for backward compatibility
        return addNextAgentLog(agentInfo, logId, logLevel, logTrace, logs, logTraceDetailed, (Long)null);
    }

    // Overloaded method with groupingId for thread-safe logging with detailed trace
    public Boolean addNextAgentLog(AgentInfoDTO agentInfo, long logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL logLevel, String logTrace, List<AgentLogDTO> logs, String logTraceDetailed, Long groupingId){
        /// Updated AgentLogDetails for DetailedLogTrace
        Boolean response = true;
        BACKGROUND_AGENT_LOG_OPTION logOption = getLogOption(agentInfo);

        try {
            if (logOption != null && (logOption.getIntValue() > logLevel.getValue()) ) {
                AgentLogDTO agentLog;
                if("".equals(logTraceDetailed)){
                    agentLog = new AgentLogDTO(logId, logLevel.getValue(), logTrace, dateUtils.getCurrentUTCDate(), logTrace);
                } else{
                    agentLog = new AgentLogDTO(logId, logLevel.getValue(), logTrace, dateUtils.getCurrentUTCDate(), logTraceDetailed);
                }
                agentLog.setAgentInfo(agentInfo);
                // Set groupingId if provided for thread-based ordering
                if (groupingId != null) {
                    agentLog.setGroupingId(groupingId);
                }
                logs.add(agentLog);
            }
            if(logs.size()>100){
               pushAgentLog(logs, true);
               logs.clear();
           }
        } catch (Exception ex) {
            response = false;
        }
        return response;
    }

     public List<AgentLogDTO> getAgentLogUpdates(String businessUnit, String serviceType, String processType, String agentType, long lastLogId) throws SQLException, IOException {
        List<AgentLogDTO> agentLogs = agentLogDAO.getAgentLogUpdates(businessUnit, serviceType, processType, agentType, lastLogId);
        return agentLogs;
    }

    private String getLogTrace(AgentLogDTO agentLogDTO) {
        String logTraceToPrint = "";
        if(agentLogDTO.getLogTraceDetailed() == null || "".equals(agentLogDTO.getLogTraceDetailed())){
            logTraceToPrint = agentLogDTO.getLogTrace();
        } else{
            logTraceToPrint = agentLogDTO.getLogTraceDetailed();
        }
        return logTraceToPrint;
    }

    public void writeAgentLog(AgentLogDTO agentLogDTO) {

        try {
            SimpleDateFormat formatter = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");
            Date logDate = agentLogDTO.getLogDate();
            if (logDate == null) {
                logDate = dateUtils.getCurrentUTCDate();
            }
            String logTraceToPrint = getLogTrace(agentLogDTO);

            String log = formatter.format(logDate) + " " +
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.getType(agentLogDTO.getLogLevel()).toString() + " " +
                    logTraceToPrint + "\r\n";

            if (Objects.isNull(agentLogDTO.getBusinessUnit()) ||
                    Objects.isNull(agentLogDTO.getServiceType()) ||
                    Objects.isNull(agentLogDTO.getProcessType()) ||
                    Objects.isNull(agentLogDTO.getAgentType())) {
                String def = "Default";
                agentLogDTO.setBusinessUnit(def);
                agentLogDTO.setServiceType(def);
                agentLogDTO.setProcessType(def);
                agentLogDTO.setAgentType(def);
            }

            Calendar calendar = Calendar.getInstance();
            calendar.setTime(logDate);

            String contextPath = context.getRealPath("");
            String filePath = contextPath + "WEB-INF" + File.separator +
                    "log" + File.separator +
                    calendar.get(calendar.YEAR) + File.separator +
                    agentLogDTO.getBusinessUnit() + File.separator +
                    agentLogDTO.getServiceType() + File.separator +
                    agentLogDTO.getProcessType() + File.separator +
                    agentLogDTO.getAgentType();

            File dir = new File(filePath);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = String.format("%02d.txt", calendar.get(calendar.MONTH) + 1);
            FileWriter writer = new FileWriter(filePath + File.separator + fileName, true);
            writer.append(log);
            writer.flush();
            writer.close();
        } catch (Exception ex) {
            logger.error("Exception Occured in pushAgentLog: " + ex.getMessage(), ex);
            ex.printStackTrace();
        }
    }

    public void writeAgentLog(List<AgentLogDTO> agentLogDTOs) {
        SimpleDateFormat formatter = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss");

        if (agentLogDTOs == null || agentLogDTOs.isEmpty()) {
            return;
        }

        try {

            StringBuilder sb = new StringBuilder();
            Date currentDbDate = dateUtils.getCurrentUTCDate();
            for (AgentLogDTO agentLogDTO : agentLogDTOs) {
                Date logDate = agentLogDTO.getLogDate();
                if (logDate == null) {
                    logDate = currentDbDate;
                }
                String logTraceToPrint = getLogTrace(agentLogDTO);

                sb.append(formatter.format(logDate) + " " +
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.getType(agentLogDTO.getLogLevel()).toString() + " " +
                        logTraceToPrint + "\r\n");
            }

            AgentLogDTO agentLogDTO = agentLogDTOs.get(0);
            Date logDate = agentLogDTO.getLogDate();
            if (logDate == null) {
                logDate = currentDbDate;
            }

            if (Objects.isNull(agentLogDTO.getBusinessUnit()) ||
                    Objects.isNull(agentLogDTO.getServiceType()) ||
                    Objects.isNull(agentLogDTO.getProcessType()) ||
                    Objects.isNull(agentLogDTO.getAgentType())) {
                String def = "Default";
                agentLogDTO.setBusinessUnit(def);
                agentLogDTO.setServiceType(def);
                agentLogDTO.setProcessType(def);
                agentLogDTO.setAgentType(def);
            }

            Calendar calendar = Calendar.getInstance();
            calendar.setTime(logDate);

            String contextPath = context.getRealPath("");
            String filePath = contextPath + File.separator +
                    "WEB-INF" + File.separator +
                    "log" + File.separator +
                    calendar.get(calendar.YEAR) + File.separator +
                    agentLogDTO.getBusinessUnit() + File.separator +
                    agentLogDTO.getServiceType() + File.separator +
                    agentLogDTO.getProcessType() + File.separator +
                    agentLogDTO.getAgentType();

            File dir = new File(filePath);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String fileName = String.format("%02d.txt", calendar.get(calendar.MONTH) + 1);
            FileWriter writer = new FileWriter(filePath + File.separator + fileName, true);
            writer.append(sb.toString());
            writer.flush();
            writer.close();
        } catch (Exception ex) {
            logger.error("Exception Occured in pushAgentLog: " + ex.getMessage(), ex);
            ex.printStackTrace();
        }
    }

    private List<EnumTypes.MRP_TYPE> getInterfaceOptionMrpTypes(){
        List<EnumTypes.MRP_TYPE> mrpTypes = new ArrayList<>();
        mrpTypes.add(EnumTypes.MRP_TYPE.ORACLE);
        mrpTypes.add(EnumTypes.MRP_TYPE.DELTEK);
        mrpTypes.add(EnumTypes.MRP_TYPE.TIPQA);
        mrpTypes.add(EnumTypes.MRP_TYPE.SAP);
        mrpTypes.add(EnumTypes.MRP_TYPE.D365);
        return mrpTypes;
    }

    private boolean ifDefaultErrorLogging(List<EnumTypes.MRP_TYPE> mrpTypes, String currentMrpType){
        for (EnumTypes.MRP_TYPE mrpType : mrpTypes) {
            if(mrpType.getValue().equals(currentMrpType)){
                return true;
            }
        }
        return false;
    }
}
