// LINT_TAG 987B394468B994DF79D36410182D7375B8DACBF80232DFB3803E4EE2D7E72694
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnSetupExt;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.*;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Repository(value = "SnSetupDAO")
@Transactional
public class SnSetupDAO extends BaseDAO {
    
    @Autowired
    private UtilDAO utilDAO;
    
    public SnSetupDTO getSnSetup(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getSnSetup(session, businessUnit);
    }
    
    public SnSetupDTO getSnSetup(Session session, String businessUnit) {
        logger.error("TWJ-8760: Starting  getSnSetup ");
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("SELECT * ");
//        sb.append("from SN_SETUP  ");
//        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
//        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
//        sb.append("        	      from SN_SETUP  ");
//        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<SnSetup> subRoot = subquery.from(SnSetup.class);
        subquery.select(builder.max(subRoot.get("snsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        Root<SnSetup> root = criteria.from(SnSetup.class);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("snsetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnSetup snSetup = session.createQuery(criteria).uniqueResult();
        
        SnSetupDTO response = new SnSetupDTO();
        PropertyHelper.copyProperties(snSetup, response);
        
        SnSetupExt ext = snSetup.getSnSetupExt();
        if(ext == null) {
            ext = new SnSetupExt();
            ext.setSnSetup(snSetup);
            snSetup.setSnSetupExt(ext);
            session.saveOrUpdate(snSetup);
        }
        
        String[] exclude = {"snSetupPk"};
        PropertyHelper.copyProperties(ext, response, exclude);

//        NativeQuery query = session.createNativeQuery(sb.toString());
//        query.addEntity(SnSetup.class);
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        return (SnSetup) query.uniqueResult();
        logger.error("TWJ-8760: End of getSnSetup ");
        return response;
    }
    
    public void saveSnSetup(SnSetupDTO snSetup) {
        Session session = sessionFactory.getCurrentSession();
        
        saveSnSetup(session, snSetup);
        
        return;
    }
    
    public void saveSnSetup(Session session, SnSetupDTO snSetupDto) {
        Date currentDate = utilDAO.getCurrentUTCDate();
        SnSetup snSetup = new SnSetup();
        String[] ignoreProperties = {"snSetupPk"};
        PropertyHelper.copyProperties(snSetupDto, snSetup, ignoreProperties);
        
        snSetup.setRevisionDate(currentDate);
        
        SnSetupExt ext = new SnSetupExt();
        PropertyHelper.copyProperties(snSetupDto, ext, ignoreProperties);
        
        ext.setSnSetup(snSetup);
        snSetup.setSnSetupExt(ext);
    
        session.save(snSetup);
        
        snSetupDto.setSnSetupPk(snSetup.getSnSetupPk());
    }
    
    public List<SnSetupDTO> getSnSetupHistoryList(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);
        Root<SnSetup> root = criteria.from(SnSetup.class);
        
        final List<Predicate> predicates = new ArrayList<>(1);
        
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        criteria.orderBy(builder.desc(root.get("snsetupSn")));
        
        List<SnSetup> setupList = session.createQuery(criteria).getResultList();
        
        List<SnSetupDTO> responseList = new ArrayList<>();
        
        for(SnSetup item : setupList) {
            SnSetupDTO dto = new SnSetupDTO();
            PropertyHelper.copyProperties(item, dto);
            SnSetupExt ext = item.getSnSetupExt();
            if(ext == null) {
                ext = new SnSetupExt();
                ext.setSnSetup(item);
                item.setSnSetupExt(ext);
                session.saveOrUpdate(item);
            }
            String[] exclude = {"snSetupPk"};
            PropertyHelper.copyProperties(ext, dto, exclude);
            responseList.add(dto);
        }
        return responseList;
    }

    public List<SnSetupDTO> getSnSetupList(List<String> businessUnitList) {
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT * " );
        sb.append( " FROM SN_SETUP A" );
        sb.append( " WHERE A.SNSETUP_SN = " );
        sb.append( " (SELECT MAX(B.SNSETUP_SN) " );
        sb.append( "  FROM SN_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT = A.BUSINESS_UNIT)) " );
        sb.append( " and A.BUSINESS_UNIT IN :businessUnitList " );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SnSetup.class );
        query.setParameter( "businessUnitList", businessUnitList );

        List<SnSetup> snSetups = query.list();
        List<SnSetupDTO> response = new ArrayList<>();
        for (SnSetup snSetup: snSetups) {
            SnSetupDTO snSetupDTO = new SnSetupDTO();
            PropertyHelper.copyProperties(snSetup, snSetupDTO);
            SnSetupExt  ext = getSenSetupExt(snSetup.getSnSetupPk());
            if(ext == null) {
                ext = new SnSetupExt();
                ext.setSnSetup(snSetup);
                snSetup.setSnSetupExt(ext);
                session.saveOrUpdate(snSetup);
            }
            String[] exclude = {"snSetupPk"};
            PropertyHelper.copyProperties(ext, snSetupDTO, exclude);
            response.add(snSetupDTO);
        }

        return response;
    }

    public SnSetupExt getSenSetupExt(long snSetupPk) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetupExt> criteria = builder.createQuery(SnSetupExt.class);

        List<Predicate> predicates = new ArrayList<>();
        Root<SnSetupExt> root = criteria.from(SnSetupExt.class);
        predicates.add(builder.equal(root.get("snSetupPk"), snSetupPk));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        SnSetupExt snSetupExt = session.createQuery(criteria).uniqueResult();

        return snSetupExt;
    }

    public List<SnSetupDTO> getSnSetupListTest(List<String> businessUnitList) {
        logger.error("TWJ-8760: Starting  getSnSetup ");
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SnSetup> criteria = builder.createQuery(SnSetup.class);
        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<SnSetup> subRoot = subquery.from(SnSetup.class);
        subquery.select(builder.max(subRoot.get("snsetupSn"))).where(builder.equal(subRoot.get("businessUnit"), "this.businessUnit"));
        List<Predicate> predicates = new ArrayList<>();
        Root<SnSetup> root = criteria.from(SnSetup.class);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        predicates.add(builder.equal(root.get("snsetupSn"), subquery));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SnSetup> snSetupList = session.createQuery(criteria).list();
        List<SnSetupDTO> response = new ArrayList<>();
        for(SnSetup snSetup: snSetupList) {
            SnSetupDTO snSetupDTO = new SnSetupDTO();
            PropertyHelper.copyProperties(snSetup, snSetupDTO);
            SnSetupExt ext = snSetup.getSnSetupExt();
            if(ext == null) {
                ext = new SnSetupExt();
                ext.setSnSetup(snSetup);
                snSetup.setSnSetupExt(ext);
                session.saveOrUpdate(snSetup);
            }
            String[] exclude = {"snSetupPk"};
            PropertyHelper.copyProperties(ext, snSetupDTO, exclude);
            response.add(snSetupDTO);
        }
        logger.error("TWJ-8760: End of getSnSetup ");
        return response;
    }

}
