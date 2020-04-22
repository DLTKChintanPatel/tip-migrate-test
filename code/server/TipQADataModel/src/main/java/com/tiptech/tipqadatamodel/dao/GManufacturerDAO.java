// LINT_TAG 69F49DC7FE98F5208DD822584B1DBCD9ACD64EAC35AB613EAE8EE273C2774E1F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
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
@Repository(value = "GManufacturerDAO")

public class GManufacturerDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GManufacturer> getManufacturerList(List<String> businessUnits, FindFormManufacturerRequestDTO request){
        Session session = sessionFactory.getCurrentSession(); 
        Criteria cr = session.createCriteria(GManufacturer.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            cr.add(Restrictions.in("RStatus", request.getrStatus()));
        }
        else {
            cr.add(Restrictions.in("RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(request.getManufacturer())){
            if(request.getManufacturer().contains("%") || request.getManufacturer().contains("_")){
                cr.add(Restrictions.like("manufacturer", request.getManufacturer()));
            }else{
                cr.add(Restrictions.eq("manufacturer", request.getManufacturer()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturerDesc())){
            if(request.getManufacturerDesc().contains("%") || request.getManufacturerDesc().contains("_")){
                cr.add(Restrictions.like("manufacturerDesc", request.getManufacturerDesc()));
            }else{
                cr.add(Restrictions.eq("manufacturerDesc", request.getManufacturerDesc()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCity())){
            if(request.getCity().contains("%") || request.getCity().contains("_")){
                cr.add(Restrictions.like("city", request.getCity()));
            }else{
                cr.add(Restrictions.eq("city", request.getCity()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCountry())){
            if(request.getCountry().contains("%") || request.getCountry().contains("_")){
                cr.add(Restrictions.like("country", request.getCountry()));
            }else{
                cr.add(Restrictions.eq("country", request.getCountry()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getState())){
            if(request.getState().contains("%") || request.getState().contains("_")){
                cr.add(Restrictions.like("state", request.getState()));
            }else{
                cr.add(Restrictions.eq("state", request.getState()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getDoDaac())){
            if(request.getDoDaac().contains("%") || request.getDoDaac().contains("_")){
                cr.add(Restrictions.like("doDaac", request.getDoDaac()));
            }else{
                cr.add(Restrictions.eq("doDaac", request.getDoDaac()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCageCode())){
            if(request.getCageCode().contains("%") || request.getCageCode().contains("_")){
                cr.add(Restrictions.like("cageCode", request.getCageCode()));
            }else{
                cr.add(Restrictions.eq("cageCode", request.getCageCode()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getDuns())){
            if(request.getDuns().contains("%") || request.getDuns().contains("_")){
                cr.add(Restrictions.like("duns", request.getDuns()));
            }else{
                cr.add(Restrictions.eq("duns", request.getDuns()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCaoAdp())){
            if(request.getCaoAdp().contains("%") || request.getCaoAdp().contains("_")){
                cr.add(Restrictions.like("caoAdp", request.getCaoAdp()));
            }else{
                cr.add(Restrictions.eq("caoAdp", request.getCaoAdp()));
            }
        }
        if(!StringHelper.isNullorEmpty(request.getZip())){
            if(request.getZip().contains("%") || request.getZip().contains("_")){
                cr.add(Restrictions.like("zip", request.getZip()));
            }else{
                cr.add(Restrictions.eq("zip", request.getZip()));
            }
        }
        cr.addOrder(Order.asc("manufacturer"));
        List<GManufacturer> manufacturerRecord = cr.list();
        return manufacturerRecord;
    }
    
    @Transactional
    public List<GManufacturer> getManufacturerListWeb(List<String> businessUnits, FindFormManufacturerRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();
        sb.append("SELECT G_MANUFACTURER.* , \n");
//        sb.append(" SELECT G_MANUFACTURER.MANUFACTURER, \n");
//        sb.append(" G_MANUFACTURER.MANUFACTURER_DESC , \n");
//        sb.append(" G_MANUFACTURER.ADD1 , \n");
//        sb.append(" G_MANUFACTURER.ADD2 , \n");
//        sb.append(" G_MANUFACTURER.ADD3 , \n");
//        sb.append(" G_MANUFACTURER.ADD4 , \n");
//        sb.append(" G_MANUFACTURER.ADD5 , \n");
//        sb.append(" G_MANUFACTURER.ADD6 , \n");
//        sb.append(" G_MANUFACTURER.CITY , \n");
//        sb.append(" G_MANUFACTURER.PROVINCE , \n");
//        sb.append(" G_MANUFACTURER.COUNTRY , \n");
//        sb.append(" G_MANUFACTURER.STATE , \n");
//        sb.append(" G_MANUFACTURER.ZIP , \n");
//        sb.append(" G_MANUFACTURER.COUNTRY , \n");
//        sb.append(" G_MANUFACTURER.BUSINESS_UNIT , \n");
//        sb.append(" G_MANUFACTURER.PHONE , \n");
//        sb.append(" G_MANUFACTURER.FAX , \n");
        sb.append(" G_MANUFACTURER_EXT.ISSUING_AGENCY_CODE , \n");
        sb.append(" G_MANUFACTURER_EXT.ENTERPRISE_IDENTIFIER  \n");
        sb.append(" FROM G_MANUFACTURER \n");
        sb.append(" LEFT JOIN G_MANUFACTURER_EXT \n");
        sb.append(" ON G_MANUFACTURER.G_MANUFACTURER_PK = G_MANUFACTURER_EXT.G_MANUFACTURER_PK \n");
        sb.append(" AND G_MANUFACTURER.BUSINESS_UNIT = G_MANUFACTURER_EXT.BUSINESS_UNIT \n");
        sb.append(" WHERE G_MANUFACTURER.BUSINESS_UNIT IN (:businessUnits) \n");
        
        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            sb.append("AND G_MANUFACTURER.R_STATUS = :rStatus \n");
        }else{
            sb.append("AND G_MANUFACTURER.R_STATUS = 'A' \n");
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturer())){
            if(request.getManufacturer().contains("%") || request.getManufacturer().contains("_")){
                sb.append("AND G_MANUFACTURER.MANUFACTURER LIKE :manufacturer \n");
            }else{
                sb.append("AND G_MANUFACTURER.MANUFACTURER = :manufacturer \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturerDesc())){
            if(request.getManufacturerDesc().contains("%") || request.getManufacturerDesc().contains("_")){
                sb.append("AND G_MANUFACTURER.MANUFACTURER_DESC LIKE :manufacturerDesc \n");
            }else{
                sb.append("AND G_MANUFACTURER.MANUFACTURER_DESC = :manufacturerDesc \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCity())){
            if(request.getCity().contains("%") || request.getCity().contains("_")){
                sb.append("AND G_MANUFACTURER.CITY LIKE :city \n");
            }else{
                sb.append("AND G_MANUFACTURER.CITY = :city \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getState())){
            if(request.getState().contains("%") || request.getState().contains("_")){
                sb.append("AND G_MANUFACTURER.STATE LIKE :state \n");
            }else{
                sb.append("AND G_MANUFACTURER.STATE = :state \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getZip())){
            if(request.getZip().contains("%") || request.getZip().contains("_")){
                sb.append("AND G_MANUFACTURER.ZIP LIKE :zip \n");
            }else{
                sb.append("AND G_MANUFACTURER.ZIP = :zip \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getCountry())){
            if(request.getCountry().contains("%") || request.getCountry().contains("_")){
                sb.append("AND G_MANUFACTURER.COUNTRY LIKE :country \n");
            }else{
                sb.append("AND G_MANUFACTURER.COUNTRY = :country \n");
            }
        }
        if(!StringHelper.isNullorEmpty(request.getIssuingAgencyCode())){
            sb.append("AND G_MANUFACTURER_EXT.ISSUING_AGENCY_CODE = :issuingAgencyCode \n");
        }
        if(!StringHelper.isNullorEmpty(request.getEnterpriseIdentifier())){
            if(request.getEnterpriseIdentifier().contains("%") || request.getEnterpriseIdentifier().contains("_")){
                sb.append("AND G_MANUFACTURER_EXT.ENTERPRISE_IDENTIFIER LIKE :enterpriseIdentifier \n");
            }else{
                sb.append("AND G_MANUFACTURER_EXT.ENTERPRISE_IDENTIFIER = :enterpriseIdentifier \n");
            }
        }

        NativeQuery query = session.createSQLQuery(sb.toString());
        query.setParameterList("businessUnits", businessUnits);
        
        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            query.setParameter("rStatus", request.getrStatus());
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturer())){
            query.setParameter("manufacturer", request.getManufacturer());
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturerDesc())){
            query.setParameter("manufacturerDesc", request.getManufacturerDesc());
        }
        if(!StringHelper.isNullorEmpty(request.getCity())){
            query.setParameter("city", request.getCity());
        }
        if(!StringHelper.isNullorEmpty(request.getCountry())){
            query.setParameter("country", request.getCountry());
        }
        if(!StringHelper.isNullorEmpty(request.getState())){
            query.setParameter("state", request.getState());
        }
        if(!StringHelper.isNullorEmpty(request.getZip())){
            query.setParameter("zip", request.getZip());
        }
        if(!StringHelper.isNullorEmpty(request.getCountry())){
            query.setParameter("country", request.getCountry());
        }
        if(!StringHelper.isNullorEmpty(request.getIssuingAgencyCode())){
            query.setParameter("issuingAgencyCode", request.getIssuingAgencyCode());
        }
        if(!StringHelper.isNullorEmpty(request.getEnterpriseIdentifier())){
            query.setParameter("enterpriseIdentifier", request.getEnterpriseIdentifier());
        }
  

        List<GManufacturer> response = new ArrayList<>();
        List<Object[]> qlist = query.list();
        for ( Object item[] : qlist ){
            GManufacturer code = new GManufacturer();
            code.setManufacturer((String) item[0] );
            code.setManufacturerDesc((String) item[1] );
            code.setBusinessUnit((String) item[2] );
            code.setAdd1((String) item[3] );
            code.setAdd2((String) item[4] );
            code.setAdd3((String) item[5] );
            code.setAdd4((String) item[6] );
            code.setAdd5((String) item[7] );
            code.setAdd6((String) item[8] );
            code.setCity((String) item[9] );
            code.setState((String) item[10] );
            code.setZip((String) item[11] );
            code.setProvince((String) item[12] );
            code.setCounty((String) item[13] );
            code.setCountry((String) item[14] );
            code.setPhone((String) item[15] );
            code.setFax((String) item[16] );
            code.setWww((String) item[17] );
            code.setDoDaac((String) item[18] );
            code.setCageCode((String) item[19] );
            code.setDuns((String) item[20] );
            code.setCaoAdp((String) item[21] );
            code.setRStatus((String) item[22] );
            code.setGManufacturerPk(item[23] != null ? ((BigDecimal) item[23]).longValue() : null);
            code.setIssuingAgencyCode((String) item[24] );
            code.setEnterpriseIdentifier((String) item[25] );
            response.add(code);
        }
        return response;
    }

    @Transactional
    public GManufacturer getManufacturer(String manufacturer, List<String> businessUnits){
       Session session = sessionFactory.getCurrentSession();
       return getManufacturer(session, manufacturer, businessUnits);
    }
    
    public GManufacturer getManufacturer(Session session, String manufacturer, List<String> businessUnits){
       Criteria cr = session.createCriteria(GManufacturer.class);
       cr.add(Restrictions.eq("manufacturer", manufacturer));
       cr.add(Restrictions.in("businessUnit", businessUnits));
       
       GManufacturer gManufacturer = (GManufacturer) cr.uniqueResult();
       
       return gManufacturer;
    }
    
    @Transactional
    public GManufacturer getManufacturerExt(long GManufacturerPk, String businessUnit){
       Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GManufacturer.class);
       cr.add(Restrictions.eq("GManufacturerPk", GManufacturerPk));
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       
       GManufacturer gManufacturer = (GManufacturer) cr.uniqueResult();
       
       return gManufacturer;
    }
    
}
