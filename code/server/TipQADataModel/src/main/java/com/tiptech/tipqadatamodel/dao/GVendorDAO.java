// LINT_TAG BE9BD358D7F8D3F47F1FEAB24C5FF63D81FB72E52DA12A8D82087C9C1A5FDE14
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.dto.FindSupplierRequestDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListItemDTO;
import com.tiptech.tipqadatamodel.dto.SubtierSupplierListResponseDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.IntegerType;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GVendorDAO")
public class GVendorDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public boolean isSupplierTypeUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VType", supplierType));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GVendor> supplierTypes = queryList(GVendor.class, conditions, session);
        return supplierTypes.size() > 0;
    }

    @Transactional
    public boolean isSupplierStatusUsed(String supplierType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", supplierType));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GVendor> supplierTypes = queryList(GVendor.class, conditions, session);
        return supplierTypes.size() > 0;
    }

    @Transactional
    public boolean isSupplierCategoryUsed(String supplierCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", supplierCategory));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GVendor> supplierTypes = queryList(GVendor.class, conditions, session);
        return supplierTypes.size() > 0;
    }

    @Transactional
    public List<GVendor> getAllSupplierByCategory(String supplierCategory, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", supplierCategory));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<GVendor> suppliers = queryList(GVendor.class, conditions, session);
        return suppliers;
    }

    @Transactional
    public GVendor getGVendor(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGVendor(session, supplier, businessUnit);
    }

    public GVendor getGVendor(Session session, String supplier, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
//        cr.add(Restrictions.eq("RStatus", "A"));
        GVendor vendor = querySingle(session, GVendor.class, conditions);
        return vendor;
    }

    @Transactional
    public GVendor getActiveGVendor(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getActiveGVendor(session, supplier, businessUnit);
    }

    public GVendor getActiveGVendor(Session session, String supplier, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GVendor vendor = querySingle(session, GVendor.class, conditions);
        return vendor;
    }

    @Transactional
    public GVendor getGVendor(String supplier, List<String> businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGVendor(session, supplier, businessUnit);
    }

    public GVendor getGVendor(Session session, String supplier, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        GVendor vendor = null;
        if(supplier != null && businessUnit != null) {
            conditions.add(new QueryCondition(ConditionType.ILIKE, "VNumber", supplier));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
            vendor = querySingle(session, GVendor.class, conditions);
        }
        return vendor;
    }

    @Transactional
    public GVendor getRatingGVendor(String supplier, List<String> businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getRatingGVendor(session, supplier, businessUnit);
    }

    public GVendor getRatingGVendor(Session session, String supplier, List<String> businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        GVendor vendor = null;
        if(supplier != null && businessUnit != null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "VNumber", supplier));
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
            vendor = querySingle(session, GVendor.class, conditions);
        }
        return vendor;
    }

    @Transactional
    public List<GVendor> getGVendorListForSaveUpdate(String supplier, List<String> businessUnits) {
        Session session= sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        List<GVendor> response = queryList(GVendor.class, conditions, session);
        return  response;
    }

    @Transactional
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
        NativeQuery query = session.createNativeQuery(sb.toString());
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

    @Transactional
    public SubtierSupplierListResponseDTO getSubtierSuppliersList(String primarySupplier, String siteCode, String businessUnit){
        SubtierSupplierListResponseDTO subtierResponse = new SubtierSupplierListResponseDTO();
        List<SubtierSupplierListItemDTO> subtierSuppliers = getSubtiers(primarySupplier,siteCode,businessUnit,1);
        subtierResponse.setSubtiers(subtierSuppliers);
        return subtierResponse;
    }

    @Transactional
    public List<String> getSubtierSuppliers(String primarySupplier, String siteCode, String businessUnit){
        List<String> subtierSuppliers = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2000);
        sb.append("select gv.V_NUMBER from G_VENDOR gv, G_VENDOR_SUBTIERS sub, G_VENDOR_SITES sites \n" +
                    "  where sites.BUSINESS_UNIT = :businessUnit and \n" +
                    "  sites.V_NUMBER = :primarySupplier and \n" +
                    "  sites.G_VENDOR_SITES_PK = sub.G_VENDOR_SITES_PK and\n" +
                    "  sub.G_VENDOR_PK = gv.G_VENDOR_PK\n");
        if (siteCode != null) {
            sb.append(" and sites.SITE_CODE = :siteCode \n");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("primarySupplier", primarySupplier);
        if (siteCode != null) {
            query.setParameter("siteCode", siteCode);
        }
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> gVendorSites = query.list();
        for (Object obj : gVendorSites) {
            subtierSuppliers.add((String) obj);
        }
        return subtierSuppliers;
    }

    @Transactional
    public int getSubtierParentCount(long vendor_pk) {
        String sql = "select count(1) as cnt from g_vendor_subtiers where g_vendor_pk = :pk";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", IntegerType.INSTANCE);
        query.setParameter("pk", vendor_pk);
        int cnt = (Integer) query.uniqueResult();
        return cnt;
    }

    @Transactional
    public int getSubtierChildCount(String v_num, String busunit) {
        String sql = "select count(1) as cnt from g_vendor_subtiers where g_vendor_sites_pk in (select G_VENDOR_SITES_PK from G_VENDOR_SITES where v_number = :vnum and business_unit = :busu)";
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql).addScalar("CNT", IntegerType.INSTANCE);
        query.setParameter("vnum", v_num);
        query.setParameter("busu", busunit);
        int cnt = (Integer) query.uniqueResult();
        return cnt;
    }

    private GVendorHist makeHistoryForGVendor(Session session, GVendor gVendor, String whoModified, Date dateModified) {
        GVendorHist hist = new GVendorHist();
        BeanUtils.copyProperties(gVendor, hist);
        hist.setDateModified(dateModified);
        hist.setWhoModified(whoModified);
        hist.setSupplierRevision(getMaxSupplierRevision(session, gVendor.getVNumber(), gVendor.getBusinessUnit()) + 1);
        return hist;
    }

    public Boolean updateSmRecord(GVendor smRecord, String whoModified, Date dateModified) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(smRecord);
            GVendorHist hist = makeHistoryForGVendor(session, smRecord, whoModified, dateModified);
            session.save(hist);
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

    @Transactional
    public List<Object[]> findSiteManagedSuppliers(FindSupplierRequestDTO req, List<String> businessUnitList) {
        StringBuilder query = new StringBuilder(200);
        query.append(" SELECT DISTINCT G_VENDOR.V_NUMBER, \n" +
                        " G_VENDOR.BUSINESS_UNIT, \n" +
                        " G_VENDOR.ENTERPRISE_IDENTIFIER, \n" +
                        " G_VENDOR.ISSUING_AGENCY_CODE, \n" +
                        " G_VENDOR.V_NAME, \n" +
                        getVendorSiteStatusSelectStatement() +
                        " G_VENDOR.V_TYPE, \n" +
                        " G_VENDOR.PARENT_V_NUMBER, \n" +
                        " G_VENDOR.SR_CATEGORY, \n" +
                        " G_VENDOR.TOOL_MFG_ONLY, \n" +
                        " G_VENDOR.SUBTIER_TYPE, \n" +
                        " G_VENDOR.SUPPLIER_STATUS, \n" +
                        " G_VENDOR.G_VENDOR_PK, \n" +
                        " G_VENDOR_SITES.SITE_CODE \n" +
                        " FROM G_VENDOR G_VENDOR \n" +
                        "   LEFT JOIN G_VENDOR_SITES \n" +
                        "     ON (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n" +
                        "         AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n" +
                        " LEFT JOIN G_VENDOR_SURVEY gvs \n" +
                        " ON  (gvs.SUPPLIER = G_VENDOR.V_NUMBER)  \n" +
                        " AND (G_VENDOR_SITES.SITE_CODE = gvs.SITE_CODE)  \n" +
                        " AND (gvs.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT)  \n" +
                        " LEFT JOIN sr_stat_change SSC \n" +
                        "	ON  (G_VENDOR.V_NUMBER = SSC.V_NUMBER) \n" +
                        "           AND (G_VENDOR.BUSINESS_UNIT = SSC.BUSINESS_UNIT) \n" +
                        "           AND (G_VENDOR_SITES.SITE_CODE = SSC.SITE_CODE)\n" +
                        "           AND SSC.SR_STAT_CHANGE_PK  = (\n" +
                        "               SELECT MAX(SR_STAT_CHANGE_PK) FROM sr_stat_change ssc1 WHERE ( (G_VENDOR.V_NUMBER = SSC1.V_NUMBER) \n" +
                        "                   AND (G_VENDOR.BUSINESS_UNIT = SSC1.BUSINESS_UNIT) \n" +
                        "                   AND (G_VENDOR_SITES.SITE_CODE = SSC1.SITE_CODE)))" +
                        "  WHERE G_VENDOR.R_STATUS = 'A' AND G_VENDOR_SITES.SITE_CODE != 'N/A'\n");

                        if (!StringHelper.isNullorEmpty(req.getSupplier())){
                            if (req.getSupplier().contains("%")){
                                query.append(" AND (G_VENDOR.V_NUMBER like :supplier) \n");
                            } else {
                                query.append(" AND (G_VENDOR.V_NUMBER = :supplier) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSupplierName())) {
                            if (req.getSupplierName().contains("%")){
                                query.append(" AND (UPPER (G_VENDOR.V_NAME) like :supplierName) \n");
                            } else {
                                query.append(" AND (UPPER (G_VENDOR.V_NAME) = :supplierName) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSupplierType())){
                            if (req.getSupplierType().contains("%")){
                                query.append(" AND (G_VENDOR.V_TYPE like :supplierType) \n");
                            } else {
                                query.append(" AND (G_VENDOR.V_TYPE = :supplierType) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSrCategory())) {
                            if (req.getSrCategory().contains("%")) {
                                query.append(" AND (UPPER (G_VENDOR.SR_CATEGORY) like :srCategory) \n");
                            } else {
                                query.append(" AND (UPPER (G_VENDOR.SR_CATEGORY) = :srCategory) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getMfgOnly())){
                            if (req.getMfgOnly().contains("%")){
                                query.append(" AND (G_VENDOR.TOOL_MFG_ONLY like :mfgOnly) \n");
                            } else {
                                query.append(" AND (G_VENDOR.TOOL_MFG_ONLY = :mfgOnly) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getCity())) {
                            if (req.getCity().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.CITY like :city) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.CITY =  :city) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getState())) {
                            if (req.getState().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.STATE like :state) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.STATE = :state) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getPurchasingContact())) {
                            if (req.getPurchasingContact().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.CONTACT1 like :purchasingContact) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.CONTACT1 = :purchasingContact) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getQualityContact())) {
                            if(req.getQualityContact().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.CONTACT2 like :qualityContact) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.CONTACT2 = :qualityContact) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getSupplierName2())){
                            if(req.getSupplierName2().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.V_NAME_2 like :supplierName2) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.V_NAME_2 = :supplierName2) \n");
                            }
                        }


                        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
                            if(req.getSiteCode().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.SITE_CODE like :siteCode) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.SITE_CODE = :siteCode) \n");
                            }
                        }

                        if(!Objects.isNull(req.getDateLastSurvayedFrom())){
                            query.append(" AND ( (gvs.SURVEY_LAST >= :dateLastSurvayedFrom) \n");
                            if(!Objects.isNull(req.getDateLastSurvayedTo())){
                                query.append(" AND (gvs.SURVEY_LAST <= :dateLastSurvayedTo)) \n");
                            }
                            else{
                                query.append(" AND (gvs.SURVEY_LAST <= :dateLastSurvayedFrom)) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getCertified())){
                            if(req.getCertified().contains("%")){
                                query.append(" AND (gvs.CERTIFICATION_FLAG like :certified) \n");
                            }
                            else{
                                query.append(" AND (gvs.CERTIFICATION_FLAG = :certified) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getMrpStatus())){
                            query.append(" AND (G_VENDOR.V_STATUS = :mrpStatus) \n");
                        }

                        if(!Objects.isNull(businessUnitList)){
                            query.append(" AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnitList) )\n");
                        }

                        if(!StringHelper.isNullorEmpty(req.getParentSupplierId())){
                            if(req.getParentSupplierId().contains("%")){
                                query.append(" AND (G_VENDOR.PARENT_V_NUMBER like :parentSupplierId) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR.PARENT_V_NUMBER = :parentSupplierId) \n");
                            }
                        }
                        if(!StringHelper.isNullorEmpty(req.getSubtierType())){
                            if(req.getSubtierType().equals("subtier")) {
                                query.append(" AND (G_VENDOR.SUBTIER_TYPE IN ('B','S') ) \n");
                            }
                        } else{
                           query.append(" AND G_VENDOR.SUBTIER_TYPE IN ('B', 'P') ");
                        }
                        if (!StringHelper.isNullorEmpty(req.getCalibrationSupplier())){
                            if (req.getCalibrationSupplier().contains("%")){
                                query.append(" AND (G_VENDOR.CALIBRATION_SUPPLIER like :calibrationSupplier) \n");
                            } else {
                                query.append(" AND (G_VENDOR.CALIBRATION_SUPPLIER = :calibrationSupplier) \n");
                            }
                        }
                        if (!StringHelper.isNullorEmpty(req.getSuppressEscalationEmail())){
                            if (req.getSuppressEscalationEmail().contains("%")){
                                query.append(" AND (G_VENDOR.SUPPRESS_ESCALATION_EMAIL like :suppressEscalationEmail) \n");
                            } else {
                                query.append(" AND (G_VENDOR.SUPPRESS_ESCALATION_EMAIL = :suppressEscalationEmail) \n");
                            }
                        }
                        query.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "G_VENDOR_SITES", "V_NUMBER", "SITE_CODE", true));
                        query.append(" AND G_VENDOR.R_STATUS = 'A' \n" +
                        " AND G_VENDOR_SITES.R_STATUS = 'A' \n" +
                        " ORDER BY G_VENDOR.V_NUMBER, G_VENDOR.V_NAME" );

            Session session = sessionFactory.getCurrentSession();
            NativeQuery sql = session.createNativeQuery(query.toString());

            if(!Objects.isNull(businessUnitList)){
                sql.setParameterList("businessUnitList", businessUnitList);
            }

            if(!StringHelper.isNullorEmpty(req.getSupplier())){
                sql.setParameter("supplier", req.getSupplier());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierName())){
                sql.setParameter("supplierName", req.getSupplierName());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierType())){
                sql.setParameter("supplierType", req.getSupplierType());
            }


            if(!StringHelper.isNullorEmpty(req.getSrCategory())){
                sql.setParameter("srCategory", req.getSrCategory());
            }

            if(!StringHelper.isNullorEmpty(req.getMfgOnly())){
                sql.setParameter("mfgOnly", req.getMfgOnly());
            }

            if(!StringHelper.isNullorEmpty(req.getCity())){
                sql.setParameter("city", req.getCity());
            }

            if(!StringHelper.isNullorEmpty(req.getState())){
                sql.setParameter("state", req.getState());
            }

            if(!StringHelper.isNullorEmpty(req.getPurchasingContact())){
                sql.setParameter("purchasingContact", req.getPurchasingContact());
            }

            if(!StringHelper.isNullorEmpty(req.getQualityContact())){
                sql.setParameter("qualityContact", req.getQualityContact());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierName2())){
                sql.setParameter("supplierName2", req.getSupplierName2());
            }

            if(!StringHelper.isNullorEmpty(req.getSiteCode())){
                sql.setParameter("siteCode", req.getSiteCode());
            }

            if(!Objects.isNull(req.getDateLastSurvayedFrom())){
                sql.setParameter("dateLastSurvayedFrom", req.getDateLastSurvayedFrom());
            }

            if(!Objects.isNull(req.getDateLastSurvayedTo())){
                sql.setParameter("dateLastSurvayedTo", req.getDateLastSurvayedTo());
            }

            if(!StringHelper.isNullorEmpty(req.getCertified())){
                sql.setParameter("certified", req.getCertified());
            }

            if(!StringHelper.isNullorEmpty(req.getMrpStatus())){
                sql.setParameter("mrpStatus", req.getMrpStatus());
            }

            if(!StringHelper.isNullorEmpty(req.getParentSupplierId())){
                sql.setParameter("parentSupplierId", req.getParentSupplierId());
            }

            if(!StringHelper.isNullorEmpty(req.getCalibrationSupplier())){
                sql.setParameter("calibrationSupplier", req.getCalibrationSupplier());
            }

            if(!StringHelper.isNullorEmpty(req.getSuppressEscalationEmail())){
                sql.setParameter("suppressEscalationEmail", req.getSuppressEscalationEmail());
            }

            List<Object[]> supplierList = sql.list();


        return supplierList;
    }

    @Transactional
    public List<Object[]> findSuppliers(FindSupplierRequestDTO req, List<String> businessUnitList){

        StringBuilder query = new StringBuilder(200);
        query.append(" SELECT DISTINCT G_VENDOR.V_NUMBER, \n" +
                        " G_VENDOR.BUSINESS_UNIT, \n" +
                        " G_VENDOR.ENTERPRISE_IDENTIFIER, \n" +
                        " G_VENDOR.ISSUING_AGENCY_CODE, \n" +
                        " G_VENDOR.V_NAME, \n" +
                        " G_VENDOR.V_STATUS, \n" +
                        " G_VENDOR.V_TYPE, \n" +
                        " G_VENDOR.PARENT_V_NUMBER, \n" +
                        " G_VENDOR.SR_CATEGORY, \n" +
                        " G_VENDOR.TOOL_MFG_ONLY, \n" +
                        " G_VENDOR.SUBTIER_TYPE, \n" +
                        " G_VENDOR.SUPPLIER_STATUS, \n" +
                        " G_VENDOR.G_VENDOR_PK, \n" +
                        " G_VENDOR_SITES.SITE_CODE \n" +
                        " FROM G_VENDOR \n" +
                        "   LEFT JOIN G_VENDOR_SURVEY \n" +
                        "     ON (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n" +
                        "         AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n" +
                        "   LEFT JOIN G_VENDOR_SITES \n" +
                        "     ON (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n" +
                        "         AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n" +
                        "   WHERE G_VENDOR.R_STATUS = 'A' \n");

                        if (!StringHelper.isNullorEmpty(req.getSupplier())){
                            if (req.getSupplier().contains("%")){
                                query.append(" AND (G_VENDOR.V_NUMBER like :supplier) \n");
                            } else {
                                query.append(" AND (G_VENDOR.V_NUMBER = :supplier) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSupplierName())) {
                            if (req.getSupplierName().contains("%")){
                                query.append(" AND (UPPER (G_VENDOR.V_NAME) like :supplierName) \n");
                            } else {
                                query.append(" AND (UPPER (G_VENDOR.V_NAME) = :supplierName) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSupplierType())){
                            if (req.getSupplierType().contains("%")){
                                query.append(" AND (G_VENDOR.V_TYPE like :supplierType) \n");
                            } else {
                                query.append(" AND (G_VENDOR.V_TYPE = :supplierType) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getSrCategory())) {
                            if (req.getSrCategory().contains("%")) {
                                query.append(" AND (UPPER (G_VENDOR.SR_CATEGORY) like :srCategory) \n");
                            } else {
                                query.append(" AND (UPPER (G_VENDOR.SR_CATEGORY) = :srCategory) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getMfgOnly())){
                            if (req.getMfgOnly().contains("%")){
                                query.append(" AND (G_VENDOR.TOOL_MFG_ONLY like :mfgOnly) \n");
                            } else {
                                query.append(" AND (G_VENDOR.TOOL_MFG_ONLY = :mfgOnly) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getCity())) {
                            if (req.getCity().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.CITY like :city) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.CITY =  :city) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getState())) {
                            if (req.getState().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.STATE like :state) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.STATE = :state) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getPurchasingContact())) {
                            if (req.getPurchasingContact().contains("%")) {
                                query.append(" AND (G_VENDOR_SITES.CONTACT1 like :purchasingContact) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.CONTACT1 = :purchasingContact) \n");
                            }
                        }

                        if (!StringHelper.isNullorEmpty(req.getQualityContact())) {
                            if(req.getQualityContact().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.CONTACT2 like :qualityContact) \n");
                            } else {
                                query.append(" AND (G_VENDOR_SITES.CONTACT2 = :qualityContact) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getSupplierName2())){
                            if(req.getSupplierName2().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.V_NAME_2 like :supplierName2) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.V_NAME_2 = :supplierName2) \n");
                            }
                        }


                        if(!StringHelper.isNullorEmpty(req.getSiteCode())){
                            if(req.getSiteCode().contains("%")){
                                query.append(" AND (G_VENDOR_SITES.SITE_CODE like :siteCode) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SITES.SITE_CODE = :siteCode) \n");
                            }
                        }

                        if(!Objects.isNull(req.getDateLastSurvayedFrom())){
                            query.append(" AND ( (G_VENDOR_SURVEY.SURVEY_NEXT >= :dateLastSurvayedFrom) \n");
                            if(!Objects.isNull(req.getDateLastSurvayedTo())){
                                query.append(" AND (G_VENDOR_SURVEY.SURVEY_NEXT <= :dateLastSurvayedTo)) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SURVEY.SURVEY_NEXT <= :dateLastSurvayedFrom)) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getCertified())){
                            if(req.getCertified().contains("%")){
                                query.append(" AND (G_VENDOR_SURVEY.CERTIFICATION_FLAG like :certified) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR_SURVEY.CERTIFICATION_FLAG = :certified) \n");
                            }
                        }

                        if(!StringHelper.isNullorEmpty(req.getMrpStatus())){
                            query.append(" AND (G_VENDOR.V_STATUS = :mrpStatus) \n");
                        }

                        if(!Objects.isNull(businessUnitList)){
                            query.append(" AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnitList) )\n");
                        }

                        if(!StringHelper.isNullorEmpty(req.getParentSupplierId())){
                            if(req.getParentSupplierId().contains("%")){
                                query.append(" AND (G_VENDOR.PARENT_V_NUMBER like :parentSupplierId) \n");
                            }
                            else{
                                query.append(" AND (G_VENDOR.PARENT_V_NUMBER = :parentSupplierId) \n");
                            }
                        }
                        if(!StringHelper.isNullorEmpty(req.getSubtierType())){
                            if(req.getSubtierType().equals("subtier")) {
                                query.append(" AND (G_VENDOR.SUBTIER_TYPE IN ('B','S') ) \n");
                            }
                        } else{
                           query.append(" AND G_VENDOR.SUBTIER_TYPE IN ('B', 'P') ");
                        }

                        if (!StringHelper.isNullorEmpty(req.getCalibrationSupplier())){
                            if (req.getCalibrationSupplier().contains("%")){
                                query.append(" AND (G_VENDOR.CALIBRATION_SUPPLIER like :calibrationSupplier) \n");
                            } else {
                                query.append(" AND (G_VENDOR.CALIBRATION_SUPPLIER = :calibrationSupplier) \n");
                            }
                        }
                        if (!StringHelper.isNullorEmpty(req.getSuppressEscalationEmail())){
                            if (req.getSuppressEscalationEmail().contains("%")){
                                query.append(" AND (G_VENDOR.SUPPRESS_ESCALATION_EMAIL like :suppressEscalationEmail) \n");
                            } else {
                                query.append(" AND (G_VENDOR.SUPPRESS_ESCALATION_EMAIL = :suppressEscalationEmail) \n");
                            }
                        }

                        query.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "G_VENDOR_SITES","V_NUMBER", "SITE_CODE", false));
                        query.append(" AND G_VENDOR.R_STATUS = 'A' \n" +
                        " AND G_VENDOR_SITES.R_STATUS = 'A' \n" +
                        " ORDER BY G_VENDOR.V_NUMBER, G_VENDOR.V_NAME" );

            Session session = sessionFactory.getCurrentSession();
            NativeQuery sql = session.createNativeQuery(query.toString());

            if(!Objects.isNull(businessUnitList)){
                sql.setParameterList("businessUnitList", businessUnitList);
            }

            if(!StringHelper.isNullorEmpty(req.getSupplier())){
                sql.setParameter("supplier", req.getSupplier());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierName())){
                sql.setParameter("supplierName", req.getSupplierName());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierType())){
                sql.setParameter("supplierType", req.getSupplierType());
            }


            if(!StringHelper.isNullorEmpty(req.getSrCategory())){
                sql.setParameter("srCategory", req.getSrCategory());
            }

            if(!StringHelper.isNullorEmpty(req.getMfgOnly())){
                sql.setParameter("mfgOnly", req.getMfgOnly());
            }

            if(!StringHelper.isNullorEmpty(req.getCity())){
                sql.setParameter("city", req.getCity());
            }

            if(!StringHelper.isNullorEmpty(req.getState())){
                sql.setParameter("state", req.getState());
            }

            if(!StringHelper.isNullorEmpty(req.getPurchasingContact())){
                sql.setParameter("purchasingContact", req.getPurchasingContact());
            }

            if(!StringHelper.isNullorEmpty(req.getQualityContact())){
                sql.setParameter("qualityContact", req.getQualityContact());
            }

            if(!StringHelper.isNullorEmpty(req.getSupplierName2())){
                sql.setParameter("supplierName2", req.getSupplierName2());
            }

            if(!StringHelper.isNullorEmpty(req.getSiteCode())){
                sql.setParameter("siteCode", req.getSiteCode());
            }

            if(!Objects.isNull(req.getDateLastSurvayedFrom())){
                sql.setParameter("dateLastSurvayedFrom", req.getDateLastSurvayedFrom());
            }

            if(!Objects.isNull(req.getDateLastSurvayedTo())){
                sql.setParameter("dateLastSurvayedTo", req.getDateLastSurvayedTo());
            }

            if(!StringHelper.isNullorEmpty(req.getCertified())){
                sql.setParameter("certified", req.getCertified());
            }

            if(!StringHelper.isNullorEmpty(req.getMrpStatus())){
                sql.setParameter("mrpStatus", req.getMrpStatus());
            }

            if(!StringHelper.isNullorEmpty(req.getParentSupplierId())){
                sql.setParameter("parentSupplierId", req.getParentSupplierId());
            }

            if(!StringHelper.isNullorEmpty(req.getCalibrationSupplier())){
                sql.setParameter("calibrationSupplier", req.getCalibrationSupplier());
            }

            if(!StringHelper.isNullorEmpty(req.getSuppressEscalationEmail())){
                sql.setParameter("suppressEscalationEmail", req.getSuppressEscalationEmail());
            }

            List<Object[]> supplierList = sql.list();


        return supplierList;

    }

    @Transactional
    public List<GVendor> getGVendorList(String supplier, List<String> businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GVendor> vendorList = queryList(GVendor.class, conditions, session);
        return vendorList;
    }

    public Boolean saveOrUpdateGVendor(GVendor gVendor, String whoModified, Date dateModified)  {
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gVendor);
            GVendorHist hist = makeHistoryForGVendor(session, gVendor, whoModified, dateModified);
            session.save(hist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    /**
     * SR_STAT_CHANGE need not have a record for site managed suppliers when they come in.
     * //38130
     * @return
     */
    private String getVendorSiteStatusSelectStatement() {
        String siteStatusSelect = null;
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            siteStatusSelect = "NVL(SSC.NEW_STATUS, 'U') AS NEW_STATUS, \n";
        } else {
            siteStatusSelect = "ISNULL(SSC.NEW_STATUS, 'U') AS NEW_STATUS, \n";
        }
        return siteStatusSelect;
    }

    @Transactional
    public List<GVendor> getGVendorList(List<String> supplierNumberList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "VNumber", supplierNumberList));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GVendor> response = queryList(GVendor.class, conditions);
        return response;
    }

    @Transactional
    public List<GVendor> getGVendorListPerParent(String parentVNumber, List<String> businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "parentVNumber", parentVNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GVendor> vendorList = queryList(GVendor.class, conditions, session);
        return vendorList;
    }

    @Transactional
    public long getMaxSupplierRevision(String supplierNumber, String businessUnit) {
        return getMaxSupplierRevision(sessionFactory.getCurrentSession(), supplierNumber, businessUnit);
    }

    public long getMaxSupplierRevision(Session session, String supplierNumber, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(SUPPLIER_REVISION) AS MAX_SUPPLIER_REVISION FROM G_VENDOR_HIST WHERE V_NUMBER = :supplierNumber AND BUSINESS_UNIT = :businessUnit");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAX_SUPPLIER_REVISION", StandardBasicTypes.LONG);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("businessUnit", businessUnit);
        Long max = (Long) query.uniqueResult();
        return max == null ? 0L : max;
    }

    @Transactional
    public GVendor getActiveGVendor(String supplier, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", supplier));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GVendor vendor = querySingle(GVendor.class, conditions);
        return vendor;
    }
}
