//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SnRefDesignatorDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class TestInspectDAO {

    @Autowired
    private SessionFactory sessionFactory;
    
    public String getWOPartRev(String serialnum, String partNumber, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("SELECT G_WORK_ORDERS.PART_REVISION ");
        sql.append("FROM G_SERIAL_ASSIGN, G_WORK_ORDERS ");
        sql.append("WHERE (G_SERIAL_ASSIGN.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT) ");
        sql.append("AND (G_SERIAL_ASSIGN.SERIALNUM = :serialnum) ");
        sql.append("AND (G_SERIAL_ASSIGN.PART_NUMBER = :partNumber) ");
        sql.append("AND (G_SERIAL_ASSIGN.BUSINESS_UNIT = :businessUnit) ");
        
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        
        String response = (String) query.uniqueResult();
        if (isNull(response)){
            response = "";
        }
        return response;
    }
    
    public List<SnRefDesignatorDTO> getRefDesignatorList(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(256);
        sql.append("select distinct LL_PART_NUMBER ");
        sql.append(", LL_REF_DESIGNATOR FROM SN_BOM_UPPER SBU, SN_BOM_LOWER SBL WHERE (SBU.UL_PART_NUMBER = :partNumber ");
        sql.append(") ");
        sql.append("and(SBU.BUSINESS_UNIT = :businessUnit ");
        sql.append(") ");
        sql.append("and(SBU.R_STATUS = 'A') ");
        sql.append("and(SBL.LL_ULSN = SBU.ULSN) ");
        sql.append("and(SBL.BUSINESS_UNIT = SBU.BUSINESS_UNIT)");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> queryResponse = query.list();
        List<SnRefDesignatorDTO> response = new ArrayList<>();
        for (Object[] record : queryResponse) {
            SnRefDesignatorDTO dto = new SnRefDesignatorDTO();
            dto.setLlPartNumber((String) record[0]);
            dto.setLlRefDesignator((String) record[1]);
            response.add(dto);
        }
        return response;
    }
}
