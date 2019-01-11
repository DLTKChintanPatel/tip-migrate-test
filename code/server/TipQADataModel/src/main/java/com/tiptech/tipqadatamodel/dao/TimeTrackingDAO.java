// LINT_TAG DD5B239D232FC2FBD47746D8C1E462873875C6ABEE9ED8CF12EBCCF1A4CC0D14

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
            time.setIpsn(req.getSn());
            if(req.isIsSave()){
                session.save(time);
            }else{
                session.update(time);
            }   
        }else if("RI".equals(req.getModuleType())){
            RiTime time = new RiTime();
            PropertyHelper.copyProperties(req, time);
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
