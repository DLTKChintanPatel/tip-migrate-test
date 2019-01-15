// LINT_TAG 8A15CE0E8183E9C6C6A61888B2D4DB7BBF647D794C53FA87382D8C4C54007074
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChEventLocation;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ChEventLocationDao")
@Transactional
public class ChEventLocationDao extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public ChEventLocation getEventLocation(String eventLocation, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEventLocation> criteria = builder.createQuery(ChEventLocation.class);
        Root<ChEventLocation> root = criteria.from(ChEventLocation.class);
        criteria.select(root).where(
            builder.equal(root.get("eventLocation"), eventLocation),
            builder.in(root.get("businessUnit")).value(businessUnits)
        );
        ChEventLocation chEventLocation = session.createQuery(criteria).uniqueResult();
        return chEventLocation;
    }
    
    public List<ChEventLocation> getEventLocationList(String eventLocation, String eventLocDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChEventLocation> criteria = builder.createQuery(ChEventLocation.class);
        Root<ChEventLocation> root = criteria.from(ChEventLocation.class);
        
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!StringHelper.isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        if(!StringHelper.isNullorEmpty(eventLocation)){
            if(eventLocation.contains("%") || eventLocation.contains("_")){
                predicates.add(builder.like(root.get("eventLocation"), eventLocation));
            }else{
                predicates.add(builder.equal(root.get("eventLocation"), eventLocation));
            }
        }
        
        if(!StringHelper.isNullorEmpty(eventLocDesc)){
            if(eventLocDesc.contains("%") || eventLocDesc.contains("_")){
                predicates.add(builder.like(root.get("eventLocDesc"), eventLocDesc));
            }else{
                predicates.add(builder.equal(root.get("eventLocDesc"), eventLocDesc));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChEventLocation> eventLocationList = session.createQuery(criteria).getResultList();
        return eventLocationList;
    }
}