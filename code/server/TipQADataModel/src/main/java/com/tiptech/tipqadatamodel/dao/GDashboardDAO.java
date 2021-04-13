// LINT_TAG 356A0E15D3A499A8CAAEF6CA6EDFC641E1E9496A341F0B54FE4ABC95897448FA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
@Repository(value = "GDashboardDAO")
public class GDashboardDAO {
    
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
