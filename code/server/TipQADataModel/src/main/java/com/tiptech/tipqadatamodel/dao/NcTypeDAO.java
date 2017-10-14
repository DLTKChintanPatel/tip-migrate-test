/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "NcTypeDAO")
@Transactional
public class NcTypeDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public NcType getNcType(String aTypeCode, long aTypeRev, String aBusinessUnit) {
        NcType ncType;
        
        if (aTypeRev > 0) {
            NcTypeHist ncTypeHist = getNcTypeHist(aTypeCode, aTypeRev, aBusinessUnit);
            ncType = new NcType();
            BeanUtils.copyProperties(ncTypeHist, ncType, PropertyHelper.getNullPropertyNames(ncTypeHist));
        } else { //lgh 12/9/2015: get current type from NC_TYPE
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(NcType.class);

            cr.add(Restrictions.eq("typeCode", aTypeCode));
            cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
            ncType = (NcType) cr.uniqueResult();
        }
        
        return ncType;
    }
    
    public NcTypeHist getNcTypeHist(String aTypeCode, long aTypeRev, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcTypeHist.class);
        
        cr.add(Restrictions.eq("typeCode", aTypeCode));
        cr.add(Restrictions.eq("typeRev", aTypeRev));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        NcTypeHist ncTypeHist = (NcTypeHist) cr.uniqueResult(); 
        
        return ncTypeHist;
    }
    
    public NcTypeHist getNcTypeHistRecord(String aTypeCode, long aTypeRev, List<String> aBusinessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcTypeHist.class);
        
        cr.add(Restrictions.eq("typeCode", aTypeCode));
        cr.add(Restrictions.eq("typeRev", aTypeRev));
        cr.add(Restrictions.in("businessUnit", aBusinessUnitList));
        NcTypeHist ncTypeHist = (NcTypeHist) cr.uniqueResult(); 
        
        return ncTypeHist;
    }
        
    public List<NcType> getAvailableNcTypes(String businessUnit, Long ncQty, List<String> allowedTypes) throws Exception{
        Session session = sessionFactory.getCurrentSession();  
        Criteria cr = session.createCriteria(NcType.class);
        
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.in("typeCode", allowedTypes));
        cr.add(Restrictions.eq("typeSrClass", "P"));
        
        if (ncQty != 1) {
            cr.add(Restrictions.eq("activateDispositionManager", "F"));
        }
        
        return (List<NcType>) cr.list();
    }
    
    public List<NcType> getNcTypesToCreate(List<String> ncTypesToCreate, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(NcType.class);
        cr.add(Restrictions.in("typeCode", ncTypesToCreate));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("appliesToPs", "T"));
        List<NcType> NcTypesForNc = cr.list();   
        return NcTypesForNc;
    }
}
