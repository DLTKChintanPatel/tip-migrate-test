// LINT_TAG 7794FEE3153E59E719C12F2FD0DD93115A0DD59912B6E7C1E6AB05E0F7B863BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfileBu;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceDAO")
@Transactional
public class InterfaceDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public GInterfaceProfile getInterfaceProfile(String profileName) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInterfaceProfile.class);
        cr.add(Restrictions.eq("profileName", profileName));
        GInterfaceProfile interfaceProfile = (GInterfaceProfile) cr.uniqueResult();
        return interfaceProfile;
    }

    public List<GInterfaceProfile> getInterfaceProfiles() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GInterfaceProfile.class);
        List<GInterfaceProfile> interfaceProfiles = (List<GInterfaceProfile>) cr.list();
        return interfaceProfiles;
    }

    public List<InterfaceProfileToBuDTO> getInterfaceProfiles(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<InterfaceProfileToBuDTO> criteria = builder.createQuery(InterfaceProfileToBuDTO.class);
        Root<GInterfaceProfile> interfaceProfileRoot = criteria.from(GInterfaceProfile.class);
        Root<GInterfaceProfileBu> interfaceProfileBuRoot = criteria.from(GInterfaceProfileBu.class);

        final List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(interfaceProfileRoot.get("profileId"), interfaceProfileBuRoot.get("profileId")));
        predicates.add(builder.equal(interfaceProfileBuRoot.get("businessUnit"), businessUnit));
        criteria
                .multiselect(interfaceProfileRoot, interfaceProfileBuRoot.get("businessUnit"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<InterfaceProfileToBuDTO> interfaceProfileList = session.createQuery(criteria).getResultList();

        return interfaceProfileList;
    }

}
