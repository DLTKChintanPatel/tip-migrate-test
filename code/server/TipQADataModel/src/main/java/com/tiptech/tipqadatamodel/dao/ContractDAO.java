/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import java.util.ArrayList;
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
 * @author lgh
 */

@Repository(value = "ContractDAO")
@Transactional
public class ContractDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public GContract getContract(String aProject, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    public List<GProgramProjectRel> getProgramProjectRel(String aProject, String aBusinessUnit, String aMasterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProgramProjectRel.class);
        
        List<String> businessUnits = new ArrayList();
        businessUnits.add(aBusinessUnit);
        businessUnits.add(aMasterBusinessUnit);
        
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GProgramProjectRel> gProgramProjectRels = cr.list();
        return gProgramProjectRels;
    }
    
}
