/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import com.tiptech.tipqadatamodel.domain.GVendorSubtier;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author pkk
 */
@Repository(value = "GVendorSubtierDAO")
@Transactional
public class GVendorSubtierDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GVendorSubtier CreateSubtierLink(long GVendorSitePK, long GVendorPK) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        GVendorSubtier newSubtier = new GVendorSubtier(GVendorSitePK, GVendorPK);

        session.save(newSubtier);

        tx.commit();
        session.close();
        return newSubtier;
    }
    
    public boolean DeleteSubtierLink(long GVendorSitePK, long GVendorPK) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("DELETE FROM G_VENDOR_SUBTIER WHERE G_VENDOR_SITES_PK = :VSPK AND G_VENDOR_PK = :VPK");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("VSPK", GVendorSitePK);
        query.setParameter("VPK", GVendorPK);
        
        int result = query.executeUpdate();
        
        if ( result == 0 ) {
            return false;
        }

        return true;
    }
}
