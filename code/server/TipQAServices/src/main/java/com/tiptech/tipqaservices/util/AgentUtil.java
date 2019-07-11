// LINT_TAG 285E2E09C7256046263E27B46E2B8707D31B892A22128D600AE00F579CC94C85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;

import java.text.ParseException;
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
     * @param nextScheduledTime next scheduled time
     * @param type             schedule type
     * @param interval         schedule interval
     * @return AgentScheduleDTO
     */
    public static AgentScheduleDTO calculateSchedule(
            long nextScheduledTime,
            String type,
            String interval) throws ParseException {
        // time calculator
        // returns long delay, long initial delay, TimeUnit timeUnit
        long currentTime = new Date().getTime();
        // long nextScheduledTime = agent.getNextStartTime().getTime();
        // schedule is updated if lapse > 0
        long l;
        long lapse = 0L;
        long delay = 0L;
        Date parsedDate;

        // calculate agent schedule
        switch (type) {
            case "Minutes":
                l = currentTime + parseInt(interval) * 60000; // 1 * 60 * 1000
                lapse = Math.abs(nextScheduledTime - l);
                // in minutes
                delay = parseLong(interval);

                break;
            case "Daily":
                // 04:35:51PM
                parsedDate = new SimpleDateFormat("hh:mm:ss a")
                        .parse(interval);
                l = parsedDate.getTime();
                lapse = Math.abs(nextScheduledTime - l);
                // in minutes
                delay = 1440L;

                break;
            case "Weekly":
                // 2:04:36:09PM
                parsedDate = new SimpleDateFormat("u:hh:mm:ss a")
                        .parse(interval);
                l = parsedDate.getTime();
                lapse = Math.abs(nextScheduledTime - l);
                // in minutes
                delay = 10080L;

                break;
            default:
                break;

        }

        return new AgentScheduleDTO(
                lapse,
                delay,
                TimeUnit.MINUTES);
    }

    /**
     * @param lastRunTime Last time it was run or null
     * @param scheduleType             schedule type
     * @param scheduleInterval         schedule interval
     * @return AgentScheduleDTO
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
