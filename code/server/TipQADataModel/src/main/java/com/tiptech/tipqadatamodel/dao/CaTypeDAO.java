// LINT_TAG 513C34B9B5DE7348806349055D30855667BEE31F4FDCE57D782A22FBC2FF14D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CaTypeHist;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */

@Repository(value = "CaTypeDAO")
@Transactional
public class CaTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
     
    public CaTypeHist getCaType(List<String> businessUnitList,long typeRev, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaTypeHist.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("typeRev", typeRev));
        ca.add(Restrictions.eq("type", type));
        CaTypeHist caTypes = (CaTypeHist) ca.uniqueResult();   
        return caTypes;
    }
    
    public List<CaType> getCaTypesToCreate(List<String> caTypesToCreate, List<String> businessUnitList, String module){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("type", caTypesToCreate));
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if ("PS".equals(module)) {
            ca.add(Restrictions.eq("appliesToPs", "T"));
        }
        
        ca.addOrder(Order.asc("typeOrder"));
        List<CaType> CaTypesForCa = ca.list();   
        return CaTypesForCa;
    }
    
    public CaType getCaType(List<String> businessUnitList, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("type", type));
        ca.addOrder(Order.desc("typeRev"));
        List<CaType> caTypes = (List<CaType>)ca.list();
        if(caTypes != null && caTypes.isEmpty()) {
            return caTypes.get(0);
        } else {
            return null;
        }
    }
    
    public List<CaType> getCaTypeList(String type, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if(!isNullorEmpty(type)) {
            ca.add(Restrictions.like("type", type));
        }
        List<CaType> caTypes = (List<CaType>)ca.list();
        List<CaType> response = new ArrayList<>();
        if(caTypes != null && caTypes.isEmpty()) {
            response.addAll(caTypes);
        }
        return response;
    }
    
    public void updateSaveCaTypeRecord(CaType caType, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        
        if(isNew) {
            session.save(caType);
        } else {
            session.update(caType);
        }
    }
    
    public Boolean deleteCaTypeRecord(String type, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM CA_TYPE \n");
        sb.append("WHERE CA_TYPE.TYPE = :type \n");
        sb.append("AND CA_TYPE.BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("type", type);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    
}
