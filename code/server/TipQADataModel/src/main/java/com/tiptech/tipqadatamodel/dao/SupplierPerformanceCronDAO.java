/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierPerformanceRequestDTO;
import java.io.BufferedReader;
import java.io.IOException;
import java.lang.annotation.Native;
import java.sql.Clob;
import java.sql.SQLException;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceCronDAO")
@Transactional
public class SupplierPerformanceCronDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceCronDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public String getSuppliersRatingConfig(SupplierPerformanceRequestDTO request) throws IOException, SQLException {
        StringBuilder sql = new StringBuilder(2048);

        sql.append("select AGENT_OPTIONS ");
        sql.append("from G_AGENT_STATUS_V ");
        sql.append("where (BUSINESS_UNIT = :BUSINESS_UNIT) ");
        sql.append("  and (AGENT_TYPE = :AGENT_TYPE) ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("AGENT_TYPE", request.getAgentType());

        Clob queryResult = (Clob)query.uniqueResult();
        
        String ratingConfig = "";
        if (!isNull(queryResult)) {
            StringBuilder sb = new StringBuilder();
            try (BufferedReader br = new BufferedReader(queryResult.getCharacterStream())) {
                String line;
                while (null != (line = br.readLine())) {
                    sb.append(line);
                }
            }
            ratingConfig = sb.toString();
        }

        logger.debug("ratingConfig = " + ratingConfig);
        return ratingConfig;
    }

}
