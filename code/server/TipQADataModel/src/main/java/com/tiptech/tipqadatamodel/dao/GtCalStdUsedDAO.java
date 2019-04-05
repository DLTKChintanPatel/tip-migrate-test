/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.StandardToolUsedObj;
import com.tiptech.tipqadatamodel.dto.StandardToolUsedResponseList;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository("GtCalStdUsedDAO")
@Transactional
public class GtCalStdUsedDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtCalStdUsedDAO.class);
    
    public StandardToolUsedResponseList getGtStdToolUsed(String businessUnit, long gtsn){
        StringBuilder sql = new StringBuilder(256);
        sql.append("   SELECT CAL.*,\n" +
                    "         (SELECT MAST.TOOL_NUM_DESC\n" +
                    "            FROM GT_MASTER MAST\n" +
                    "           WHERE     MAST.TOOL_NUM = CAL.TOOL_NUM\n" +
                    "                 AND MAST.BUSINESS_UNIT = CAL.BUSINESS_UNIT)\n" +
                    "             AS TOOL_NUM_DESC\n" +
                    "    FROM GT_CAL_STD_USED CAL\n" +
                    "   WHERE (CAL.GTSN = :gtsn) AND (CAL.BUSINESS_UNIT = :businessUnit)\n" +
                    " ORDER BY CAL.TOOL_NUM");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("gtsn", gtsn);

        StandardToolUsedResponseList response = new StandardToolUsedResponseList();
        List<StandardToolUsedObj> standardToolUsedList = new ArrayList<>();
        List<Object[]> queryResponse = query.list();
        for(Object[] element : queryResponse){
            StandardToolUsedObj record = new StandardToolUsedObj(element);
            standardToolUsedList.add(record);
        }
        response.setStandardToolUsedList(standardToolUsedList);
        return response;
    }
}
