// LINT_TAG B0C9DA0FC02DBC59D8FD8D6C5BFBEC0E2A1F5506A2A110E2A1C0670C6A5E67D8
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.WorkDayCalendarDAO;
import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.util.Date;
import java.util.List;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "NextDateInRange")
public class NextDateInRange {
    
    @Autowired
    WorkDayCalendarDAO workDayCalendarDAO;
    
    @Autowired
    DateUtils dateUtils;
    
    /** Calculate next date in range using work days calender **/
    public Date getNextDateInRange(Date indexDate, int offset, String businessUnit) {
        Date nextDate = indexDate;
        
        List<GWorkDays> workDays = workDayCalendarDAO.getWorkDayCalendarDates(null, indexDate, offset, businessUnit);
        if(offset<0){
            offset = Math.abs(offset);
        }
        if (workDays != null && workDays.size() > 0 && offset <= workDays.size() && offset != 0) {
            nextDate = (Date) workDays.get(offset-1).getCalendarDate().clone();
            return DateUtils.addDateTimeToNextDate(indexDate, nextDate);
        }

        return nextDate;
    };
    
    /**Calculate using work days calender. If work days calender has not setup then add/remove number of days from base date.**/
    public Date calculateNextDate(Date baseDate, int offset, String businessUnit) {
        Date nextDate = this.getNextDateInRange(baseDate, offset, businessUnit);
        if (nextDate.compareTo(baseDate) == 0) {
            nextDate = DateUtils.addOrSubtractBusinessDays(baseDate, offset);
        }
        return nextDate;
    }

    //copy the timestamp from base date to the calculated next date
    public Date calculateNextDateWithTime(Date baseDate, int offset, String businessUnit) {
        Date nextDate = calculateNextDate(baseDate, offset, businessUnit);
        return DateUtils.copyTimeStampFromOneDateToAnotherDate(baseDate, nextDate);
    }
    
        /** Calculate next date in range using work days calender **/
    public Date getNextDateInRange(Session session, Date indexDate, int offset, String businessUnit) {
        Date nextDate = indexDate;
        
        List<GWorkDays> workDays = workDayCalendarDAO.getWorkDayCalendarDates(session, indexDate, offset, businessUnit);
        if(offset<0){
            offset = Math.abs(offset);
        }
        if (workDays != null && workDays.size() > 0 && offset <= workDays.size() && offset != 0) {
            nextDate = (Date) workDays.get(offset-1).getCalendarDate().clone();
        }

        return DateUtils.addDateTimeToNextDate(indexDate, nextDate);
    };
    
    /**Calculate using work days calender. If work days calender has not setup then add/remove number of days from base date.**/
    public Date calculateNextDate(Session session, Date baseDate, int offset, String businessUnit) {
        Date nextDate = this.getNextDateInRange(session, baseDate, offset, businessUnit);
        if (nextDate.compareTo(baseDate) == 0) {
            nextDate = DateUtils.addOrSubtractBusinessDays(baseDate, offset);
        }
        return nextDate;
    }
    
}
