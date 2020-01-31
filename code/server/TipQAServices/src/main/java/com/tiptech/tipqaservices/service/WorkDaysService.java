// LINT_TAG B7F64B914E4D3A73F57470C5EA09DEEBD4A1DA774A0CDBEEDE220F9A8E48DBCA
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GWorkDaysDAO;
import com.tiptech.tipqadatamodel.domain.GWorkDays;
import com.tiptech.tipqaservices.dto.DateRangeRequestDTO;
import com.tiptech.tipqaservices.dto.SuccessDTO;
import com.tiptech.tipqaservices.dto.WorkDayRequestDTO;
import com.tiptech.tipqaservices.dto.WorkDaysNewRequestDTO;
import com.tiptech.tipqaservices.dto.WorkDaysResponseDTO;
import java.util.ArrayList;
import java.util.Calendar;
import static java.util.Calendar.DAY_OF_MONTH;
import static java.util.Calendar.DAY_OF_WEEK;
import static java.util.Calendar.FRIDAY;
import static java.util.Calendar.MONDAY;
import static java.util.Calendar.SATURDAY;
import static java.util.Calendar.SUNDAY;
import static java.util.Calendar.THURSDAY;
import static java.util.Calendar.TUESDAY;
import static java.util.Calendar.WEDNESDAY;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Service(value = "WorkDaysService")
@Scope("singleton")
public class WorkDaysService {
    
    final static Logger logger = LogManager.getLogger(WorkDaysService.class);
    
    @Autowired
    private GWorkDaysDAO gWorkDaysDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public WorkDaysResponseDTO getWorkDays(DateRangeRequestDTO req) {
        WorkDaysResponseDTO response = new WorkDaysResponseDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        List<GWorkDays> list = gWorkDaysDAO.getWorkDaysList(session, req.getBusinessUnit(), req.getRangeStart(), req.getRangeEnd());
        
        response.setRecords(list);
        
        return response;
    }
    
    @Transactional
    public SuccessDTO deleteWorkDay(WorkDayRequestDTO req) {
        SuccessDTO response = new SuccessDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        boolean res;
        GWorkDays wd = req.getWorkDay();
        if(wd.getGWorkDaysPk() != 0) {
            res = gWorkDaysDAO.deleteWorkDay(session, wd.getGWorkDaysPk());
        } else {
            Calendar c = Calendar.getInstance(); // locale-specific
            c.setTime(wd.getCalendarDate());
            c.set(Calendar.HOUR_OF_DAY, 0);
            c.set(Calendar.MINUTE, 0);
            c.set(Calendar.SECOND, 0);
            c.set(Calendar.MILLISECOND, 0);
            Date delDate = c.getTime();
            res = gWorkDaysDAO.deleteWorkDay(session, wd.getBusinessUnit(), delDate);
        }
        
        response.setSuccess(res);
        
        return response;
    }
    
    @Transactional
    public SuccessDTO saveWorkDay(WorkDayRequestDTO req) {
        SuccessDTO response = new SuccessDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        GWorkDays wd = req.getWorkDay();
        boolean res = gWorkDaysDAO.saveWorkDay(session, wd.getGWorkDaysPk(), wd.getWorkDay());
        
        response.setSuccess(res);
        
        return response;
    }
    
    @Transactional
    public WorkDaysResponseDTO newWorkDays(WorkDaysNewRequestDTO req) {
        WorkDaysResponseDTO response = new WorkDaysResponseDTO();
        
        List<GWorkDays> results = new ArrayList<>();
        
        Session session = sessionFactory.getCurrentSession();
        
        Calendar e = Calendar.getInstance(); // locale-specific
        e.setTime(req.getRangeEnd());
        e.set(Calendar.HOUR_OF_DAY, 0);
        e.set(Calendar.MINUTE, 0);
        e.set(Calendar.SECOND, 0);
        e.set(Calendar.MILLISECOND, 0);
        
        Calendar c = Calendar.getInstance();
        c.setTime(req.getRangeStart());
        c.set(Calendar.HOUR_OF_DAY, 0);
        c.set(Calendar.MINUTE, 0);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        
        List<GWorkDays> validWorkDaysList = new ArrayList<>();
        boolean foundDuplicate = false;
        
        while(!c.after(e)) {
            GWorkDays rec = gWorkDaysDAO.getGWorkDays(session, req.getBusinessUnit(), c.getTime());
            if(rec == null) {
                rec = new GWorkDays();
                rec.setBusinessUnit(req.getBusinessUnit());
                rec.setCalendarDate(c.getTime());
                switch(c.get(DAY_OF_WEEK)) {
                    case SUNDAY:
                        rec.setWorkDay(req.isSun() ? "T" : "F");
                        break;
                    case MONDAY:
                        rec.setWorkDay(req.isMon() ? "T" : "F");
                        break;
                    case TUESDAY:
                        rec.setWorkDay(req.isTue() ? "T" : "F");
                        break;
                    case WEDNESDAY:
                        rec.setWorkDay(req.isWed() ? "T" : "F");
                        break;
                    case THURSDAY:
                        rec.setWorkDay(req.isThu() ? "T" : "F");
                        break;
                    case FRIDAY:
                        rec.setWorkDay(req.isFri() ? "T" : "F");
                        break;
                    case SATURDAY:
                        rec.setWorkDay(req.isSat() ? "T" : "F");
                        break;
                    default:
                        System.err.println("Unknown day of week!");
                        rec.setWorkDay("F");
                        break;
                }
                validWorkDaysList.add(rec);
            }
            else {
                foundDuplicate = true;
                break;
            }
                        
            c.add(DAY_OF_MONTH, 1);
        }
        
        if(foundDuplicate){
            response.setMessage("DUPLICATE_WORK_DAY_EXIST");
        }
        else{
            for(GWorkDays gWoday : validWorkDaysList){
                gWorkDaysDAO.saveWorkDays(session, gWoday);
                results.add(gWoday);
            }
        }
        
        response.setRecords(results);
        
        return response;
    }
}
