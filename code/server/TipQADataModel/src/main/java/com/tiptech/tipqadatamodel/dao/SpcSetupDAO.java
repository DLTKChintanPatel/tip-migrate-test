// LINT_TAG AD1AA7E66F551CF0AE7CE4F46A94ED8FC54114CE002544A6154F60C19F4D17F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcSetup;
import com.tiptech.tipqadatamodel.domain.SpcWecoSetup;
import com.tiptech.tipqadatamodel.dto.SpcSetupDTO;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */

@Repository(value = "SpcSetupDAO")
@Transactional
public class SpcSetupDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UtilDAO utilDAO;

    public List<SpcSetupDTO> listSpcSetups(List<String> businessUnits, Long spcsetupSn) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSetup> criteria = builder.createQuery(SpcSetup.class);
        Root<SpcSetup> root = criteria.from(SpcSetup.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        if(!isNull(spcsetupSn)) {
            predicates.add(builder.equal(root.get("spcsetupSn"), spcsetupSn));
        }
        criteria.orderBy(builder.desc(root.get("spcsetupSn")));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSetup> spcSetups = session.createQuery(criteria).getResultList();

        builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcWecoSetup> wecoCriteria = builder.createQuery(SpcWecoSetup.class);
        Root<SpcWecoSetup> wecoRoot = wecoCriteria.from(SpcWecoSetup.class);
        predicates = new ArrayList<>(2);
        predicates.add(builder.in(wecoRoot.get("businessUnit")).value(businessUnits));
        if(!isNull(spcsetupSn)) {
            predicates.add(builder.equal(wecoRoot.get("spcsetupSn"), spcsetupSn));
        }
        wecoCriteria.orderBy(builder.desc(wecoRoot.get("spcsetupSn")));

        wecoCriteria.select(wecoRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcWecoSetup> spcWecoSetups = session.createQuery(wecoCriteria).getResultList();

        List<SpcSetupDTO> spcSetupDTOs = prepareSpcSetupDto(spcSetups, spcWecoSetups);
        return spcSetupDTOs;
    }

    public List<SpcSetupDTO> getSpcSetup(List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcSetup> criteria = builder.createQuery(SpcSetup.class);
        Root<SpcSetup> root = criteria.from(SpcSetup.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        criteria.orderBy(builder.desc(root.get("spcsetupSn")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcSetup> spcSetups = session.createQuery(criteria).setMaxResults(1).getResultList();
        
        builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcWecoSetup> wecoCriteria = builder.createQuery(SpcWecoSetup.class);
        Root<SpcWecoSetup> wecoRoot = wecoCriteria.from(SpcWecoSetup.class);
        predicates = new ArrayList<>(2);
        predicates.add(builder.in(wecoRoot.get("businessUnit")).value(businessUnits));
        wecoCriteria.orderBy(builder.desc(wecoRoot.get("spcsetupSn")));
        
        wecoCriteria.select(wecoRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcWecoSetup> spcWecoSetups = session.createQuery(wecoCriteria).setMaxResults(1).getResultList();

        List<SpcSetupDTO> spcSetupDTOs = prepareSpcSetupDto(spcSetups, spcWecoSetups);
        return spcSetupDTOs;
    }
    
    public SpcSetupDTO saveSpcSetup(SpcSetupDTO spcSetupDTO) {
        List<String> businessUnits = new ArrayList<>();
        businessUnits.add(spcSetupDTO.getBusinessUnit());
        List<SpcSetupDTO> spcSetupDTOs = getSpcSetup(businessUnits);
        long spcsetupSn = 1;
        Date revisionDate = utilDAO.getCurrentUTCDate();
        if(!isNull(spcSetupDTOs) && !spcSetupDTOs.isEmpty()) {
            spcsetupSn = spcSetupDTOs.get(0).getSpcsetupSn() + 1;
        }
        Session session = sessionFactory.getCurrentSession();
        SpcSetup spcSetup = new SpcSetup();
        SpcWecoSetup spcWecoSetup = new SpcWecoSetup();
        String[] excluded = { "spcSetupPk", "spcWecoSetupPk", "spcsetupSn", "revisionDate" };
        copyProperties(spcSetupDTO, spcSetup, excluded);
        copyProperties(spcSetupDTO, spcWecoSetup, excluded);
        spcSetup.setSpcsetupSn(spcsetupSn);
        spcSetup.setRevisionDate(revisionDate);
        spcWecoSetup.setSpcsetupSn(spcsetupSn);
        spcWecoSetup.setRevisionDate(revisionDate);
        // Set default values for required WECO fields if they are null
        if (spcWecoSetup.getActivateControlRules() == null) {
            spcWecoSetup.setActivateControlRules("F");
        }
        if (spcWecoSetup.getWeco1OutsideZoneA() == null) {
            spcWecoSetup.setWeco1OutsideZoneA("F");
        }
        if (spcWecoSetup.getWeco2Of3SuccInZoneA() == null) {
            spcWecoSetup.setWeco2Of3SuccInZoneA("F");
        }
        if (spcWecoSetup.getWeco4Of5SuccInZoneB() == null) {
            spcWecoSetup.setWeco4Of5SuccInZoneB("F");
        }
        if (spcWecoSetup.getWeco8SuccInZoneC() == null) {
            spcWecoSetup.setWeco8SuccInZoneC("F");
        }
        if (spcWecoSetup.getWeco9SuccInZoneC() == null) {
            spcWecoSetup.setWeco9SuccInZoneC("F");
        }
        if (spcWecoSetup.getWeco6ConsTrend() == null) {
            spcWecoSetup.setWeco6ConsTrend("F");
        }
        if (spcWecoSetup.getWeco14ConsAlt() == null) {
            spcWecoSetup.setWeco14ConsAlt("F");
        }
        if (spcWecoSetup.getWeco8ConsNotInZoneC() == null) {
            spcWecoSetup.setWeco8ConsNotInZoneC("F");
        }
        if (spcWecoSetup.getWeco15ConsInZoneC() == null) {
            spcWecoSetup.setWeco15ConsInZoneC("F");
        }
        if (spcWecoSetup.getSendRiViolationEmail() == null) {
            spcWecoSetup.setSendRiViolationEmail("F");
        }
        if (spcWecoSetup.getSendIpViolationEmail() == null) {
            spcWecoSetup.setSendIpViolationEmail("F");
        }
        if (spcWecoSetup.getSendShopViolationEmail() == null) {
            spcWecoSetup.setSendShopViolationEmail("F");
        }
        session.save(spcSetup);
        session.save(spcWecoSetup);
        spcSetupDTOs = listSpcSetups(businessUnits, spcsetupSn);
        if(!isNull(spcSetupDTOs) && !spcSetupDTOs.isEmpty()) {
            return spcSetupDTOs.get(0);
        } else {
            return null;
        }
    }

    public List<SpcSetupDTO> getSpcSetupForExport(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<SpcSetup> spcSetups = getLatestSpcSetupList(session, businessUnitList);
        List<SpcWecoSetup> spcWecoSetups = getLatestSpcWecoSetupList(session, businessUnitList);
        List<SpcSetupDTO> spcSetupDTOs = prepareSpcSetupDto(spcSetups, spcWecoSetups);

        return spcSetupDTOs;
    }


    private List<SpcSetupDTO> prepareSpcSetupDto(List<SpcSetup> spcSetups, List<SpcWecoSetup> spcWecoSetups) {
        Map<Long, SpcWecoSetup> spcWecoSetupMap = new HashMap<>();

        if(!isNull(spcWecoSetups)) {
            for(SpcWecoSetup spcWecoSetup : spcWecoSetups) {
                spcWecoSetupMap.put(spcWecoSetup.getSpcsetupSn(), spcWecoSetup);
            }
        }

        List<SpcSetupDTO> spcSetupDTOs = new ArrayList<>();

        if(!isNull(spcSetups)) {
            for(SpcSetup spcSetup : spcSetups) {
                SpcWecoSetup spcWecoSetup = spcWecoSetupMap.get(spcSetup.getSpcsetupSn());
                SpcSetupDTO spcSetupDTO = new SpcSetupDTO();
                copyProperties(spcSetup, spcSetupDTO);
                if(!isNull(spcWecoSetup)) {
                    String[] excluded = { "spcsetupSn", "businessUnit", "revisedBy", "revisionDate" };
                    copyProperties(spcWecoSetup, spcSetupDTO, excluded);
                } else {
                    spcSetupDTO.setSpcWecoSetupPk(0);
                    spcSetupDTO.setActivateControlRules("F");
                    spcSetupDTO.setWeco1OutsideZoneA("F");
                    spcSetupDTO.setWeco2Of3SuccInZoneA("F");
                    spcSetupDTO.setWeco4Of5SuccInZoneB("F");
                    spcSetupDTO.setWeco8SuccInZoneC("F");
                    spcSetupDTO.setWeco9SuccInZoneC("F");
                    spcSetupDTO.setWeco6ConsTrend("F");
                    spcSetupDTO.setWeco14ConsAlt("F");
                    spcSetupDTO.setWeco8ConsNotInZoneC("F");
                    spcSetupDTO.setWeco15ConsInZoneC("F");
                    spcSetupDTO.setSendRiViolationEmail("F");
                    spcSetupDTO.setSendIpViolationEmail("F");
                    spcSetupDTO.setSendShopViolationEmail("F");
                    spcSetupDTO.setRiEmailRecipient(null);
                    spcSetupDTO.setIpEmailRecipient(null);
                    spcSetupDTO.setShopEmailRecipient(null);
                }
                spcSetupDTO.setCommentsText(null);
                spcSetupDTO.setCommentsUpdated(false);
                spcSetupDTOs.add(spcSetupDTO);
            }
        }
        return spcSetupDTOs;
    }

    public List<SpcSetup> getLatestSpcSetupList(Session session, List<String> businessUnitList) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM SPC_SETUP A" );
        sb.append( " WHERE A.SPCSETUP_SN = " );
        sb.append( " (SELECT MAX(B.SPCSETUP_SN) " );
        sb.append( "  FROM SPC_SETUP B" );
        sb.append( "  WHERE (A.BUSINESS_UNIT = B.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT in ( :buList )" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SpcSetup.class );
        query.setParameterList( "buList", businessUnitList );

        List<SpcSetup> spcSetupList = query.list();
        return spcSetupList;
    }

    public List<SpcWecoSetup> getLatestSpcWecoSetupList(Session session, List<String> businessUnitList) {
        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT A.* " );
        sb.append( " FROM SPC_WECO_SETUP A" );
        sb.append( " WHERE A.SPCSETUP_SN = " );
        sb.append( " (SELECT MAX(B.SPCSETUP_SN) " );
        sb.append( "  FROM SPC_WECO_SETUP B" );
        sb.append( "  WHERE (A.BUSINESS_UNIT = B.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT in ( :buList )" );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SpcWecoSetup.class );
        query.setParameterList( "buList", businessUnitList );

        List<SpcWecoSetup> spcWecoSetupList = query.list();
        return spcWecoSetupList;
    }
}
