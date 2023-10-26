// LINT_TAG E0F33B0B66E874EF56BA39962916F8CBC4C2110811128C01B8AB2C9219177468
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import org.hibernate.query.NativeQuery;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import static java.lang.Integer.parseInt;
import static java.lang.Long.parseLong;
import static java.util.Objects.isNull;

/**
 * @author muntasir
 */
public class AgentUtil {

    private static String DEFAULT_LAST_RUN = "1970-01-01 01:00:00";
    private static SimpleDateFormat simpleDateFormatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
    public static Integer DB_IN_CLAUSE_LIMIT = 1000; //Maximum limit for in clause query in Oracle is 1000

    public static Map<String, Boolean> interfaceAgentInterruptMap = new HashMap<>();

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
                interval = parseLong(scheduleInterval) * 60L * unitToMiliSecond;
                nextStartTimeStamp = currentTimeStamp + interval;
                break;

            case "Daily":
                formatter = new SimpleDateFormat("MM/dd/yyyy ");
                strDate = formatter.format(new Date(currentTimeStamp));
                parsedDate = new SimpleDateFormat("MM/dd/yyyy hh:mm:ssa")
                        .parse(strDate + scheduleInterval);
                nextStartTimeStamp = parsedDate.getTime();
                if (nextStartTimeStamp < currentTimeStamp) {
                    nextStartTimeStamp += (24L * 60L * unitToMiliSecond);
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

    public static Date setLastRanQueryParam(NativeQuery query, Date lastRan) {
        if (!isNull(lastRan)) {
            query.setParameter("lastRan", simpleDateFormatter.format(lastRan));
        } else {
            lastRan = DateUtils.getDateFromISOString(DEFAULT_LAST_RUN);
        }
        return lastRan;
    }
    public static String getStackTraceMessage(Exception e){
        String stackTraceMessage = "";
        StringWriter errors = new StringWriter();
        e.printStackTrace(new PrintWriter(errors));
        stackTraceMessage = errors.toString();
        return stackTraceMessage;
    }

    private static String getForceStopMapKey(AgentInfoDTO agentInfo) {
        return  agentInfo.getBusinessUnit() + "#" + agentInfo.getMrpType() + "#"
                + agentInfo.getAgentType() + "#" + agentInfo.getInterfaceType();
    }

    public static boolean shouldForceStopAgent(AgentInfoDTO agentInfo) {
        String agentKey = getForceStopMapKey(agentInfo);
        return interfaceAgentInterruptMap.containsKey(agentKey);
    }

    public static void forceStopAgent(AgentInfoDTO agentInfo) {
        String agentKey = getForceStopMapKey(agentInfo);
        interfaceAgentInterruptMap.put(agentKey, true);
    }

    public static void removeAgentToForceStop(AgentInfoDTO agentInfo) {
        String agentKey = getForceStopMapKey(agentInfo);
        interfaceAgentInterruptMap.remove(agentKey);
    }

    public static boolean isAgentUsingRestService(String mrpType, String mrpVersion) {
        return mrpType.equals(EnumTypes.MRP_TYPE.SAP.getValue()) || mrpType.equals(EnumTypes.MRP_TYPE.D365.getValue()) ;
               // (mrpType.equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && mrpVersion.startsWith("V8"));
    }



}
