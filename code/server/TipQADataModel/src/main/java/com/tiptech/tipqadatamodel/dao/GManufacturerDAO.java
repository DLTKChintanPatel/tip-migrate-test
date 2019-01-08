// LINT_TAG 577C13DDB48536474C13F69506F8AACA1BE1D7D7D2D40882A4ECAFF4427D6327
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.dto.FindFormManufacturerRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
        List<GManufacturer> manufacturerRecord = cr.list();
        return manufacturerRecord;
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
    
}
