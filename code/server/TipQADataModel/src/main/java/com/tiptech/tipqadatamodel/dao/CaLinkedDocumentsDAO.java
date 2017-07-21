/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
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

@Repository(value = "CaLinkedDocumentsDAO")
@Transactional
public class CaLinkedDocumentsDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<CaLinkedDocuments> getCaDocuments (String businessUnit, Long casn){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(CaLinkedDocuments.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.eq("casn", casn));
        List<CaLinkedDocuments> CaDocuments = ca.list();   
        return CaDocuments;
      }
      
    
}
