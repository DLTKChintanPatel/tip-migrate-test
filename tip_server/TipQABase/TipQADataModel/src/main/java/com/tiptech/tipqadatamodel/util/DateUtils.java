package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.UtilDAO;
import java.sql.SQLException;
import java.text.DateFormat;
import java.util.Calendar;
import java.util.Date;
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

    //mob 02/25/2016 : Added method getDateHour which returns the Date upto the hour.
    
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

    public java.sql.Date getCurrentSQLDate() throws SQLException {
        java.sql.Date currentDBDate = new java.sql.Date(utilDAO.getDBCurrentDate().getTime());
        return currentDBDate;
    }
    
    public static String formatDateTime(Date dateOrNull) {
       return (dateOrNull == null ? null: DateFormat.getDateTimeInstance().format(dateOrNull)); 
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
    
}
