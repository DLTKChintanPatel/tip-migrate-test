package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBinLocationCodes;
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
 * @author rjw
 */
@Repository(value = "GBinLocationCodesDAO")
@Transactional
public class GBinLocationCodesDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;
    
    public GBinLocationCodes getBinLocationCode (String value, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GBinLocationCodes.class);
        cr.add(Restrictions.eq("binLocationCode", value));
        cr.add(Restrictions.in("businessUnit", businessUnitList));

        GBinLocationCodes gBinLocationCodes = (GBinLocationCodes) cr.uniqueResult();   
        return gBinLocationCodes;        
    }
    
}
