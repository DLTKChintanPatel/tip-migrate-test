// LINT_TAG 5AC3A1324BB76CA6058C4A14C97A2342D5AA89C5CD3195D17024D19789012CF4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.InterfaceAgentOptions;
import com.tiptech.tipqadatamodel.domain.TAutoSampOptions;
import com.tiptech.tipqadatamodel.domain.TDpmResultsOptions;
import com.tiptech.tipqadatamodel.domain.TEscalationOptions;
import com.tiptech.tipqadatamodel.domain.TLaborDataSyncOptions;
import com.tiptech.tipqadatamodel.domain.TPODetailOptions;
import com.tiptech.tipqadatamodel.domain.TRIRoutingsOptions;
import com.tiptech.tipqadatamodel.domain.TRIWarningOptions;
import com.tiptech.tipqadatamodel.domain.TSRLetterDistributionOptions;
import com.tiptech.tipqadatamodel.domain.TSRMonthlyResultOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.concurrent.TimeUnit;

import static java.lang.Integer.parseInt;
import static java.lang.Long.parseLong;

/**
 * @author mob
 * @author touhid
 */
public class AgentUtil {

    public static TimeUnit convertScheduleType(String scheduleType) {
        if ("MINUTES".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.MINUTES;
        } else if ("HOURS".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.HOURS;
        } else if ("DAYS".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.DAYS;
        } else {
            return TimeUnit.MINUTES;
        }
    }

    /**
     * @param nextStartTimeStamp next Start time in timeStamp
     * @param type             schedule type
     * @param interval         schedule interval
     * @return AgentScheduleDTO
     */
    public static AgentScheduleDTO calculateSchedule(
            long nextStartTimeStamp,
            String type,
            String interval,
            Date currentDBDate) {
        // time calculator
        // returns long delay, long initial delay, TimeUnit timeUnit

        long currentTimeStamp = currentDBDate.getTime();

        // both lapse and delay has been calculated in seconds
        long delay = 60L;

        // calculate agent schedule
        long lapse = nextStartTimeStamp - currentTimeStamp;
        switch (type) {
            case "Minutes":
                delay *= parseLong(interval);
                break;

            case "Hours":
                delay *= parseLong(interval) * 60L ;
                break;

            case "Daily":
                delay *= 60L * 24L;
                break;

            case "Weekly":
                delay *= 60L * 24L * 7L;
                break;


            case "Monthly":
                delay *= 60L * 24L * 30L;
                break;

            default:
                break;

        }
        long unitToSecond = 1000;
        lapse = (lapse + unitToSecond - 1)/unitToSecond;

        return new AgentScheduleDTO(
                lapse,
                delay,
                TimeUnit.SECONDS);
    }

    /**
     * @param lastRunTime Last time it was run or null
     * @param scheduleType             schedule type
     * @param scheduleInterval         schedule interval
     * @return nextStartTime
     */
    public static Date calculateNextRunTime(Date lastRunTime, String scheduleType, String scheduleInterval, Date currentDBDate) throws Exception {
        if (lastRunTime == null) {
            lastRunTime = currentDBDate;
        }

        Date nextStartTime = null;
        Calendar calendar;
        Date parsedDate;
        int am_pmValue = 0;
        long currentTimeStamp = lastRunTime.getTime();
        long interval;
        Long nextStartTimeStamp = null;
        long unitToMiliSecond = 60000;
        SimpleDateFormat formatter;
        String strDate;
        String[] timeValues = scheduleInterval.split(":");

        if (timeValues.length > 3 && timeValues[3].length() > 2 && "PM".equals(timeValues[3].substring(2))) {
            am_pmValue = 1;
        }


        switch (scheduleType) {
            case "Minutes":
                interval = parseLong(scheduleInterval) * unitToMiliSecond;
                nextStartTimeStamp = currentTimeStamp + interval;
                break;

            case "Hours":
                interval = parseLong(scheduleInterval) * 60 * unitToMiliSecond;
                nextStartTimeStamp = currentTimeStamp + interval;
                break;

            case "Daily":
                formatter = new SimpleDateFormat("MM/dd/yyyy ");
                strDate = formatter.format(new Date(currentTimeStamp));
                parsedDate = new SimpleDateFormat("MM/dd/yyyy hh:mm:ssa")
                        .parse(strDate + scheduleInterval);
                nextStartTimeStamp = parsedDate.getTime();
                if (nextStartTimeStamp < currentTimeStamp) {
                    nextStartTimeStamp += (24 * 60 * unitToMiliSecond);
                }
                break;

            case "Weekly":
                calendar = Calendar.getInstance();
                calendar.setTime(lastRunTime);
                int dayOfWeek = (parseInt(timeValues[0])) % 7 + 1;

                calendar.set(Calendar.DAY_OF_WEEK, dayOfWeek);
                calendar.set(Calendar.HOUR, parseInt(timeValues[1]));
                calendar.set(Calendar.MINUTE, parseInt(timeValues[2]));
                calendar.set(Calendar.SECOND, parseInt(timeValues[3].substring(0, 2)));
                calendar.set(Calendar.AM_PM, am_pmValue);

                nextStartTimeStamp = calendar.getTime().getTime();

                if (nextStartTimeStamp < currentTimeStamp) {
                    nextStartTimeStamp += (7 * 24 * 60 * unitToMiliSecond);
                }
                break;
            case "Monthly":
                calendar = Calendar.getInstance();
                calendar.setTime(lastRunTime);
                int dayOfMonth = parseInt(timeValues[0]);

                calendar.set(Calendar.DAY_OF_MONTH, dayOfMonth);
                calendar.set(Calendar.HOUR, parseInt(timeValues[1]));
                calendar.set(Calendar.MINUTE, parseInt(timeValues[2]));
                calendar.set(Calendar.SECOND, parseInt(timeValues[3].substring(0, 2)));
                calendar.set(Calendar.AM_PM, am_pmValue);

                if (calendar.getTime().getTime() < currentTimeStamp) {
                    calendar.add(Calendar.MONTH, 1);
                }
                nextStartTimeStamp = calendar.getTime().getTime();
                break;

            default:
                break;

        }
        nextStartTime = new Date(nextStartTimeStamp);

        return nextStartTime;
    }
    public static String getScheduleType (AgentInfoDTO agent){
        String scheduleType = "";
        String interfaceType = agent.getInterfaceType();
        String agentType = agent.getAgentType();
        switch (interfaceType){
            case "CRONS" :
                switch(agentType){
                    case "RIROUTINGS":
                        TRIRoutingsOptions riRoutingsOptions;
                        riRoutingsOptions = agent.getAgentOptions().riRoutingsOptions;
                        scheduleType = riRoutingsOptions.scheduleType;
                        break;
                    case "PODETAIL":
                        TPODetailOptions poDetailOptions = agent.getAgentOptions().poDetailOptions;
                        scheduleType = poDetailOptions.scheduleType;
                        break; 
                    case "DPM":
                        TDpmResultsOptions dpmResultOptions = agent.getAgentOptions().dpmResultOptions;
                        scheduleType = dpmResultOptions.scheduleType;
                        break;
                    case "SRLETTERDIST":
                        TSRLetterDistributionOptions srLetterDistOptions = agent.getAgentOptions().srLetterDistOptions;
                        scheduleType = srLetterDistOptions.scheduleType;
                        break;
                    case "SRMNTHRSLT":
                        TSRMonthlyResultOptions srMonthlyResultOptions = agent.getAgentOptions().srMonthlyResultOptions;
                        scheduleType = srMonthlyResultOptions.scheduleType;
                        break;
                    case "ESCALATION":
                        TEscalationOptions tEscalationOptions = agent.getAgentOptions().tEscalationOptions;
                        scheduleType = tEscalationOptions.scheduleType;
                        break;
                    case "AUTOSAMP":
                        TAutoSampOptions autoSampOptions = agent.getAgentOptions().autoSampOptions;
                        scheduleType = autoSampOptions.scheduleType;
                        break;
                    case "LaborDataSync":
                        TLaborDataSyncOptions laborDataSyncOptions = agent.getAgentOptions().laborDataSyncOptions;
                        scheduleType = laborDataSyncOptions.scheduleType;
                        break;
                    default:
                        break;
                }
                break;
            case "REPORTS":
                switch(agentType){
                    case "RIWARNING" :
                        TRIWarningOptions riWarningOptions;
                        riWarningOptions = agent.getAgentOptions().tRIWarningOptions;
                        scheduleType = riWarningOptions.scheduleType;
                        break;
                    default:
                        break;
                }
                break;
            default :
                InterfaceAgentOptions agentOptions;
                agentOptions = agent.getAgentOptions().interfaceAgentOptions;
                scheduleType = (agentOptions!= null) ? agentOptions.scheduleType : "";
                break;
        }
        return scheduleType;
    }
    public static String getScheduleInterval (AgentInfoDTO agent){
        String scheduleInterval = "";
        String interfaceType = agent.getInterfaceType();
        String agentType = agent.getAgentType();
        switch (interfaceType){
            case "CRONS" :
                switch(agentType){
                    case "RIROUTINGS":
                        TRIRoutingsOptions riRoutingsOptions;
                        riRoutingsOptions = agent.getAgentOptions().riRoutingsOptions;
                        scheduleInterval = riRoutingsOptions.scheduleInterval;
                        break;
                    case "PODETAIL":
                        TPODetailOptions poDetailOptions = agent.getAgentOptions().poDetailOptions;
                        scheduleInterval = poDetailOptions.scheduleInterval;
                        break; 
                    case "DPM":
                        TDpmResultsOptions dpmResultOptions = agent.getAgentOptions().dpmResultOptions;
                        scheduleInterval = dpmResultOptions.scheduleInterval;
                        break;
                    case "SRMNTHRSLT":
                        TSRMonthlyResultOptions srMonthlyResultOptions = agent.getAgentOptions().srMonthlyResultOptions;
                        scheduleInterval = srMonthlyResultOptions.scheduleInterval;
                        break;
                    case "SRLETTERDIST":
                        TSRLetterDistributionOptions srLetterDistOptions = agent.getAgentOptions().srLetterDistOptions;
                        scheduleInterval = srLetterDistOptions.scheduleInterval;
                        break;
                    case "ESCALATION":
                        TEscalationOptions tEscalationOptions = agent.getAgentOptions().tEscalationOptions;
                        scheduleInterval = tEscalationOptions.scheduleInterval;
                        break;
                    case "AUTOSAMP":
                        TAutoSampOptions autoSampOptions = agent.getAgentOptions().autoSampOptions;
                        scheduleInterval = autoSampOptions.scheduleInterval;
                        break;
                    case "LaborDataSync":
                        TLaborDataSyncOptions laborDataSyncOptions = agent.getAgentOptions().laborDataSyncOptions;
                        scheduleInterval = laborDataSyncOptions.scheduleInterval;
                        break;
                    default:
                        break;
                }
                break;
            case "REPORTS":
                switch(agentType){
                    case "RIWARNING" :
                        TRIWarningOptions riWarningOptions;
                        riWarningOptions = agent.getAgentOptions().tRIWarningOptions;
                        scheduleInterval = riWarningOptions.scheduleInterval;
                        break;
                    default :
                        break;
                }
            default :
                InterfaceAgentOptions agentOptions = agent.getAgentOptions().interfaceAgentOptions;
                if(agentOptions != null && agentOptions.scheduleInterval != null) {
                    scheduleInterval = agentOptions.scheduleInterval;
                }
                break;
        }
        return scheduleInterval;
    }
    public static String getStartingLog(AgentInfoDTO agent){
        
        String message = "";
        String agentType = agent.getAgentType();
        if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue())) {
            message =  "Started " + agentType + " Interface to Staging " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue())) {
            message =  "Started " + agentType + " Interface to Staging " ;
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue())) {
            message =  "Started " + agentType + " Interface to Staging " ;
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue())) {
            message =  "Started " + agentType + " TipQa to Interface " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue())) {
            message =  "Started " + agentType + " TipQa to Interface " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue())) {
            message =  "Started " + agentType + " TipQa to Deltek Interface " ;
        } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
            message = "Started " + agentType + " ";
        } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
            message = "Started " + agentType + " ";
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.D365TOQA.getValue())) {
            message =  "Started " + agentType + " Interface to Staging " ;
        }  else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOD365.getValue())) {
            message =  "Started " + agentType + " TipQa to D365 Interface " ;
        }
        
        return message;
    }
    public static String getCompletionLog (AgentInfoDTO agent) {
        
        String message = "";
        String agentType = agent.getAgentType();
        if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue())) {
            message =  "Completed " + agentType + " Interface to Staging " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue())) {
            message =  "Completed " + agentType + " Interface to Staging " ;       
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue())) {
            message =  "Completed " + agentType + " Interface to Staging " ;
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue())) {
            message =  "Completed " + agentType + " TipQa to Interface " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue())) {
            message =  "Completed " + agentType + " TipQa to Interface " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATODELTEK.getValue())) {
            message =  "Completed " + agentType + " TipQa to Deltek Interface " ;
        } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
            message = "Completed " + agentType + " ";
        } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
            message = "Completed " + agentType + " ";
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.D365TOQA.getValue())) {
            message =  "Completed " + agentType + " Interface to Staging " ;
        } else if(agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOD365.getValue())) {
            message =  "Completed " + agentType + " TipQa to D365 Interface " ;
        }
        
        return message ;
    }
    public static String getErrorLog (AgentInfoDTO agent) {
        String message = "";
        if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue())) {
            message =  "Error " + agent.getMrpType().toLowerCase() + "ToTipQaService.processAgent " +agent.getAgentType() + " " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue())) {
            message =  "Error " + agent.getMrpType().toLowerCase() + "ToTipQaService.processAgent " +agent.getAgentType() + " " ;
        } else if (agent.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOORACLE.getValue())) {
            message =  "Error " + agent.getMrpType().toLowerCase() + "TipQa to Interface.processAgenet " +agent.getAgentType() + " " ;
        } else if(EnumTypes.MRP_TYPE.CRONS.getValue().equals(agent.getMrpType())) {
            message = "Error " + agent.getAgentType().toLowerCase() + " processAgent ";
        } else if (EnumTypes.MRP_TYPE.REPORTS.getValue().equals(agent.getMrpType())) {
            message = "Errot " + agent.getAgentType().toLowerCase() + " processAgent " ;
        }
       
        return message ;
    }
    public static String getAgentStatusMessage (GAgentStatus status, AgentInfoDTO agent) {
        String message = "";
        if (EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus())) {
            message = "Failed to process Agent. " + agent.getAgentType() + " is Already Running" ;
        } else if (EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(status.getAgentStatus())) {
            message = "Failed to process Agent. " + agent.getAgentType() + " is Stopped";
        }
        return message;
    }
}
