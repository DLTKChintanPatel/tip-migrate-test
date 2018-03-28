/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.FindFormWorkCenterRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */

@Repository(value = "WorkCenterDAO")
@Transactional
public class WorkCenterDAO extends BaseDAO {
    
    public GWorkCenter getWorkCenter(String workCenter, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        cr.add(Restrictions.eq("workCenter", workCenter));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        return (GWorkCenter) cr.uniqueResult();
    }
    
    public List<GWorkCenter> getWorkCenterList(FindFormWorkCenterRequestDTO req, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GWorkCenter.class);
        
        if(!StringHelper.isNullorEmpty(req.getWorkCenter())){
            if(req.getWorkCenter().contains("%") || req.getWorkCenter().contains("_")){
                cr.add(Restrictions.like("workCenter", req.getWorkCenter()));
            }else{
                cr.add(Restrictions.eq("workCenter", req.getWorkCenter()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getDescription())){
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("wcDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("wcDesc", req.getDescription()));
            }
        }

        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GWorkCenter> response = cr.list();
        return response;
    }
    
}
