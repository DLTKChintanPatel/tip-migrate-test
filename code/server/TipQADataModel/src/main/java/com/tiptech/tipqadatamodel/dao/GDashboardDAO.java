// LINT_TAG 5CE282C14C5DC02F90E6C534519EDA1413256DBC3237B84C9BD15F582692CDD5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
@Repository(value = "GDashboardDAO")
public class GDashboardDAO extends BaseDAO {

    final static Logger LOGGER = LogManager.getLogger(GDashboardDAO.class);
    
    protected Map<String,Map<String,Integer>> objListToMap(List<Object[]> olist) {
        Map<String,Map<String,Integer>> result = new HashMap<>();
        if(olist != null && !olist.isEmpty()) {
            for(Object[] item : olist) {
                String bu = (String)item[0];
                String log = (String)item[1];
                Integer val = ((Number)item[2]).intValue();
                Map<String,Integer> buMap = result.get(bu);
                if(buMap == null) {
                    buMap = new HashMap<>();
                    result.put(bu, buMap);
                }
                buMap.put(log, val);
            }
        }
        return result;
    }


    }
