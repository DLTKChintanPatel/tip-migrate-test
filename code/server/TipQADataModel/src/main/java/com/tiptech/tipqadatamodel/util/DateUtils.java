package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.UtilDAO;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

/**
 *
 * @author rjw
 */
@Component(value = "DateUtils")
@Scope("singleton")
public class DateUtils {
    
    @Autowired
    UtilDAO utilDAO;
    
    // rjw 12/4/15 : Create standard date routines to use. For now we're just
    //  using the server date, but this should be changed to use the DB date.
    //  lgh says there is a way to get an offset of db vs server, so we could
    //  cache that and just apply that to the server date without needing to
    //  hit the DB every time.
    
    // rjh 12/11/2015 : Added db date method getCurrentDBDate.

    //mob 02/25/2016: Added method getDateHour which returns the Date upto the hour.
    //mob 08/05/2017 SQM: Added methods getFirstDateOfMonth and getLastDateOfMonth.
    public static final String oracleISOSql = "YYYY-MM-DD HH24:MI:SS";
         
    public Date getDateTime() {
        Calendar cal = Calendar.getInstance();
        Date result = cal.getTime();
        return result;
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
    public Date addDay(Date date, int days) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.DAY_OF_YEAR, days);
        Date result = cal.getTime();
        return result;        
    }
    
    public Date getCurrentDBDate() throws SQLException {
        Date currentDBDate = utilDAO.getDBCurrentDate();
        return currentDBDate;
    }
    
    public Date getCurrentDBDateForCountdown() throws SQLException {
        Date currentDBDate = utilDAO.getDBCurrentDateForCountdown();
        return currentDBDate;
    }

    public java.sql.Date getCurrentSQLDate() throws SQLException {
        java.sql.Date currentDBDate = new java.sql.Date(utilDAO.getDBCurrentDate().getTime());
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
    
    public static long differenceInDays(Date fromDate, Date toDate) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(fromDate);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long msFrom = cal.getTimeInMillis();

        cal.setTime(fromDate);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        long msTo = cal.getTimeInMillis();
        long diffDays = (msTo - msFrom) / (24 * 60 * 60 * 1000);        
        return diffDays;
    };
    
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
    
    //Add or subtract months to a Date. Add (+)months, Subtract (-)months
    public static Date addOrSubtractMonths(Date date, int months) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.add(Calendar.MONTH, months);
        Date result = cal.getTime();
        return result;        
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
        if (!Objects.isNull(date)) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(date);
            result = cal.get(Calendar.YEAR);
        }
        return result;
    }

    public static int getMonthFromDate(Date date) {
        int result = -1;
        if (!Objects.isNull(date)) {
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
            if ( ! StringHelper.isNullorEmpty(iso) ) {
                date = sdf.parse(iso);
            }
        } catch (ParseException e) {
            date = null;
        }
        return date;
    }

}
