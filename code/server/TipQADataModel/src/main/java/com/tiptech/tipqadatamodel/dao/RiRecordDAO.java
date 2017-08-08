/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiRecord;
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
@Repository(value = "RiRecordDAO")
@Transactional
public class RiRecordDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
     public  List<RiRecord> getSiRecords(String businessUnit,String supplier){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(RiRecord.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       cr.add(Restrictions.eq("inspOrigin", "S"));
       cr.add(Restrictions.eq("RStatus", "A"));
       List<RiRecord> siRecords = (List<RiRecord>)cr.list();
       return siRecords;
    }
}
