package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class SupplierDAO extends BaseDAO {

    public List<SupplierSiteDTO> getSupplierSiteCodes(String supplier, String businessUnit, String masterBusinessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("Select V_NUMBER, SITE_CODE ");
        sql.append("from G_VENDOR_SITES ");
        sql.append("where V_NUMBER = :supplier ");
        sql.append("and BUSINESS_UNIT in (:CBU, :MBU) ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("supplier", supplier);
        query.setParameter("CBU", businessUnit);
        query.setParameter("MBU", ((masterBusinessUnit != null) ? masterBusinessUnit : StringHelper.EMPTY_STRING));

        List<Object[]> queryResponse = query.list();
        List<SupplierSiteDTO> responseList = new ArrayList(queryResponse.size());

        for(Object[] record : queryResponse) {
            if(record != null && record.length == 2){
                SupplierSiteDTO siteDTO = new SupplierSiteDTO();
                siteDTO.setSupplier((String) record[0]);
                siteDTO.setSiteCode((String) record[1]);
                responseList.add(siteDTO);
            }
        }
        return responseList;
    }
    
    public GVendor getSupplier(String supplier, String businessUnit, String masterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();

        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Criteria cr = session.createCriteria(GVendor.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("RStatus", "A"));

        GVendor gVendor = (GVendor) cr.uniqueResult();
        return gVendor;
}


}
