/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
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
    
    final static Logger logger = LogManager.getLogger(NcTypeDAO.class);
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
    
    public List<NcType> getNcTypesToCreate(List<String> ncTypesToCreate, List<String> businessUnitList, String modLinkFrom, String typeSrClass) throws Exception {
        List<NcType> NcTypesForNc = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(NcType.class);
            cr.add(Restrictions.in("typeCode", ncTypesToCreate));
            cr.add(Restrictions.in("businessUnit", businessUnitList));
            if (modLinkFrom == null) {
                modLinkFrom = "";
            }
            switch (modLinkFrom) {
                case "NC": 
                    cr.add(Restrictions.eq("appliesToNc", "T"));
                    break;
                case "RI": 
                    cr.add(Restrictions.eq("appliesToRi", "T"));
                    break;
                case "IP": 
                    cr.add(Restrictions.eq("appliesToIp", "T"));
                    break;
                case "PS": 
                    cr.add(Restrictions.eq("appliesToPs", "T"));                
                    break;
                case "SN": 
                    cr.add(Restrictions.eq("appliesToSn", "T"));
                    break;
                default:
                    logger.log(Level.DEBUG, "Mod link from value is empty.");
                    break;
            }
            
            if (!StringHelper.isNullorEmpty(typeSrClass)) {
                cr.add(Restrictions.eq("typeSrClass", typeSrClass));
            }

            cr.addOrder(Order.asc("typeOrder"));
            cr.addOrder(Order.asc("typeCode"));
            NcTypesForNc = cr.list();
        } catch (Exception ex) {
            StringBuilder strBuild = new StringBuilder(150);
            strBuild.append("Exception occured while trying to extract NC types for create.")
                    .append("\n The input parameters are : ")
                    .append("Type Codes :")
                    .append(ncTypesToCreate.toString())
                    .append(" and Business Unit :")
                    .append(businessUnitList.toString());
            logger.log(Level.ERROR, strBuild.toString(), ex);
            throw new Exception("There are no NC types configured for creation. Please verify user setup.");//BADRI : TODO from Lang
        }
        return NcTypesForNc;
    }
}
