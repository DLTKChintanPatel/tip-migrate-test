// LINT_TAG 520FD3D4E38FC19466D972496E14FB32522DE18A0293D503BFCE1F29C7BB122A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChCustomerType;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "CustomerTypeDAO")
@Transactional
public class CustomerTypeDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<ChCustomerType> getAcitveDeactiveCustomerTypes(List<String> businessUnits, String rStatus) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(ChCustomerType.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rStatus));
        
        List<ChCustomerType> customerTypeList = cr.list();
        return customerTypeList;     
    }
}
