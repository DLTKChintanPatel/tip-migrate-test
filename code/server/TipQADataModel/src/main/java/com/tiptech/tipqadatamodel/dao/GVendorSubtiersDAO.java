// LINT_TAG 3E6C34DC9E0AAB7F89A7B7A145AB4E3F94D1DD37D0363F53132AE88431C9863
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.*;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author pkk
 */
@Repository(value = "GVendorSubtiersDAO")
@Transactional
public class GVendorSubtiersDAO extends BaseDAO{

    @Autowired
    private SessionFactory sessionFactory;

    private GVendorSubtiersHist makeSubtierLinkHistoryRecord(long GVendorSitePK, long GVendorPK, String subtierSiteCode, long supplierRevision, boolean delete) {
        GVendorSubtiersHist hist = new GVendorSubtiersHist();
        hist.setgVendorSitesPk(GVendorSitePK);
        hist.setgVendorPk(GVendorPK);
        hist.setSubtierSiteCode(subtierSiteCode);
        hist.setRStatus(delete ? "I": "A");
        hist.setSiteSupplierRevision(supplierRevision);
        return hist;
    }

    public GVendorSubtiers CreateSubtierLink(long GVendorSitePK, long GVendorPK, String subtierSiteCode, long supplierRevision) {

        GVendorSubtiers newSubtier = null;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);

            newSubtier = new GVendorSubtiers(GVendorSitePK, GVendorPK, subtierSiteCode);
            session.save(newSubtier);
            GVendorSubtiersHist gVendorSubtiersHist = makeSubtierLinkHistoryRecord(GVendorSitePK, GVendorPK, subtierSiteCode, supplierRevision, false);
            session.save(gVendorSubtiersHist);
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

        return newSubtier;
    }

    public boolean DeleteSubtierLink(long GVendorSitePK, long GVendorPK, String subtierSiteCode, long supplierRevision) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("DELETE FROM G_VENDOR_SUBTIERS WHERE G_VENDOR_SITES_PK = :VSPK AND G_VENDOR_PK = :VPK");

        // Add site code filter if provided
        if (subtierSiteCode != null && !subtierSiteCode.isEmpty()) {
            sb.append(" AND SUBTIER_SITE_CODE = :SITE_CODE");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("VSPK", GVendorSitePK);
        query.setParameter("VPK", GVendorPK);

        if (subtierSiteCode != null && !subtierSiteCode.isEmpty()) {
            query.setParameter("SITE_CODE", subtierSiteCode);
        }

        int result = query.executeUpdate();

        if ( result == 0 ) {
            return false;
        }
        GVendorSubtiersHist gVendorSubtiersHist = makeSubtierLinkHistoryRecord(GVendorSitePK, GVendorPK, subtierSiteCode, supplierRevision, true);
        session.save(gVendorSubtiersHist);
        return true;
    }

    public boolean checkIfVendorIsSubtier(GVendor gVendor){
        boolean response = false;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendor", gVendor, "gVendorSubtiersId"));
        List<GVendorSubtiers> gVendorSubtiersList = queryList(GVendorSubtiers.class, conditions, session);
        if(gVendorSubtiersList != null){
            response = (gVendorSubtiersList.size() > 0);
        }
        return response;
    }

    public GVendorSubtiers getGVendorSubtiersRecord(GVendor gVendor, GVendorSites gVendorSites){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendor", gVendor, "gVendorSubtiersId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorSites", gVendorSites, "gVendorSubtiersId"));
        GVendorSubtiers gVendorSubtiers = querySingle(session, GVendorSubtiers.class, conditions);
        return gVendorSubtiers;
    }
}
