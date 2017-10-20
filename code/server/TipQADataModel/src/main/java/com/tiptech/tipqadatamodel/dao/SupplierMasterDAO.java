/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "SupplierMasterDAO")
@Transactional
public class SupplierMasterDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SupplierBySiteCodeDTO getSupplierBySiteCode(String businessUnit){
        String sql = 
                "SELECT G_BUSINESS_UNIT.ACTIVATE_SUPPLIER_BY_SITE_CODE, \n" +
                "G_BUSINESS_UNIT.BU_IS_MASTER_BU, \n" +
                "G_BUSINESS_UNIT.PARENT_BU \n" +
                "FROM G_BUSINESS_UNIT \n" +
                "WHERE \n" +
                " (G_BUSINESS_UNIT.BUSINESS_UNIT = :businessUnit) \n" +
                " ORDER BY G_BUSINESS_UNIT.BUSINESS_UNIT_REV DESC";
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> temp = query.list();
        SupplierBySiteCodeDTO response = new SupplierBySiteCodeDTO();
        
        response.setActivateSupplierBySiteCode((String)temp.get(0)[0]);
        response.setBuIsMaster((String)temp.get(0)[1]);
        response.setParentBU((String)temp.get(0)[2]);
        return response;
    }
    
    public List<SupplierListResultDTO> getSupplierList(String businessUnit,String parentBU, String queryRequest){
        
        String isoSQL = "YYYY-MM-DD HH24:MI:SS";
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                "SELECT G_VENDOR.*, \n" +
                    "G_VENDOR_SITES.CONTACT1, \n" +
                    "G_VENDOR_SITES.CONTACT1_PHONE, \n" +
                    "G_VENDOR_SITES.CONTACT1_EMAIL, \n" +
                    "G_VENDOR_REPORT_SETUP.V_QUAL_EMAIL, \n" +
                    "G_VENDOR_REPORT_SETUP.V_QUAL_FIRST, \n" +
                    "G_VENDOR_REPORT_SETUP.V_QUAL_LAST, \n" +
                    "G_VENDOR_REPORT_SETUP.LETTER_GROUP, \n" +
                    "SR_STAT_CHANGE.NEW_STATUS, \n" +
                    "G_VENDOR_SURVEY.SURVEY_LAST, \n" +
                    "G_VENDOR_SURVEY.SURVEY_NEXT, \n" +
                    "G_VENDOR_SURVEY.SURVEY_TYPE, \n" +
                    "G_VENDOR_SURVEY.APP_CLASS, \n" +
                    "G_VENDOR_SURVEY.SURVEY_REQ, \n" +
                    "G_VENDOR_SURVEY.SURVEY_BY, \n" +
                    "to_char(G_VENDOR_SURVEY.S_FOLLOW_DUE, '" + isoSQL + "'), \n"+ 
                    "G_VENDOR_SITES.SITE_CODE \n"+ 
                    "FROM G_VENDOR \n" +
                    "Left JOIN G_VENDOR_SITES ON \n" +
                    "    (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n" +
                    "    AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n" +
                    "LEFT JOIN G_VENDOR_REPORT_SETUP ON \n" +
                    "    (G_VENDOR.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT) \n" +
                    "    AND (G_VENDOR.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER) \n" +
                    "LEFT JOIN SR_STAT_CHANGE ON \n" +
                    "     (G_VENDOR.V_NUMBER = SR_STAT_CHANGE.V_NUMBER) \n"+
                    "     AND G_VENDOR.BUSINESS_UNIT = SR_STAT_CHANGE.SUPPLIER_STATUS \n" +
                    "LEFT JOIN G_VENDOR_SURVEY ON \n" +
                    "   (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n" +
                    "   AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n" +
                    "WHERE G_VENDOR_SITES.USE_FOR_REPORTS = 'T' \n" +
                        "AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n" +
                        "AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE) \n"); 
                       
        if(parentBU != null){
            sql.append(" AND ((G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE) OR G_VENDOR.BUSINESS_UNIT = :parentBU)");
        } else {
            sql.append(" AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE)");       
        }
        
        //Must Start with and 
        if(queryRequest != null){
           sql.append(queryRequest);
        }
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if(parentBU != null){
            query.setParameter("parentBU", parentBU);
        }
        List<Object[]> queryResponse = query.list();
        List<SupplierListResultDTO> response = new ArrayList();
        DateTimeFormatter dtf = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        for(Object item[] : queryResponse){
            SupplierListResultDTO supplier = new SupplierListResultDTO();
            
            supplier.setSupplier((String)item[0]);
            supplier.setSupplierName((String)item[1]);
            supplier.setMRP_Status((String)item[2]);
            supplier.setLastReceipt((Date)item[3]);
            supplier.setBusinessCode((String)item[4]);
            supplier.setLaborType((String)item[5]);
            supplier.setQualityRating((String)item[6]);
            supplier.setDeliveryRating((String)item[7]);
            supplier.setPriceRating((String)item[8]);
            supplier.setOtherRating((String)item[9]);
            supplier.setOverall1Month((item[10] != null)?((BigDecimal)item[10]) : null);
            supplier.setOverall3Month((item[11] != null)?((BigDecimal)item[11]) : null);
            supplier.setOverall12Month((item[12] != null)?((BigDecimal)item[12]) : null);
            supplier.setQuality1Month((item[13] != null)?((BigDecimal)item[13]) : null);
            supplier.setQuality3Month((item[14] != null)?((BigDecimal)item[14]) : null);
            supplier.setQuality12Month((item[15] != null)?((BigDecimal)item[15]) : null);
            supplier.setPerGoal((item[16] != null)?((BigDecimal)item[16]) : null);
            supplier.setNumericGoal((item[7] != null)?((BigDecimal)item[17]) : null);
            supplier.setSupplierType((String)item[18]);
            supplier.setSupplierMtsn((item[19] != null )?((BigDecimal)item[19]).longValueExact():0L);
            supplier.setDateReceivedOnDock((Date)item[20]);
            supplier.setRStatus((String)item[21]);
            supplier.setLastMonthRated((item[23] != null)?((BigDecimal)item[23]) : null);
            supplier.setLastYearRated((item[24] != null)?((BigDecimal)item[24]) : null);
            supplier.setOverall6Month((item[26] != null)?((BigDecimal)item[26]) : null);
            supplier.setQuality6Month((item[27] != null)?((BigDecimal)item[27]) : null);
            supplier.setBusinessUnit((String)item[28]);
            supplier.setSrCategory((String)item[30]);
            supplier.setPoYearToDate((item[31] != null)?((BigDecimal)item[31]) : null);
            supplier.setPaymentYearToDate((item[32] != null)?((BigDecimal)item[32]) : null); 
            supplier.setPreviousYearPOTotal((item[33] != null)?((BigDecimal)item[33]) : null);
            supplier.setSupplierStatus((String)item[34]);
            supplier.setAppliesToFRACAS((String)item[35]);
            supplier.setParentSupplierID((String)item[36]);
            supplier.setDateSupplierLastLoggedIn((Date)item[43]);
            supplier.setSupplierLimitedToToolManufacturing((String)item[44]);
            supplier.setSubtierType((String)item[46]);
            supplier.setQualityContact((String)item[50]);
            supplier.setQualityContactPhone((String)item[51]);
            supplier.setQualityContactEmail((String)item[52]);
            supplier.setRatingLetterContactFirstName((String)item[53]);
            supplier.setRatingLetterContactLastName((String)item[54]);
            supplier.setPrintGroup((String)item[55]);
            supplier.setDateLastSurveyed((Date)item[57]);
            supplier.setDateSurveyDue((Date)item[58]);
            supplier.setSurveyApprovedClass((String)item[60]);
            supplier.setSurveyRequired((String)item[61]);
            supplier.setSurveyType((String)item[62]);
            supplier.setSurveyBy((String)item[63]);
            Date date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[64]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[64],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            //Date date = format.parse(item[63], DateTimeFormatter.ISO_LOCAL_DATE_TIME);
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateFollowupDue(date); // from item[64]
            supplier.setSiteCode((String)item[65]);
            
           response.add(supplier);
        }
        
        return response;
    }
    
    public SiteDetailsResultDTO getSiteDetails(String businessUnit,String VNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                "SELECT G_VENDOR_SITES.* \n" +
                    "FROM G_VENDOR \n" +
                    "Left JOIN G_VENDOR_SITES ON \n" +
                    "    (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n" +
                    "    AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n" +
                    "LEFT JOIN G_VENDOR_REPORT_SETUP ON \n" +
                    "    (G_VENDOR.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT) \n" +
                    "    AND (G_VENDOR.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER) \n" +
                    "LEFT JOIN SR_STAT_CHANGE ON \n" +
                    "     (G_VENDOR.V_NUMBER = SR_STAT_CHANGE.V_NUMBER) \n"+
                    "     AND G_VENDOR.BUSINESS_UNIT = SR_STAT_CHANGE.SUPPLIER_STATUS \n" +
                    "LEFT JOIN G_VENDOR_SURVEY ON \n" +
                    "   (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n" +
                    "   AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n" +
                    "WHERE G_VENDOR_SITES.USE_FOR_REPORTS = 'T' \n" +
                        "AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n" +
                        "AND G_VENDOR.V_NUMBER = :VNumber \n" +
                        "AND G_VENDOR_SITES.SITE_CODE = :siteCode \n" +
                        "AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE) \n" + 
                        " AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE)");       
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("VNumber", VNumber);
        query.setParameter("siteCode", siteCode);
        
        Object[]  item = (Object[]) query.uniqueResult();
        
        SiteDetailsResultDTO siteDetails = new SiteDetailsResultDTO();
         
            siteDetails.setVNumber((String)item[0]);
            siteDetails.setSiteCode((String)item[1]);
            siteDetails.setBusinessUnit((String)item[2]);
            siteDetails.setAdd1((String)item[3]);
            siteDetails.setAdd2((String)item[4]);
            siteDetails.setAdd3((String)item[5]);
            siteDetails.setCity((String)item[6]);
            siteDetails.setState((String)item[7]);
            siteDetails.setZip((String)item[8]);
            siteDetails.setProvince((String)item[9]);
            siteDetails.setCounty((String)item[10]);
            siteDetails.setPhone((String)item[12]);
            siteDetails.setFax((String)item[13]);
            siteDetails.setWww((String)item[14]);
            siteDetails.setContact1((String)item[15]);
            siteDetails.setContact1Phone((String)item[16]);
            siteDetails.setContact1Email((String)item[17]);
            siteDetails.setContact2((String)item[18]);
            siteDetails.setContact2Phone((String)item[19]);
            siteDetails.setContact2Email((String)item[20]);
            siteDetails.setRStatus((String)item[22]);
            siteDetails.setAdd4((String)item[23]);
            siteDetails.setAdd5((String)item[24]);
            siteDetails.setAdd6((String)item[25]);
            siteDetails.setHostSiteId((String)item[27]);
            siteDetails.setIacDCageCode((String)item[28]);
            siteDetails.setIacLdDoDaac((String)item[30]);
            siteDetails.setIacUnDuns((String)item[32]);
            
            siteDetails.setGVendorSitesPk(((BigDecimal)item[59]).longValueExact());
            siteDetails.setDfltIntQualContactApprvlGroup((String)item[60]);
            siteDetails.setDfltIntQualContactLoginId((String)item[61]);
        
        return siteDetails;
    }
    
    public List<PartStatusResponseDTO> getPartStatusList(String businessUnit, String supplierNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "SELECT SR_PART_NUMBER_STATUS.*, \n" +
                "G_ITEM_MASTER.PART_DESC, \n" +
                "G_ITEM_MASTER.COMM_REF_NUM \n" +
                "FROM \n" +
                "G_ITEM_MASTER, \n" +
                "SR_PART_NUMBER_STATUS \n" +
                "WHERE \n" +
                    "SR_PART_NUMBER_STATUS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND \n" +
                    "SR_PART_NUMBER_STATUS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT AND \n" +
                    "SR_PART_NUMBER_STATUS.BUSINESS_UNIT = :businessUnit AND \n" +
                    "SR_PART_NUMBER_STATUS.SUPPLIER_NUMBER = :supplierNumber AND \n" +
                    "SR_PART_NUMBER_STATUS.SITE_CODE = :siteCode \n");
                                        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("siteCode", siteCode);
        List<Object[]> queryResponse = query.list();
        List<PartStatusResponseDTO> response = new ArrayList();
        for(Object item[] : queryResponse){
            PartStatusResponseDTO partStatus = new PartStatusResponseDTO();
            
            partStatus.setSupplierNumber((String)item[0]);
            partStatus.setSiteCode((String)item[3]);
            partStatus.setPartNumber((String)item[1]);
            partStatus.setPartDesc((String)item[13]);
            partStatus.setCommRefNum((String)item[14]);
            partStatus.setSupplierStatus((String)item[2]);
            partStatus.setEffectiveFrom((Date)item[10]);
            partStatus.setEffectiveTo((Date)item[11]);
            partStatus.setWhoModified((String)item[4]);
            partStatus.setDateModified((Date)item[5]);
            partStatus.setHostOrganization((String)item[7]);
            partStatus.setBusinessUnit((String)item[9]);
            partStatus.setSrPartNumberStatusPk(((BigDecimal)item[12]).longValueExact());
           response.add(partStatus);
        }
        
        return response;
    }
    
        public GBusinessUnitResponseDTO getHostOrganization(String businessUnit){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                     "SELECT BUSINESS_UNIT, HOST_ORGANIZATION_ASL_DEFAULT, \n" +
                        " HOST_ORGANIZATION_ASL_ENABLED, HOST_ORGANIZATION_ASL_LIST \n" +
                        " FROM G_BUSINESS_UNIT \n" +
                        " WHERE R_STATUS = 'A' AND \n" +
                        " BUSINESS_UNIT = :businessUnit " );
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        Object[]  item = (Object[]) query.uniqueResult();
        
        GBusinessUnitResponseDTO gbuResponse = new GBusinessUnitResponseDTO();
         
        GBusinessUnit gbu = new GBusinessUnit();
        gbu.setBusinessUnit((String)item[0]);
        gbu.setHostOrganizationAslDefault((String)item[1]);
        gbu.setHostOrganizationAslEnabled((String)item[2]);
        gbu.setHostOrganizationAslList((String)item[3]);
  
        gbuResponse.setBuRecord(gbu);
        return gbuResponse;    
    }
        
    public EffectiveDateFlagsResponseDTO getEffectiveDateFlags(String businessUnit, String supplierNumber){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "select sr_setup.part_status_effective_from, sr_setup.part_status_effective_to \n" +
            " from g_vendor, sr_setup \n" + 
            " where sr_setup.business_unit = g_vendor.business_unit and \n" + 
            " sr_setup.sr_category = g_vendor.sr_category and \n" +
            " g_vendor.v_number = :supplierNumber and \n" + 
            " g_vendor.business_unit = :businessUnit and \n " + 
            " sr_setup.r_status = 'A' \n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        Object[]  item = (Object[]) query.uniqueResult();
        
        EffectiveDateFlagsResponseDTO response = new EffectiveDateFlagsResponseDTO();
         
        response.setEffectiveFromFlag((String)item[0]);
        response.setEffectiveToFlag((String)item[1]);
        
        return response;    
    }
    
        public Boolean deletePartStatus(Long srPartNumberStatusPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM SR_PART_NUMBER_STATUS \n" +
                    "WHERE SR_PART_NUMBER_STATUS_PK= :SR_PART_NUMBER_STATUS_PK");     
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SR_PART_NUMBER_STATUS_PK", srPartNumberStatusPk);
        query.executeUpdate();
        return true;
    }
    
    public Boolean deleteCommodityStatus(Long srCommodityStatusPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM SR_COMMODITY_STATUS \n" +
                    "WHERE SR_COMMODITY_STATUS_PK= :SR_COMMODITY_STATUS_PK");     
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SR_COMMODITY_STATUS_PK", srCommodityStatusPk);
        query.executeUpdate();
        return true;
    }
}