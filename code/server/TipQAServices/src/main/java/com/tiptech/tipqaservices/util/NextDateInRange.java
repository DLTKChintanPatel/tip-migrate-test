package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.WorkDayCalendarDAO;
import com.tiptech.tipqadatamodel.domain.GWorkDays;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "NextDateInRange")
public class NextDateInRange {
    
    @Autowired
    WorkDayCalendarDAO workDayCalendarDAO;
    
    public Date getNextDateInRange(Date indexDate, int offset, String businessUnit) {
        Date nextDate = indexDate;
        
        List<GWorkDays> workDays = workDayCalendarDAO.getWorkDayCalendarDates(indexDate, offset, businessUnit);
        if(offset<0){
            offset = Math.abs(offset);
        }
        if (workDays != null && workDays.size() > 0 && offset <= workDays.size() && offset != 0) {
            nextDate = workDays.get(offset-1).getCalendarDate();
        }
        
        return nextDate;
    };
}
