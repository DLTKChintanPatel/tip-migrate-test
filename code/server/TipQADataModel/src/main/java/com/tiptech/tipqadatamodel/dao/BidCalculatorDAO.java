// LINT_TAG 2422F3988095689F8636306CECF215FD54B3C41147E0C8F126A519529E14C6C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.BidCalculatorRatingFactors;
import com.tiptech.tipqadatamodel.dto.BidCalculatorRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "BidCalculatorDAO")
@Transactional
public class BidCalculatorDAO extends BaseDAO{
    
    public List<BidCalculatorRatingFactors> getSupplierRatingFactors(BidCalculatorRequestDTO request){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("select VR.SITE_CODE, VR.O_3_MONTH, VR.O_6_MONTH, VR.O_12_MONTH, ");
        sql.append("VR.Q_3_MONTH, VR.Q_6_MONTH, VR.Q_12_MONTH, VRQ.DELIVERY_3_MONTH, ");
        sql.append("VRQ.DELIVERY_6_MONTH, VRQ.DELIVERY_12_MONTH, VR.R_YR, VR.R_MNT ");
        sql.append("from SR_VENDOR_RATE VR ");
        sql.append("left join SR_VENDOR_RATE_QM VRQ on VR.V_NUMBER = VRQ.V_NUMBER ");
        if(request.getIsActivateSupplierBySiteCode()) {
            sql.append("and VR.SITE_CODE = VRQ.SITE_CODE ");
        }
        sql.append("and VR.R_YR = VRQ.R_YR and VR.R_MNT = VRQ.R_MNT and VR.BUSINESS_UNIT = VRQ.BUSINESS_UNIT ");
        sql.append("where VR.V_NUMBER = :vNumber ");
        sql.append("and VR.BUSINESS_UNIT = :businessUnit ");
        sql.append("and VR.R_YR in (select max(R_YR) from SR_VENDOR_RATE ");
        sql.append("where V_NUMBER = :vNumber and BUSINESS_UNIT = :businessUnit) ");
        sql.append("order by VR.R_MNT DESC");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("vNumber", request.getSupplierId());
        query.setParameter("businessUnit", request.getBusinessUnit());
        
        List<Object[]> qryResponse = query.list();
        
        List<BidCalculatorRatingFactors> resultList = new ArrayList<>();
        
        for(Object[] item: qryResponse){
            BidCalculatorRatingFactors dto = new BidCalculatorRatingFactors(item);
            resultList.add(dto);
        }
        
        return resultList;
    }
    
    public boolean getSupplierCertification(BidCalculatorRequestDTO request, String srCertFrom, String siteCode){
        boolean response = false;
        StringBuilder sql = new StringBuilder(2048);
        Session session = sessionFactory.getCurrentSession();
        
        
        if ("S".equals(srCertFrom) || "B".equals(srCertFrom)){
            sql.append("select VS.CERTIFICATION_FLAG ");
            sql.append("from G_VENDOR V, G_VENDOR_SURVEY VS ");
            sql.append("where V.V_NUMBER = VS.SUPPLIER ");
            sql.append("and V.BUSINESS_UNIT = VS.BUSINESS_UNIT ");
            if(!isNullorEmpty(siteCode)){
                sql.append("and VS.SITE_CODE = :siteCode ");
            }
            sql.append("and V.V_NUMBER = :supplier ");
            sql.append("and V.BUSINESS_UNIT in (:businessUnit, :mbu)");

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("supplier", request.getSupplierId());
            query.setParameter("businessUnit", request.getBusinessUnit());
            query.setParameter("mbu", isNullorEmpty(request.getMasterBusinessUnit())? "" : request.getMasterBusinessUnit());
            if(!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            response = "T".equals((String)query.uniqueResult());
        }
        
        if (("P".equals(srCertFrom) || "B".equals(srCertFrom)) && !response ){
            sql.setLength(0);
            sql.append("select CERTIFICATION_FLAG ");
            sql.append("from SR_PN_CERT ");
            sql.append("where SUPPLIER_NUMBER = :supplier ");
            sql.append("and PART_NUMBER = :partNumber ");
            sql.append("and BUSINESS_UNIT = :businessUnit ");
            if(!isNullorEmpty(siteCode)) {
                sql.append("and SITE_CODE = :siteCode");
            }

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("supplier", request.getSupplierId());
            query.setParameter("partNumber", request.getPartNumber());
            query.setParameter("businessUnit", request.getBusinessUnit());
            if(!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            response = "T".equals((String)query.uniqueResult());
        }
        
        return response;
    }
}
