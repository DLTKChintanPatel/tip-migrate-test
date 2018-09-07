package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GContractLocationRel;
import com.tiptech.tipqadatamodel.dto.NcGeneralContractDataDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "NonconformanceGeneralDAO")
@Transactional
public class NonconformanceGeneralDAO {

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private UserDAO userDAO;

    public List<NcGeneralContractDataDTO> getContractList(String contract, List<String> businessUnits) {
        List<NcGeneralContractDataDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" SELECT DISTINCT CONTRACT, BUSINESS_UNIT \n");
        sql.append(" FROM G_CONTRACT \n");
        if (!StringHelper.isNullorEmpty(contract)) {
            sql.append(" WHERE CONTRACT = :contract \n");
        } else {
            sql.append(" WHERE CONTRACT IS NOT NULL  \n");
        }
        sql.append(" AND (BUSINESS_UNIT IN :businessUnit) \n");
        sql.append(" ORDER BY contract \n");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnits);
        if (!StringHelper.isNullorEmpty(contract)) {
            query.setParameter("contract", contract);
        }
        List<Object[]> qlist = query.list();
        for (Object item[] : qlist) {
            NcGeneralContractDataDTO temp = new NcGeneralContractDataDTO();
            temp.setContract((String) item[0]);
            temp.setBusinessUnit((String) item[1]);
            response.add(temp);
        }
        return response;
    }

    public List<GContractLocationRel> getContractLocationData(String contract, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContractLocationRel.class);
        cr.add(Restrictions.in("contract", contract));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("locateCode"));
        List<GContractLocationRel> contractLocationData = cr.list();
        return contractLocationData;
    }
}
