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

    private GVendorSubtiersHist makeSubtierLinkHistoryRecord(long GVendorSitePK, long GVendorPK, long supplierRevision, boolean delete) {
        GVendorSubtiersHist hist = new GVendorSubtiersHist();
        hist.setGVendorSitesPk(getGVendorSitesRecordByPk(GVendorSitePK));
        hist.setGVendorPk(getGVendorRecordByPk(GVendorPK));
        hist.getGVendorSitesPk().setGVendorSitesPk(GVendorSitePK);
        hist.setRStatus(delete ? "I": "A");
        hist.setSiteSupplierRevision(supplierRevision);
        return hist;
    }

    public GVendorSites getGVendorSitesRecordByPk(long fieldValue) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorSitesPk", fieldValue));
        GVendorSites gVendorSites = querySingle(GVendorSites.class, conditions);
        return gVendorSites;
    }

    public GVendor getGVendorRecordByPk(long fieldValue) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorPk", fieldValue));
        GVendor gVendor= querySingle(GVendor.class, conditions);
        return gVendor;
    }

    public GVendorSubtiers CreateSubtierLink(long GVendorSitePK, long GVendorPK, long supplierRevision) {

        GVendorSubtiers newSubtier = null;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(10000);

            newSubtier = new GVendorSubtiers(GVendorSitePK, GVendorPK);
            session.save(newSubtier);
            GVendorSubtiersHist gVendorSubtiersHist = makeSubtierLinkHistoryRecord(GVendorSitePK, GVendorPK, supplierRevision, false);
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

    public boolean DeleteSubtierLink(long GVendorSitePK, long GVendorPK, long supplierRevision) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("DELETE FROM G_VENDOR_SUBTIERS WHERE G_VENDOR_SITES_PK = :VSPK AND G_VENDOR_PK = :VPK");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("VSPK", GVendorSitePK);
        query.setParameter("VPK", GVendorPK);

        int result = query.executeUpdate();

        if ( result == 0 ) {
            return false;
        }
        GVendorSubtiersHist gVendorSubtiersHist = makeSubtierLinkHistoryRecord(GVendorSitePK, GVendorPK, supplierRevision, true);
        session.save(gVendorSubtiersHist);
        return true;
    }

    public boolean checkIfVendorIsSubtier(long GVendorPk){
        boolean response = false;
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorPk", GVendorPk, "gVendorSubtiersId"));
        List<GVendorSubtiers> gVendorSubtiersList = queryList(GVendorSubtiers.class, conditions, session);
        if(gVendorSubtiersList != null){
            response = (gVendorSubtiersList.size() > 0);
        }
        return response;
    }

    public GVendorSubtiers getGVendorSubtiersRecord(long GVendorPk, long GVendorSitesPk){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorPk", GVendorPk, "gVendorSubtiersId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "GVendorSitesPk", GVendorSitesPk, "gVendorSubtiersId"));
        GVendorSubtiers gVendorSubtiers = querySingle(session, GVendorSubtiers.class, conditions);
        return gVendorSubtiers;
    }
}
