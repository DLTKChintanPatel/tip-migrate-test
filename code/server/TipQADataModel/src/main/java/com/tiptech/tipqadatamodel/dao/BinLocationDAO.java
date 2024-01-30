// LINT_TAG 3114B547D088F531AA86C00BCDEE219A86427CFDB4FC051CE425CD4FC8D2CA03
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.BinLocationDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "BinLocationDAO")
@Transactional
public class BinLocationDAO {
    
    final static Logger logger = LogManager.getLogger(BinLocationDAO.class);
    
    @Autowired
    SessionFactory sessionFactory;
    
    public List<BinLocationDTO> getBinLocations(String binLocCode, String binLocDesc, List<String> buList) throws Exception {
        List<BinLocationDTO> result = new ArrayList<>();
        
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT BIN_LOCATION_CODE, BIN_LOCATION_CODE_DESC \n");
        sql.append("FROM G_BIN_LOCATION_CODES \n");
        sql.append("WHERE R_STATUS = 'A' \n");
        sql.append(" AND BUSINESS_UNIT IN ( :buList ) \n");
        if ( StringUtils.isNotEmpty(binLocCode)) {
            sql.append(" AND BIN_LOCATION_CODE LIKE :binCode \n");
        }
        if ( StringUtils.isNotEmpty(binLocDesc)) {
            sql.append(" AND BIN_LOCATION_CODE_DESC LIKE :binDesc \n");
        }
        sql.append(" ORDER BY BIN_LOCATION_CODE ASC \n");
        
        logger.debug(sql.toString());
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("buList", buList); 
        if ( StringUtils.isNotEmpty(binLocCode)) {
            query.setParameter("binCode", binLocCode);
        }
        if ( StringUtils.isNotEmpty(binLocDesc)) {
            query.setParameter("binDesc", binLocDesc);
        }
        List<Object[]> qres = query.list();
        for ( Object[] temp : qres ) {
            BinLocationDTO dto = new BinLocationDTO();
            dto.setBinLocationCode((String)temp[0]);
            dto.setBinLocationCodeDesc((String)temp[1]);
            result.add(dto);
        }
        
        return result;
    }
    
}
