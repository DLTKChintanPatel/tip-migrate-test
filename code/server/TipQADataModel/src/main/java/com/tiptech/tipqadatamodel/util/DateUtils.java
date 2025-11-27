// LINT_TAG 92279F59F734C1CB3AA573E1E74BE90728506633A9574A6A9F3E08C61AF4DB7
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.TimeZoneInfo;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.lang.reflect.Method;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TimeZone;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Component(value = "DateUtils")
@Scope("singleton")
public class DateUtils {

    @Autowired
    UtilDAO utilDAO;

    @Autowired
    GWorkDaysDAO gWorkDaysDAO;

    @Autowired
    BusinessUnitDAO businessUnitDAO;

    @Autowired
    UserTimeZoneInfo timeZoneInfo;

    public static final String oracleISOSql = "YYYY-MM-DD HH24:MI:SS";

    public static final List<String> DATE_FORMATS = List.of(
            "yyyy-MM-dd",
            "dd-MM-yyyy",
            "MM/dd/yyyy",
            "dd/MM/yyyy",
            "yyyy/MM/dd",
            "yyyy-MM-dd HH:mm:ss",
            "dd-MM-yyyy HH:mm:ss",
            "yyyy/MM/dd HH:mm:ss",
            "MM/dd/yyyy HH:mm:ss",
            "dd/MM/yyyy HH:mm:ss",
            "yyyy-MM-dd'T'HH:mm:ss",
            "yyyy/MM/dd'T'HH:mm:ss",
            "yyyy-MM-dd'T'HH:mm:ss.SSSX", // Handles 'Z' or time zones
            "yyyy/MM/dd'T'HH:mm:ss.SSSX",
            "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
            "yyyy/MM/dd'T'HH:mm:ss.SSSXXX"
    );

    private static enum GAgeHoursEnum {
        H1(0), //12:00 AM
        H2(1), //01:00 AM
        H3(2), //02:00 AM
        H4(3),
        H5(4),
        H6(5),
        H7(6),
        H8(7),
        H9(8),
        H10(9),
        H11(10),
        H12(11),
        H13(12),
        H14(13),
        H15(14),
        H16(15),
        H17(16),
        H18(17),
        H19(18),
        H20(19),
        H21(20),
        H22(21),
        H23(22),
        H24(23);

        private final int hourOfTheDayIndicator;

        private GAgeHoursEnum(int hourOfTheDayIndicator) {
            this.hourOfTheDayIndicator = hourOfTheDayIndicator;
        }

        public int getHourOfTheDayIndicator() {
            return hourOfTheDayIndicator;
        }
    }

    /**
     * This method calculates the working time in minutes between the given date range.
     * The values from G_AGE_HOURS and G_WORK_DAYS are used to determine the value.
     *
     * @param startDate
     * @param endDate
     * @param businessUnit
     * @return workingTimeInMinutes
     */
    public int getWorkingTimeBetweenTheDates(Date startDate, Date endDate, String businessUnit) {
        if(startDate == null || endDate == null || (endDate.compareTo(startDate) < 0)) {
            throw new IllegalArgumentException("Date parameters are incorrect");
        }

        Date startDateWithoutTime = truncate(startDate);
        Date endDateWithoutTime = truncate(endDate);
        int workingTimeInMins = 0;

        /**
         * STEP 1: Determine the sum of working hours between the start and end dates [exclusive sum]
         */
        Calendar cal = Calendar.getInstance();
        cal.setTime(startDateWithoutTime);
        cal.add(Calendar.DATE, 1);
        while((cal.getTime().compareTo(endDateWithoutTime)) < 0) {
            workingTimeInMins += (
                    gWorkDaysDAO.checkWorkDayAndGetGAgeHoursForDate(cal.getTime(), cal.get(Calendar.DAY_OF_WEEK), businessUnit) * 60);
            cal.add(Calendar.DATE, 1);
        }

        /**
         * STEP 2 : Determine the sum of working hours on the start date
         */
        cal.setTime(startDate);
        int startedHr = cal.get(Calendar.HOUR_OF_DAY);
        int startedMin = cal.get(Calendar.MINUTE);

        /**
         * If the start time minute value is > 0, increment the hour. We will
         * account for the worked minutes in step : 3
         */
        if (startedMin > 0) {
            startedHr++;
        }

        /**
         * This can happen only if the start time is after 11 PM ie., the minute
         * value is > 0. Hence discard the start day. If not calculate the work
         * hours in the start day. (Only if startDate is less than endDate)
         */
        if (startedHr <= 23 && startDateWithoutTime.compareTo(endDateWithoutTime) < 0) {

            GAgeHoursEnum startedHourValue = GAgeHoursEnum.values()[startedHr];
            workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, GAgeHoursEnum.H24).toArray()) * 60);
        }
        /**
         * STEP3 : Account for the minute value in start time. This captures the
         * minutes worked before the next hour
         * ( Only if startDate is less than endDate
         *  or
         *  startDate is same as endDate and but action hours are not same)
         */
        int prevToStartedHour = startedHr - 1;
        if (prevToStartedHour >= 0) {
            GAgeHoursEnum startedHourMinus = GAgeHoursEnum.values()[prevToStartedHour];
            int statrtedHourInWorkDay = gWorkDaysDAO.checkCurrentHourInWorkDay(truncate(cal.getTime()), cal.get(Calendar.DAY_OF_WEEK), businessUnit,  startedHourMinus.getHourOfTheDayIndicator());
            if(statrtedHourInWorkDay == 1 && (startDateWithoutTime.compareTo(endDateWithoutTime) < 0 || (startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() != endDate.getHours()))) {
                if(startedMin > 0) {
                    workingTimeInMins += (60 - startedMin);
                }
            }
        }

        /**
         * STEP 4 : Determine the sum of working hours on the end date
         */
        cal.setTime(endDate);
        int endedHr = cal.get(Calendar.HOUR_OF_DAY);
        int endedMin = cal.get(Calendar.MINUTE);
        int prevToEndedHour = endedHr - 1;
        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && (startedHr < endedHr)) {
            /**
            * IF START AND END IS ON SAME DAY BUT NO IN SAME HOURS
            */
            GAgeHoursEnum startedHourValue = GAgeHoursEnum.values()[startedHr];
            GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[prevToEndedHour];
                workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, endedHourValue).toArray()) * 60);
        } else if( startDateWithoutTime.compareTo(endDateWithoutTime) < 0 ){
            /**
            * IF END HOUR IS BY MIDNIGHT, IGNORE CALCULATING FOR THE DAY SINCE WE
            * NEED TO ACCOUNT ONLY FOR THE MINUTES
            */
            if (prevToEndedHour >= 0) {
                GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[prevToEndedHour];
                workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                        truncate(cal.getTime()),
                        cal.get(Calendar.DAY_OF_WEEK),
                        businessUnit,
                        EnumSet.range(GAgeHoursEnum.H1, endedHourValue).toArray()) * 60);
            }
        }
        /**
         * STEP5 : Account for the minute value in end time. This captures the
         * minutes worked before the next hour
         */
        /** Do  not need to add minutes if the endhour is last working hour and
         * minutes are falling out of working hour range
         *
         * Utilizing getNumberOfWorkHoursInAWorkDay method by provinding endhour as the start of range and endhour + 1 as the
         * end of range. If End hour is the last hour of current working day then the minutes will be 60 and in that case no need
         * to add the endMin to workingTimeMins
         *
         */
       // GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[--endedHr];
        GAgeHoursEnum endHourValuePlus = GAgeHoursEnum.values()[endedHr];
        int endedHourInWorkDay = gWorkDaysDAO.checkCurrentHourInWorkDay(truncate(cal.getTime()), cal.get(Calendar.DAY_OF_WEEK), businessUnit,  endHourValuePlus.getHourOfTheDayIndicator());
        if(endedHourInWorkDay == 1 && ((startDateWithoutTime.compareTo(endDateWithoutTime) != 0) || (startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() != endDate.getHours()))){
            workingTimeInMins += endedMin;
        }

        /**
         * IF START AND END DATE IS SAME AS WELL AS HOURS ARE ALSO SAME THAN REMOVE MINUTE ON WHICH NOONE WORKED
         */
//        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() == endDate.getHours() ){
//            workingTimeInMins -= startedMin;
//        }else
        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() == endDate.getHours() && endedHourInWorkDay == 1){
           workingTimeInMins = 0;
            workingTimeInMins = endedMin - startedMin;
        }
        return workingTimeInMins;
    }

    public int getWorkingTimeBetweenTheDates(Session session, Date startDate, Date endDate, String businessUnit) {
        if(startDate == null || endDate == null || (endDate.compareTo(startDate) < 0)) {
            throw new IllegalArgumentException("Date parameters are incorrect");
        }

        Date startDateWithoutTime = truncate(startDate);
        Date endDateWithoutTime = truncate(endDate);
        int workingTimeInMins = 0;

        /**
         * STEP 1: Determine the sum of working hours between the start and end dates [exclusive sum]
         */
        Calendar cal = Calendar.getInstance();
        cal.setTime(startDateWithoutTime);
        cal.add(Calendar.DATE, 1);
        while((cal.getTime().compareTo(endDateWithoutTime)) < 0) {
            workingTimeInMins += (
                    gWorkDaysDAO.checkWorkDayAndGetGAgeHoursForDate(session, cal.getTime(), cal.get(Calendar.DAY_OF_WEEK), businessUnit) * 60);
            cal.add(Calendar.DATE, 1);
        }

        /**
         * STEP 2 : Determine the sum of working hours on the start date
         */
        cal.setTime(startDate);
        int startedHr = cal.get(Calendar.HOUR_OF_DAY);
        int startedMin = cal.get(Calendar.MINUTE);

        /**
         * If the start time minute value is > 0, increment the hour. We will
         * account for the worked minutes in step : 3
         */
        if (startedMin > 0) {
            startedHr++;
        }

        /**
         * This can happen only if the start time is after 11 PM ie., the minute
         * value is > 0. Hence discard the start day. If not calculate the work
         * hours in the start day. (Only if startDate is less than endDate)
         */
        if (startedHr <= 23 && startDateWithoutTime.compareTo(endDateWithoutTime) < 0) {

            GAgeHoursEnum startedHourValue = GAgeHoursEnum.values()[startedHr];
            workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                    session,
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, GAgeHoursEnum.H24).toArray()) * 60);
        }
        /**
         * STEP3 : Account for the minute value in start time. This captures the
         * minutes worked before the next hour
         * ( Only if startDate is less than endDate
         *  or
         *  startDate is same as endDate and but action hours are not same)
         */
        if(startDateWithoutTime.compareTo(endDateWithoutTime) < 0 || (startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() != endDate.getHours())) {
            workingTimeInMins += (59 - startedMin);
        }

        /**
         * STEP 4 : Determine the sum of working hours on the end date
         */
        cal.setTime(endDate);
        int endedHr = cal.get(Calendar.HOUR_OF_DAY);
        int endedMin = cal.get(Calendar.MINUTE);

        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && (startedHr < endedHr)) {
            /**
            * IF START AND END IS ON SAME DAY BUT NO IN SAME HOURS
            */
            GAgeHoursEnum startedHourValue = GAgeHoursEnum.values()[startedHr];
            GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[endedHr];
                workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                    session,
                    truncate(cal.getTime()),
                    cal.get(Calendar.DAY_OF_WEEK),
                    businessUnit,
                    EnumSet.range(startedHourValue, endedHourValue).toArray()) * 60);
        } else if( startDateWithoutTime.compareTo(endDateWithoutTime) < 0 ){
            /**
            * IF END HOUR IS BY MIDNIGHT, IGNORE CALCULATING FOR THE DAY SINCE WE
            * NEED TO ACCOUNT ONLY FOR THE MINUTES
            */
           GAgeHoursEnum endedHourValue = GAgeHoursEnum.values()[endedHr];
           if (!GAgeHoursEnum.H1.equals(endedHourValue)) {
               workingTimeInMins += (gWorkDaysDAO.getNumberOfWorkHoursInAWorkDay(
                       session,
                       truncate(cal.getTime()),
                       cal.get(Calendar.DAY_OF_WEEK),
                       businessUnit,
                       EnumSet.range(GAgeHoursEnum.H1, endedHourValue).toArray()) * 60);
           }
        }
        /**
         * STEP5 : Account for the minute value in end time. This captures the
         * minutes worked before the next hour
         */
        workingTimeInMins += endedMin;

        /**
         * IF START AND END DATE IS SAME AS WELL AS HOURS ARE ALSO SAME THAN REMOVE MINUTE ON WHICH NOONE WORKED
         */
        if(startDateWithoutTime.compareTo(endDateWithoutTime) == 0 && startDate.getHours() == endDate.getHours()){
            workingTimeInMins -= startedMin;
        }
        return workingTimeInMins;
    }


    public Date getDateTime() throws SQLException {
        return getCurrentUTCDate();
    };

    public Date getTime() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.YEAR, 0);
        cal.set(Calendar.MONTH, 0);
        cal.set(Calendar.DATE, 0);
        Date result = cal.getTime();
        return result;
    };

    public Date getDate() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        Date result = cal.getTime();
        return result;
    };

    /**
     * @return the Date upto the hour stripping off min, sec, and mil-seconds.
     */
    public Date getDateHour() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        Date result = cal.getTime();
        return result;
    };

    //Add a number of Days to a Date.
    public static Date addDay(Date date, int days) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.DAY_OF_YEAR, days);
        Date result = cal.getTime();
        return result;
    }

    public Date getTruncateDBDate() throws SQLException {
        return DateUtils.truncate(utilDAO.getCurrentUTCDate());
    }

    public Date getCurrentDBDateForCountdown() throws SQLException {
        Date currentDBDate = utilDAO.getDBCurrentDateForCountdown();
        return currentDBDate;
    }

    public java.sql.Date getCurrentSQLDate() throws SQLException {
        java.sql.Date currentDBDate = new java.sql.Date(utilDAO.getCurrentUTCDate().getTime());
        return currentDBDate;
    }

    public static String formatDateTime(Date dateOrNull) {
       return (dateOrNull == null ? null: DateFormat.getDateTimeInstance().format(dateOrNull));
    }

    public static Date getFirstDateOfMonth(int year, int month) {
        Calendar cal = Calendar.getInstance();
        cal.set(year, month-1, 1);  //month 0 based; e.g. 0 for jan, 1 for feb and so on.
        cal.set(Calendar.DAY_OF_MONTH, cal.getActualMinimum(Calendar.DAY_OF_MONTH));
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    public static Date getLastDateOfMonth(int year, int month) {
        Calendar cal = Calendar.getInstance();
        cal.set(year, month-1, 1);  //month 0 based; e.g. 0 for jan, 1 for feb and so on.
        cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH));
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        return cal.getTime();
    }

    public static Date truncate(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        Date result = cal.getTime();
        return result;
    };

    public static Date truncateSeconds(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        Date result = cal.getTime();
        return result;
    };

    public static Date endDate(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        cal.add(Calendar.DATE, 1);
        Date result = cal.getTime();
        return result;
    };

    public static long differenceInDays(Date fromDate, Date toDate) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(fromDate);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long msFrom = cal.getTimeInMillis();

        cal.setTime(toDate);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long msTo = cal.getTimeInMillis();
        long diffDays = (msTo - msFrom) / (24 * 60 * 60 * 1000);
        return diffDays;
    };

    public static long getDifferenctBetweenDatesInMiliSeconds(Date fromDate, Date toDate) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(fromDate);
        long msFrom = cal.getTimeInMillis();
        cal.setTime(toDate);
        long msTo = cal.getTimeInMillis();
        return msTo-msFrom;
    }

    public static  long getDifferenceBetweenDatesInMinutes(Date fromDate, Date toDate) {
        long diffInMinutes = getDifferenctBetweenDatesInMiliSeconds(fromDate, toDate) / (60 * 1000);
        return diffInMinutes;
    }

    /* this returns business days (monday to friday) between from and to dates */
    public static long businessDaysBetweenDates(Date fromDate, Date toDate){
        Calendar fromCal = Calendar.getInstance();
        fromCal.setTime(fromDate);
        int fromWeek = fromCal.get(Calendar.DAY_OF_WEEK);
        fromCal.add(Calendar.DAY_OF_WEEK, -fromWeek + 1);

        Calendar toCal = Calendar.getInstance();
        toCal.setTime(toDate);
        int toWeek = toCal.get(Calendar.DAY_OF_WEEK);
        toCal.add(Calendar.DAY_OF_WEEK, -toWeek + 1);

        //end Saturday to start Saturday
        long days = (toCal.getTimeInMillis() - fromCal.getTimeInMillis())/(1000 * 60 * 60 * 24);
        long daysWithoutSunday = days - (days * 2 / 7);

        if (fromWeek == Calendar.SUNDAY) {
            fromWeek = Calendar.MONDAY;
        }
        if (toWeek == Calendar.SUNDAY) {
            toWeek = Calendar.MONDAY;
        }
        return daysWithoutSunday - fromWeek + toWeek;
    }

    //Add or subtract seconds to a Date. Add (+)seconds, Subtract (-)seconds
    public static Date addOrSubtractSeconds(Date date, int seconds) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.SECOND, seconds);
        Date result = cal.getTime();
        return result;
    }

    //Add or subtract months to a Date. Add (+)months, Subtract (-)months
    public static Date addOrSubtractMonths(Date date, int months) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.MONTH, months);
        Date result = cal.getTime();
        return result;
    }

    //Add or subtract weeks to a Date. Add (+)weeks, Subtract (-)weeks
    public static Date addOrSubtractWeeks(Date date, int weeks) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.WEEK_OF_YEAR, weeks);
        Date result = cal.getTime();
        return result;
    }

    //Add or subtract months to a Date. Add (+)months, Subtract (-)months
    public static Date addOrSubtractMinutes(Date date, int minutes) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.MINUTE, minutes);
        Date result = cal.getTime();
        return result;
    }

    public static Date getLastDateOfMonth(Date date){
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH));
        return cal.getTime();
    }

        //Add or subtract business days to a Date. Add (+)days, Subtract (-)days
    public static Date addOrSubtractBusinessDays(Date date, int days) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        Date result = date;
        if(days > 0) {
           result =  addBusinessDays(date, days);
        } else if(days < 0) {
            result =  subtractBusinessDays(date,  Math.abs(days));
        }
        return result;
    }

    private static Date addBusinessDays(Date date, int noOfDaysToAdd) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
         for (int i = 1; i <= noOfDaysToAdd; i++) {
            // Subtracting 1 day from calendar.
            cal.add(Calendar.DAY_OF_YEAR, 1);
            if(!isGivenDayAWeekDay(cal.get(Calendar.DAY_OF_WEEK))) {
                noOfDaysToAdd++;
            }
        }
        return cal.getTime();
    }

    public static Date addDays(Date date, int noOfDaysToAdd) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.DAY_OF_YEAR, noOfDaysToAdd);
        return cal.getTime();
    }

    private static Date subtractBusinessDays(Date date, int noOfDaysToSubtract) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        for (int i = 1; i <= noOfDaysToSubtract; i++) {
            // Subtracting 1 day from calendar.
            cal.add(Calendar.DAY_OF_YEAR, -1);
            if(!isGivenDayAWeekDay(cal.get(Calendar.DAY_OF_WEEK))) {
                noOfDaysToSubtract++;
            }
        }
        return cal.getTime();

    }

    private static boolean isGivenDayAWeekDay(int day) {
        boolean weekDay = false;
        if (day != Calendar.SATURDAY && day != Calendar.SUNDAY) {
            weekDay = true;
        }
        return weekDay;
    }

    public static int getYearFromDate(Date date) {
        int result = -1;
        if (!isNull(date)) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(date);
            result = cal.get(Calendar.YEAR);
        }
        return result;
    }

    public static int getMonthFromDate(Date date) {
        int result = -1;
        if (!isNull(date)) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(date);
            result = cal.get(Calendar.MONTH);
            result++;  //month 0 based; e.g. 0 for jan, 1 for feb and so on.
        }
        return result;
    }

    public static Date getPreviousMonthYear(Date date) {
        Date previousMonth = addOrSubtractMonths(date, -1);
        return previousMonth;
    }

    public static Date getDateFromISOString(String iso) {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        Date date;
        date = null;
        try {
            if ( ! isNullorEmpty(iso) ) {
                date = sdf.parse(iso);
            }
        } catch (ParseException e) {
            date = null;
        }
        return date;
    }

    public Date getDateForMissingGHostTableDate() {
        return  getDateFromISOString("1970-01-01 01:00:00");
    }

    /**
     *
     * @param theDate the variable date
     * @param rangeBegin beginning point of the range, not need to be less than rangeEnd
     * @param rangeEnd ending point of the range
     * @return true if thDate is within the range
     * @throws NullPointerException if any of the parameters are null
     */
    public static boolean isTheDateWithinRange(Date theDate, Date rangeBegin, Date rangeEnd) throws NullPointerException {
        if(theDate == null || rangeBegin == null || rangeEnd == null) {
            throw new NullPointerException("One or more parameters are null");
        }
        Date dateRangeMin;
        Date dateRangeMax;
        if(rangeEnd.before(rangeBegin)) {
            dateRangeMin = rangeEnd;
            dateRangeMax = rangeBegin;
        } else {
            dateRangeMin = rangeBegin;
            dateRangeMax = rangeEnd;
        }
        return (dateRangeMin.equals(theDate) || dateRangeMin.before(theDate))
                && (dateRangeMax.equals(theDate) || dateRangeMax.after(theDate));
    }

    public Date getGreatestDate(List<Date> dateList) {
        Date date;
        try {
            date = Collections.max(dateList);
        } catch (Exception e) {
            date = null;
        }
        return date;
    }

    public boolean isDateLessThanMaxDate(Date date) {
        boolean lessThanMaxDate = false;
        try {
            SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd");
            Date maxDate = format.parse("9999-12-31");
            lessThanMaxDate = date.before(maxDate);
        } catch (Exception ex) {
            Logger.getLogger(DateUtils.class.getName()).log(Level.SEVERE, ex.getMessage(), ex);
        }
        return lessThanMaxDate;
    }

    public Date convertObjectToDate(Object obj, String backUpDateFormat) throws Exception {
        String dateString = obj.toString();
        Date dateObj = getDateFromISOString(dateString);
        if (isNull(dateObj)) {
            SimpleDateFormat format = new SimpleDateFormat(backUpDateFormat);
            dateObj = format.parse(dateString);
        }
        return dateObj;
    }

    public static Date getLastTimeOfDate(Date date) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        Date result = cal.getTime();
        return result;
    }

    public Date convertTimeZone(Date date, String sourceTimeZoneId, String targetTimeZoneId)  {
        if(date == null) {
            return null;
        }
        if(!shouldConvertTimeZone(date)) {
            return date;
        }
        return convertToTimeZone(date, sourceTimeZoneId, targetTimeZoneId);
    }

    public Date convertToTimeZone(Date date, String sourceTimeZoneId, String targetTimeZoneId)  {
        ZoneId fromTimeZone = ZoneId.of(sourceTimeZoneId);
        ZoneId toTimeZone = ZoneId.of(targetTimeZoneId);

        LocalDateTime localDateTime = date.toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalDateTime();
        ZonedDateTime sourceZonedDateTime = ZonedDateTime.of(localDateTime, fromTimeZone);
        ZonedDateTime targetZonedDateTime = sourceZonedDateTime.withZoneSameInstant(toTimeZone);
        return Timestamp.valueOf(targetZonedDateTime.toLocalDateTime());
    }

    public Date convertToUTCTimezone(Date date, String sourceTimeZone) {
        return convertTimeZone(date, sourceTimeZone, "UTC");
    }

    public Date convertTimezoneUserToUTC(Date date) {
        return this.convertToUTCTimezone(date, timeZoneInfo.getTimeZone());
    }

    public Date convertToBuTimeZone(Date date, String targetTimeZone) {
        return convertTimeZone(date, "UTC", targetTimeZone);
    }

    public Date convertTimezoneUTCToUser(Date date) {
        return this.convertToBuTimeZone(date, timeZoneInfo.getTimeZone());
    }


    public List<TimeZoneInfo> getAllTimeZoneList() {
        Set<String> timeZones = ZoneId.getAvailableZoneIds();
        LocalDateTime localDateTime = LocalDateTime.now();
        List<TimeZoneInfo> timeZoneInfoList = new ArrayList<>();

        for(String zoneId : timeZones) {
            // Excluding deprecated Unix timezones (starting with SystemV)
            if (zoneId.contains("SystemV")) {
                continue;
            }
            TimeZoneInfo timeZoneInfo = new TimeZoneInfo();
            ZonedDateTime zonedDateTime = localDateTime.atZone(ZoneId.of(zoneId));
            ZoneOffset zoneOffset = zonedDateTime.getOffset();
            String offset = zoneOffset.getId().replaceAll("Z", "+00:00");

            timeZoneInfo.setZoneId(zoneId);
            timeZoneInfo.setOffset(offset);
            timeZoneInfo.generateLabel();
            timeZoneInfoList.add(timeZoneInfo);
        }
        return timeZoneInfoList;
    }

    public Date getCurrentUTCDate() {
        return convertToUTCTimezone(Date.from(Instant.now()), TimeZone.getDefault().getID());
    }

    public String getDatabaseServerTimeZoneId() {
        String offset = utilDAO.getDatabaseTimeZoneOffset();
        List<TimeZoneInfo> allTimeZoneList = getAllTimeZoneList();
        List<TimeZoneInfo> timeZoneInfoListOfCurrentOffset = allTimeZoneList.stream().filter(timeZoneInfo -> timeZoneInfo.getOffset().equals(offset))
                .collect(Collectors.toList());
        return timeZoneInfoListOfCurrentOffset.get(0).getZoneId();
    }

    public static Date copyTimeStampFromOneDateToAnotherDate(Date sourceDate, Date targetDate) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(sourceDate);
        int hour = cal.get(Calendar.HOUR_OF_DAY);
        int minute = cal.get(Calendar.MINUTE);
        int second = cal.get(Calendar.SECOND);
        int millis = cal.get(Calendar.MILLISECOND);
        cal.setTime(targetDate);
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, second);
        cal.set(Calendar.MILLISECOND, millis);
        return cal.getTime();
    }

    public boolean isDateGreaterOrEqualFirstDateAndLessSecondDate(Date specifiedDate, Date firstDate, Date secondDate) {
        return specifiedDate.compareTo(firstDate) >= 0 && specifiedDate.compareTo(secondDate) < 0;
    }

    public boolean shouldConvertTimeZone(Date date) {
        return !truncate(date).equals(date);

    }

    public Date getCurrentBuTimeZoneDate(String businessUnit) {
        return convertToBuTimeZone(getCurrentUTCDate(), businessUnitDAO.getBuTimeZone(businessUnit));
    }

    private List<Method> getSourceMethodForDateConversion(Object source) {
        return Arrays.stream(source.getClass().getMethods())
                .filter(s -> s.getReturnType().equals(Date.class) || (s.getParameterCount() == 1 && s.getParameterTypes()[0].equals(Date.class)))
                .collect(Collectors.toList());
    }

    public void convertToBuTimeZoneForObject(Object source, String [] fieldNames, String timeZoneId) throws Exception {
        List<Method> sourceMethod = getSourceMethodForDateConversion(source);
        Map<String, Method> mapSourcePropToGetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "get");
        Map<String, Method> mapTargetPropToSetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "set");
        for(String fieldName : fieldNames) {
            Date date = (Date) mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            date = convertToBuTimeZone(date, timeZoneId);
            mapTargetPropToSetterMethod.get(fieldName).invoke(source, date);
        }
    }

    public void convertToUTCTimeZoneForObject(Object source, String [] fieldNames, String timeZoneId) throws Exception {
        List<Method> sourceMethod = getSourceMethodForDateConversion(source);
        Map<String, Method> mapSourcePropToGetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "get");
        Map<String, Method> mapTargetPropToSetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "set");
        for(String fieldName : fieldNames) {
            Date date = (Date) mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            date = convertToUTCTimezone(date, timeZoneId);
            mapTargetPropToSetterMethod.get(fieldName).invoke(source, date);
        }
    }

    public String getMonthYearFromDate(Date date, String pattern) throws  Exception {
        if (isNull(pattern)) {
            pattern = "yyyy-MM";
        }
        DateFormat dateFormat = new SimpleDateFormat(pattern);
        String strDate = dateFormat.format(date);
        return strDate;
    }

    public String getDateString(Date date, String pattern) throws Exception {
        if (isNull(pattern)) {
            pattern = "yyyy-MM-dd";
        }

        DateFormat dateFormat = new SimpleDateFormat(pattern);
        String strDate = dateFormat.format(date);
        return strDate;
    }

    public String convertDateToString(Date calenderDate, String format) {
        SimpleDateFormat convertedFormat = new SimpleDateFormat(format);
        String convertedDateString = convertedFormat.format(calenderDate);
        return convertedDateString;
    }

    public Date atStartOfDay() {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        return Timestamp.valueOf(startOfDay);
    }

    public Date getMaxDate(Date date1, Date date2) {
        if(date1 == null && date2 == null) {
            return null;
        } else if(date1 == null) {
            return date2;
        } else if(date2 == null) {
            return date1;
        }
        return date1.after(date2) ? date1 : date2;
    }

    public Date parseDateFromJSON(String dateString) {
        if(isNullorEmpty(dateString)) {
            return null;
        }
        Date date = null;
        Pattern pattern = Pattern.compile("\\d+");
        Matcher matcher = pattern.matcher(dateString);
        if(matcher.find()) {
            date = new Date(Long.valueOf(matcher.group()));
        }
        return date;
    }

    public static Date addDateTimeToNextDate(Date indexDate, Date nextDate) {
        Calendar calendarIndexDate = Calendar.getInstance();
        Calendar calendarNextDate = Calendar.getInstance();
        calendarIndexDate.setTime(indexDate);
        calendarNextDate.setTime(nextDate);
        calendarNextDate.add(Calendar.MINUTE, calendarIndexDate.get(Calendar.MINUTE));
        calendarNextDate.add(Calendar.SECOND, calendarIndexDate.get(Calendar.SECOND));
        calendarNextDate.add(Calendar.HOUR_OF_DAY, calendarIndexDate.get(Calendar.HOUR_OF_DAY));

        return calendarNextDate.getTime();
    }

    public static Date removeTime(Date date) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        calendar.set(Calendar.HOUR_OF_DAY, 0);
        calendar.set(Calendar.MINUTE, 0);
        calendar.set(Calendar.SECOND, 0);
        calendar.set(Calendar.MILLISECOND, 0);
        return calendar.getTime();
    }

    public Date formatToCurrentBuTimeZoneTime(Date date, String businessUnit) {
        date = removeTime(date);
        Date currentBuTimeZoneDate = getCurrentBuTimeZoneDate(businessUnit);

        return addDateTimeToNextDate(currentBuTimeZoneDate,date);
    }

    public Date convertToUTCTimezone(Date date) {
        date = ((timeZoneInfo == null || timeZoneInfo.getTimeZone() == null) ? date : convertToTimeZone(date, timeZoneInfo.getTimeZone(), "UTC"));
        return date;
    }

    public Object convertDateTimeOfCustomDataSegmentToBuTime(String customDataName, Object customValue, String businessUnit) {
        if(isNull(customValue)) {
            return customValue;
        } else if (isValidDate(customValue)) {
            if (customDataName.contains("DATE_TIME")) {
                String buTimeZoneId = businessUnitDAO.getBuTimeZone(businessUnit);
                Date customDate = this.convertToBuTimeZone((Date) customValue, buTimeZoneId);
                SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
                return sdf.format(customDate);
            } else {
                Date customDate = (Date) customValue;
                SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
                return sdf.format(customDate);
            }
        } else {
            return customValue;
        }
    }

    public Date getStartOfDay (Date date) {
        return removeTime(date);
    }

    public static boolean isValidDate(Object date) {
        if (date instanceof Date) {
            return true;
        } else if (!(date instanceof String)) {
            return false;
        }

        String dateStr = (String) date;
        for (String pattern : DATE_FORMATS) {
            if (isValidDateWithFormat(dateStr, pattern)) {
                return true;
            }
        }
        return false;
    }

    public static boolean isValidDateWithFormat(String dateStr, String pattern) {
        try {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern(pattern);
            if (pattern.contains("HH") || pattern.contains("mm") || pattern.contains("ss")) {
                LocalDateTime.parse(dateStr, formatter);
            } else if (pattern.contains("XXX") || pattern.contains("XX") || pattern.contains("X")) { // Time zone handling
                ZonedDateTime.parse(dateStr, formatter);
            }  else {
                LocalDate.parse(dateStr, formatter);
            }
            return true;
        } catch (DateTimeParseException e) {
            return false;
        }
    }

    public Date parseToUserTimeZone(String dateString) {
        if (dateString == null || dateString.isEmpty()) {
            return null;
        }

        // Loop through custom formats
        LocalDateTime localDateTime = null;
        for (String format : DATE_FORMATS) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern(format);
            try {
                // Check the format pattern (not dateString) for timezone indicators
                if (format.contains("XXX") || format.contains("XX") || format.contains("X")) {
                    localDateTime = ZonedDateTime.parse(dateString, formatter).toLocalDateTime();
                } else if (format.contains("HH") || format.contains("mm") || format.contains("ss")) {
                    localDateTime = LocalDateTime.parse(dateString, formatter);
                }  else {
                    localDateTime = LocalDate.parse(dateString, formatter).atStartOfDay();
                }
                break;
            } catch (Exception ignored) {}
        }
        if (localDateTime!= null) {
            // Apply the user's time zone without changing the date
            ZoneId zoneId = ZoneId.of(timeZoneInfo.getTimeZone());
            ZonedDateTime zonedDateTime = ZonedDateTime.of(localDateTime, zoneId);
            return Timestamp.valueOf(zonedDateTime.toLocalDateTime());
        }

        return null;
    }

    /**
     * Returns the later of two dates. If either date is null, returns null.
     * Uses Date.compareTo() for chronological comparison.
     */
    public static Date getGreaterDate(Date date1, Date date2) {
        if(date1 == null || date2 == null) {
            return null;
        }
        return date1.compareTo(date2) < 0 ? date2: date1;
    }
}

