// LINT_TAG 856577F1CF5F99DF64EE8926163EB45B24A31F12F00E1F46354BB4F9B9010CCE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;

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
            String interval) {
        // time calculator
        // returns long delay, long initial delay, TimeUnit timeUnit

        long currentTimeStamp = new Date().getTime();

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
    public static Date calculateNextRunTime(Date lastRunTime, String scheduleType, String scheduleInterval) throws Exception {
        if (lastRunTime == null) {
            lastRunTime = new Date();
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
}
