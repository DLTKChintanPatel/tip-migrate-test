/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import java.util.ArrayList;
import java.util.List;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "BusinessUnitService")
@Scope("singleton")
public class BusinessUnitService {
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
     /* If current BU is MBU then return MBU. If current BU is CBU then return CBU and its MBU*/
    public List<String> getBusinessUnitList(String childBusinessUnit){
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit);
        String parentBusinessUnit = gBusinessUnit.getParentBu();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(childBusinessUnit);
        businessUnitList.add(parentBusinessUnit);
        return businessUnitList;
    }
    
    public List<GBusinessUnit> getBusinessUnitFullList(String childBusinessUnit) {
        List<GBusinessUnit> buList;
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(childBusinessUnit);
        String parentBusinessUnit = gBusinessUnit.getParentBu();
        if ( StringUtils.isEmpty(parentBusinessUnit) ) {
            buList = new ArrayList<>();
        } else {
            buList = getBusinessUnitFullList(parentBusinessUnit);
        }
        buList.add(gBusinessUnit);
        return buList;
    }
    
    public List<String> getBusinessUnitStringList(List<GBusinessUnit> buList) {
        List<String> stringList = new ArrayList();
        for ( GBusinessUnit current : buList ) {
            stringList.add(current.getBusinessUnit());
        }
        return stringList;
    }

}
