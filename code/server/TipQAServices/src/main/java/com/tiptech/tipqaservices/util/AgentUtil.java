// LINT_TAG A25B21CE63D639A2A68A6CDD895A116AF4558EC9A65F6BB52EBC6C26AAF6C734
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.AgentScheduleDTO;

import java.text.ParseException;
import java.text.SimpleDateFormat;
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
}
