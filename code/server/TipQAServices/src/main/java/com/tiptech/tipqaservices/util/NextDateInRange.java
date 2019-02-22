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
            nextDate = workDays.get(offset-1).getCalendarDate();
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
    
        /** Calculate next date in range using work days calender **/
    public Date getNextDateInRange(Session session, Date indexDate, int offset, String businessUnit) {
        Date nextDate = indexDate;
        
        List<GWorkDays> workDays = workDayCalendarDAO.getWorkDayCalendarDates(session, indexDate, offset, businessUnit);
        if(offset<0){
            offset = Math.abs(offset);
        }
        if (workDays != null && workDays.size() > 0 && offset <= workDays.size() && offset != 0) {
            nextDate = workDays.get(offset-1).getCalendarDate();
        }
        return nextDate;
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
