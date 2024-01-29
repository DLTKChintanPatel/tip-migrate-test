/*
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository( value = "DMDocumentDAO" )
@Transactional
public class DMDocumentDAO {
    
    final static Logger logger = LogManager.getLogger(DMDocumentDAO.class);

    
    @Autowired
    private SessionFactory sessionFactory;

    
    public DmDocumentResultDTO getDmDocument ( long dmsn, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<DmDocument> criteria = builder.createQuery(DmDocument.class);
        Root<DmDocument> root = criteria.from(DmDocument.class);

        final List<Predicate> predicates = new ArrayList<>(6);

        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("dmsn"), dmsn));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<DmDocument> rlist = session.createQuery(criteria).getResultList();
        DmDocumentResultDTO result = new DmDocumentResultDTO();
        
        if (!rlist.isEmpty()) {
            BeanUtils.copyProperties( rlist.get(0), result );

            if ( result.getFilename() != null ) {
                result.setSuccess( Boolean.TRUE );
            } else {
                result.setSuccess( Boolean.FALSE );
            }
        } else {
            result.setSuccess( Boolean.FALSE );
        }
        return result;
    }
    
}
