/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GApprGroups;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

@Repository(value = "GApprovalGroupsDAO")
@Transactional
public class GApprovalGroupsDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
   
    public GApprGroups getGApprovalGroups(List<String> businessUnitList, String approvalGroup) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GApprGroups.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("approvalGroup", approvalGroup));
        GApprGroups gApprGroupRecord = (GApprGroups) cr.uniqueResult();
        if(isNull(gApprGroupRecord)){
            return null;
        }
        return gApprGroupRecord;
    }
}