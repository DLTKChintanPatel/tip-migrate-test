/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListItemDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.type.IntegerType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GVendorDAO")
@Transactional
public class GVendorDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public boolean isSupplierTypeUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("VType", supplierType));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public boolean isSupplierStatusUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("supplierStatus", supplierType));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public boolean isSupplierCategoryUsed(String supplierCategory, String businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("srCategory", supplierCategory));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnitList));
        List<GVendor> supplierTypes = cr.list();
        return supplierTypes.size() > 0;
    }
    
    public List<GVendor> getAllSupplierByCategory(String supplierCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("srCategory", supplierCategory));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List<GVendor> suppliers = cr.list();
        return suppliers;
    }
    
    public GVendor getGVendor(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("RStatus", "A"));
        GVendor vendor = (GVendor) cr.uniqueResult();
        return vendor;
    }
    
    private List<SubtierSupplierListItemDTO> getSubtiers(String vid, String site, String bu, int level) {
        List<SubtierSupplierListItemDTO> tlist = new ArrayList();
        
        StringBuilder sb = new StringBuilder(800);
        sb.append("select v.v_number, \n");
        sb.append("       v.v_name, \n");
        sb.append("       v.v_type, \n");
        sb.append("       v.v_status, \n");
        sb.append("       v.supplier_status, \n");
        sb.append("       v.parent_v_number, \n");
        sb.append("       v.sr_category, \n");
        sb.append("       v.v_buss_code, \n" );
        sb.append("       v.tool_mfg_only, \n");
        sb.append("       v.subtier_type, \n");
        sb.append("       v.business_unit, \n");
        sb.append("       v.issuing_agency_code, \n" );
        sb.append("       v.enterprise_identifier, \n");
        sb.append("       v.g_vendor_pk, \n");
        sb.append("       vs2.site_code \n");
        sb.append("from g_vendor_sites vs \n");
        sb.append("inner join g_vendor_subtiers vst on vst.G_VENDOR_SITES_PK = vs.G_VENDOR_SITES_PK \n");
        sb.append("inner join g_vendor v on v.G_VENDOR_PK = vst.G_VENDOR_PK \n");
        sb.append("left outer join g_vendor_sites vs2 on vs2.V_NUMBER = v.V_NUMBER \n");
        sb.append("and vs2.BUSINESS_UNIT = v.BUSINESS_UNIT \n");
        sb.append("where vs.v_number = :supplier \n");
        sb.append("and vs.business_unit = :bu \n");
        sb.append("and vs.site_code = :site");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("supplier", vid);
        query.setParameter("site", site);
        query.setParameter("bu", bu);
        
        List<Object[]> gVendorSites = query.list();  
        
        for (Object[] queryResult : gVendorSites) {
            SubtierSupplierListItemDTO dto = new SubtierSupplierListItemDTO(queryResult, Integer.toString(level));
            String site_code = (String)queryResult[14];
            int idx = tlist.indexOf(dto);
            if ( idx == -1 ) {
                tlist.add(dto);
            } 
            //Recursively calling itself with the current level results, depth limited to 5
            if ( site_code != null && site_code.length() > 0 && level < 5) {
                // 
                List<SubtierSupplierListItemDTO> res = getSubtiers(dto.getSupplierNumber(), site_code, dto.getBusinessUnit(), level + 1);
                if ( res.size() > 0 ) {
                    if ( idx > -1 && (idx + 1) < tlist.size() ) {
                        tlist.addAll(idx + 1, res);
                    } else {
                        tlist.addAll(res);
                    }
                }
            }          
        }
        return tlist;
    }
    
    public SubtierSupplierListResponseDTO getSubtierSuppliersList(String primarySupplier, String siteCode, String businessUnit){
        SubtierSupplierListResponseDTO subtierResponse = new SubtierSupplierListResponseDTO();
        List<SubtierSupplierListItemDTO> subtierSuppliers = getSubtiers(primarySupplier,siteCode,businessUnit,1);
        subtierResponse.setSubtiers(subtierSuppliers);
        return subtierResponse;
    }
    
    public List<String> getSubtierSuppliers(String primarySupplier, String siteCode, String businessUnit){
        List<String> subtierSuppliers = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select gv.V_NUMBER from G_VENDOR gv, G_VENDOR_SUBTIERS sub, G_VENDOR_SITES sites \n" +
                    "  where sites.BUSINESS_UNIT = :businessUnit and \n" +
                    "  sites.V_NUMBER = :primarySupplier and \n" +
                    "  sites.SITE_CODE = :siteCode and \n" +
                    "  sites.G_VENDOR_SITES_PK = sub.G_VENDOR_SITES_PK and\n" +
                    "  sub.G_VENDOR_PK = gv.G_VENDOR_PK");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("primarySupplier", primarySupplier);
        query.setParameter("siteCode", siteCode);
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> gVendorSites = query.list();   
        for (Object obj : gVendorSites) {
            subtierSuppliers.add((String) obj);
        }
        return subtierSuppliers;
    }
    
    public int getSubtierParentCount(long vendor_pk) {
        String sql = "select count(1) as cnt from g_vendor_subtiers where g_vendor_pk = :pk";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql).addScalar("CNT", IntegerType.INSTANCE);
        query.setParameter("pk", vendor_pk);
        int cnt = (Integer) query.uniqueResult();
        return cnt;
    }
    
    public int getSubtierChildCount(String v_num, String busunit) {
        String sql = "select count(1) as cnt from g_vendor_subtiers where g_vendor_sites_pk in (select G_VENDOR_SITES_PK from G_VENDOR_SITES where v_number = :vnum and business_unit = :busu)";
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql).addScalar("CNT", IntegerType.INSTANCE);
        query.setParameter("vnum", v_num);
        query.setParameter("busu", busunit);
        int cnt = (Integer) query.uniqueResult();
        return cnt;
    }

    public Boolean updateSmRecord(GVendor smRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(smRecord); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }

}
