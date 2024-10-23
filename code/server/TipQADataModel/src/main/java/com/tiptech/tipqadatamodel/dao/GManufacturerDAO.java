// LINT_TAG 1BBAACCD8A77FC713087BD28EA105A5157136C77B1B3E12F23F3659EE2080AFD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.domain.GManufacturerExt;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "GManufacturerDAO")
@Transactional
public class GManufacturerDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public List<GManufacturer> getManufacturerList(List<String> businessUnits, FindFormManufacturerRequestDTO request){
        Session session = sessionFactory.getCurrentSession(); 
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        if(!StringHelper.isNullorEmpty(request.getrStatus())){
            conditions.add(new QueryCondition(ConditionType.IN, "RStatus", request.getrStatus()));
        }
        else {
            conditions.add(new QueryCondition(ConditionType.IN, "RStatus", "A"));
        }
        
        if(!StringHelper.isNullorEmpty(request.getManufacturer())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "manufacturer", request.getManufacturer()));
        }
        if(!StringHelper.isNullorEmpty(request.getManufacturerDesc())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "manufacturerDesc", request.getManufacturerDesc()));
        }
        if(!StringHelper.isNullorEmpty(request.getCity())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "city", request.getCity()));
        }
        if(!StringHelper.isNullorEmpty(request.getCountry())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "country", request.getCountry()));
        }
        if(!StringHelper.isNullorEmpty(request.getState())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "state", request.getState()));
        }
        if(!StringHelper.isNullorEmpty(request.getDoDaac())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "doDaac", request.getDoDaac()));
        }
        if(!StringHelper.isNullorEmpty(request.getCageCode())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "cageCode", request.getCageCode()));
        }
        if(!StringHelper.isNullorEmpty(request.getDuns())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "duns", request.getDuns()));
        }
        if(!StringHelper.isNullorEmpty(request.getCaoAdp())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "caoAdp", request.getCaoAdp()));
        }
        if(!StringHelper.isNullorEmpty(request.getZip())){
            conditions.add(new QueryCondition(ConditionType.ILIKE, "zip", request.getZip()));
        }
        List<OrderCondition> orders = new ArrayList<>();
		orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "manufacturer"));
        List<GManufacturer> manufacturerRecord = queryList(GManufacturer.class, conditions, orders, session);
        return manufacturerRecord;
    }
    
    @Transactional
    public List<GManufacturer> getManufacturerListWeb(List<String> businessUnits, FindFormManufacturerRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        Session session = sessionFactory.getCurrentSession();
//        sb.append("SELECT G_MANUFACTURER.* , \n");
        sb.append(" SELECT G_MANUFACTURER.MANUFACTURER, \n");
        sb.append(" G_MANUFACTURER.MANUFACTURER_DESC , \n");
        sb.append(" G_MANUFACTURER.BUSINESS_UNIT , \n");
        sb.append(" G_MANUFACTURER.ADD1 , \n");
        sb.append(" G_MANUFACTURER.ADD2 , \n");
        sb.append(" G_MANUFACTURER.ADD3 , \n");
        sb.append(" G_MANUFACTURER.ADD4 , \n");
        sb.append(" G_MANUFACTURER.ADD5 , \n");
        sb.append(" G_MANUFACTURER.ADD6 , \n");
        sb.append(" G_MANUFACTURER.CITY , \n");
        sb.append(" G_MANUFACTURER.STATE , \n");
        sb.append(" G_MANUFACTURER.ZIP , \n");
        sb.append(" G_MANUFACTURER.PROVINCE , \n");
        sb.append(" G_MANUFACTURER.COUNTY , \n");
        sb.append(" G_MANUFACTURER.COUNTRY , \n");
        sb.append(" G_MANUFACTURER.PHONE , \n");
        sb.append(" G_MANUFACTURER.FAX , \n");
        sb.append(" G_MANUFACTURER.WWW , \n");
        sb.append(" G_MANUFACTURER.DO_DAAC , \n");
        sb.append(" G_MANUFACTURER.CAGE_CODE , \n");
        sb.append(" G_MANUFACTURER.DUNS , \n");
        sb.append(" G_MANUFACTURER.CAO_ADP , \n");
        sb.append(" G_MANUFACTURER.R_STATUS , \n");
        sb.append(" G_MANUFACTURER.G_MANUFACTURER_PK , \n");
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

        NativeQuery query = session.createNativeQuery(sb.toString());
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
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", manufacturer));
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
       
       GManufacturer gManufacturer = querySingle(session, GManufacturer.class, conditions);
       
       return gManufacturer;
    }

    public List<GManufacturer> getGManufacturerList(List<String> manufacturerList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "manufacturer", manufacturerList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GManufacturer.class, conditions);
    }

    public List<GManufacturerExt> getGManufacturerExtList(List<Long> pkList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "GManufacturerPk", pkList, "gManufacturerExtId"));
        return queryList(GManufacturerExt.class, conditions, session);
    }
}
