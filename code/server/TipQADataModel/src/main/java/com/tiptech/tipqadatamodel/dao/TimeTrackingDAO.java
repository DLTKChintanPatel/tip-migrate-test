// LINT_TAG A572C674C9AF2CF3AA34A5112B66FB4EBDBAAA1B74EF639B80C218292DBC497E

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpTime;
import com.tiptech.tipqadatamodel.domain.RiTime;
import com.tiptech.tipqadatamodel.dto.TimeTrackingDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "TimeTrackingDAO")
@Transactional
public class TimeTrackingDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    
    public TimeTrackingDAO() {

    }
    
    public void saveTimeTracking(TimeTrackingDTO req) {
        Session session = sessionFactory.getCurrentSession();
        if("IP".equals(req.getModuleType())){
            IpTime time = new IpTime();
            PropertyHelper.copyProperties(req, time);
            time.setIpTimePk(req.getPk());
            time.setIpsn(req.getSn());
            if(req.isIsSave()){
                session.save(time);
            }else{
                session.update(time);
            }   
        }else if("RI".equals(req.getModuleType())){
            RiTime time = new RiTime();
            PropertyHelper.copyProperties(req, time);
            time.setRiTimePk(req.getPk());
            time.setRisn(req.getSn());
            if(req.isIsSave()){
                session.save(time);
            }else{
                session.update(time);
            }
        }
    }
    
    public <T> T getTimeTrack(long sn , String moduleType, String businessUnit, Class<T> classType) throws Exception{
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(classType);
        if("IP".equals(moduleType)){
            cr.add(Restrictions.in("ipsn", sn));
        }else if("RI".equals(moduleType)){
            cr.add(Restrictions.in("risn", sn));
        }
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<T> timeObjList = (List<T>) cr.list();
        T timeTrack = PropertyHelper.consolidateSecurityProperties(timeObjList, classType);
        return timeTrack;
    }
    
}
